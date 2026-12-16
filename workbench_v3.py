"""Offline adapter for the workbench. No network calls, credentials or source edits."""
from pathlib import Path
from collections import Counter, defaultdict
import argparse, datetime as dt, json, re, sys, hashlib, html
from rotation import accounts
from simple_v3 import compact
from daily import ROOT, SH, KEYS, decode, require, check

BLOCK = re.compile(r'打新|中签|缴款|发行价|顶格申购|新[股债]申购|申购代码|申购上限|看好|看空|反弹|抄底|加仓|减仓|报收\s*\d|(?:沪指|深成指|创业板指|纳指|道指|标普)\s*[涨跌]?\s*\d|\d{4}(?:\.\d+)?\s*点')
MARKET = re.compile(r'开盘|收盘|午评|盘前|盘中|涨停统计|成交额复盘')
OPINION = re.compile(r'机构看多|机构看空|券商观点|研报观点|机构预测|券商预测')
TEMP = re.compile(r'春节|端午|中秋|国庆|双十一|元旦|假期|数据亮眼|本周|下周|这周|今日|今天|明日|明天|昨天|昨日|刚刚|本月|上周|下月|周报|热点|来了|议息|年底|加息|降息|大涨|大跌|走强|这轮|新高|预期|当前|领跑|降了|上市潮|年一遇|20[12]\d|\d+\s*月|\d+\s*亿|\d+%|日历|休市安排|大事件|复盘|速报|\d+月\d+日|20\d{2}年')
EDU = re.compile(r'基金|理财|交易|证券|定投|投资|收益率|股票|持仓|开户|分红|指数|两融|融资融券|国债|退市|可转债|净值|债券|债基|仓位|利率|费率|股息|财报|股市|A股|港股|防骗|养老金|年化|ETF|REITs|QDII|红利|市盈率|回撤|债市|逆回购|场内|资产配置',re.I)
GUIDE = re.compile(r'怎么|什么|如何|为什么|读懂|搞懂|了解|看懂|区别|认识|入门|术语|避坑|攻略|教程|指南|知识|小白|误区|新手|风险|常识|是什么|科普|大白话|手把手|什么意思|小课堂|详解')
BAD = re.compile(r'涨停|必涨|稳赚|翻倍|牛股|涨疯|冲涨|荐股|龙头股|买入|卖出|领涨|明牌|保本保收益|必买|核心龙头|买点|卖点|暴赚|暴涨|暴跌|稳赚|能买[吗么]|能买吗|行情预测|投资信号|再上车|下手|买卖法|这只|看多|持仓曝光|投资机会|基金经理带你|行业机会|已发布|投资策略|如何布局|表现亮眼')
TYPES = ('避坑','攻略','教程','科普','合集榜单','数据卡片')
PATTERNS = dict(zip(TYPES,['误区与原因、核对办法、适用边界','读者问题、准备清单、注意事项','操作场景、分步说明、常见错误','概念、生活化例子、理解边界','明确分类口径、并列比较、局限性','来源和日期、指标解释、不可推断的结论']))
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def js(obj):return json.dumps(obj,ensure_ascii=False,indent=2,allow_nan=False).replace('<','\\u003c').replace('>','\\u003e')
def moment(v):
    t=dt.datetime.fromisoformat(v.replace('Z','+00:00'))
    require(t.tzinfo is not None,'时刻需含时区')
    return t.astimezone(SH)

def date(v):
    if not v:return None
    if len(v)==10:return dt.date.fromisoformat(v)
    return moment(v).date()

def roster(legacy):
    denied={x['uid'] for x in legacy.get('exclude',[])}
    pool={}; aliases=defaultdict(set); loads=Counter()
    for x in accounts():
        uid=x['url'].split('/')[-1]
        if x['rotation'] is None:denied.add(uid)
        if uid in denied:continue
        pool[uid]=dict(uid=uid,name=x['name'],type=x['kind'],group=x['rotation'])
        loads[x['rotation']]+=1
        aliases[x['name']].add(uid)
    for x in sorted(legacy['accounts'],key=lambda a:a['uid']):
        uid=x['uid']
        require(re.fullmatch('[0-9a-f]{24}',uid),'账号 UID 无效')
        if uid in denied:continue
        aliases[x['name']].add(uid)
        if uid in pool:continue
        g=min(range(7),key=lambda i:(loads[i],i))
        pool[uid]=dict(uid=uid,name=x['name'],type=x.get('type','补充'),group=g)
        loads[g]+=1
    return pool,{n:next(iter(ids)) for n,ids in aliases.items() if len(ids)==1}

def business(title):
    for pattern,label in [(r'ETF|场内基金|指数基金','ETF'),('融资融券|两融|融券','两融'),('开户|账户|佣金|费率|交易权限|证券公司','券商业务')]:
        if re.search(pattern,title,re.I):return label
    return '投教'

def recent_ids(folder,day):
    seen=set();days=[]
    for offset in range(1,8):
        old=(day-dt.timedelta(days=offset)).isoformat()
        f=folder/('data-'+old+'.js')
        if not f.exists():continue
        v=decode(f.read_text(encoding='utf-8-sig'),'viralContent')[0]
        days.append(old)
        for x in v:
            m=re.search('/(?:explore|discovery/item)/([a-fA-F0-9]{24})',x.get('link',''))
            if m:seen.add(m[1].lower())
    return seen,days

def accept_observations(rows,day,pool):
    """Validate an authorized daily export. Reject records not in the requested batch."""
    require(isinstance(rows,list),'授权观测须为 JSON 数组')
    kept=[];dropped=Counter()
    for r in rows:
        try:
            uid=r['profileId']
            if uid not in pool or pool[uid]['group']!=day.weekday():
                dropped['非计划账号']+=1;continue
            link=r['link']
            require(re.fullmatch('https://www[.]xiaohongshu[.]com/explore/[0-9a-f]{24}',link),'笔记地址格式')
            obs,pub=moment(r['observedAt']),moment(r['publishedAt'])
            require(obs.date()==day and pub<=obs,'观测日期不符')
            require(type(r['likes']) is int and r['likes']>=0,'点赞数无效')
            require(isinstance(r['title'],str) and r['title'].strip() and not re.search('[<>]',r['title']),'标题不合法')
            kept.append(dict(id=link.split('/')[-1],profileId=uid,author=pool[uid]['name'],link=link,
                        title=r['title'],publishedAt=r['publishedAt'],observedAt=r['observedAt'],likes=r['likes'],
                        category=r.get('category'),collects=r.get('collects'),collectsSource=r.get('collectsSource')))
        except (ValueError,TypeError,KeyError,AttributeError):
            dropped['字段或时间无效']+=1
    return kept,dict(dropped)

def shortlist(notes,day,pool,aliases,excluded):
    stats=Counter(); entries={}; usage={}; candidates=[]
    for x in notes:
        nid=str(x.get('id','')).lower()
        if not re.fullmatch('[a-f0-9]{24}',nid) or x.get('link')!='https://www.xiaohongshu.com/explore/'+nid:
            stats['链接或ID异常']+=1;continue
        usage[nid]=max(usage.get(nid,''),x.get('lastUsed') or '')
        if nid in entries:
            stats['重复ID']+=1
            if not x.get('observedAt') or (entries[nid].get('observedAt') and moment(x['observedAt'])<=moment(entries[nid]['observedAt'])):continue
        entries[nid]=x
    for nid,x in entries.items():
        uid=x.get('profileId') or x.get('uid') or aliases.get(x['author'])
        if uid not in pool:stats['账号待核']+=1;continue
        if nid in excluded or (usage[nid] and (day-date(usage[nid])).days<=7):
            stats['近期已用']+=1;continue
        t=x['title'].strip()
        if not t or any(p.search(t) for p in [BLOCK,MARKET,OPINION,TEMP,BAD]) or not EDU.search(t):
            stats['题材或措辞不适用']+=1;continue
        pub=date(x.get('publishedAt') or x.get('publishTime'))
        if not pub or pub>day:stats['日期不可用']+=1;continue
        age=(day-pub).days
        obs=moment(x['observedAt']).date() if x.get('observedAt') else None
        if obs and (obs<pub or obs>day or (len(x['observedAt'])>10 and len(x.get('publishedAt') or x.get('publishTime'))>10 and moment(x['observedAt'])<moment(x.get('publishedAt') or x['publishTime']))):stats['观测异常']+=1;continue
        fresh=age<7 and obs==day and len(x['observedAt'])>10
        if not fresh and (not GUIDE.search(t) or re.search(r'市场内部分化|报告|发生了什么|调整|概念|行业|新周期|业绩|震荡|发射|有优势|改革|时代|基金经理|纳新|年内|江湖|怎么办理开户',t)):stats['非近期且不属常青']+=1;continue
        if type(x.get('likes')) is not int or x['likes']<100:stats['点赞不足或缺失']+=1;continue
        cat=x.get('category') if x.get('category') in TYPES else '科普'
        collect=x.get('collects')
        src=x.get('collectsSource','legacy')
        if type(collect) is not int or collect<0 or src not in ('observed','verified'):collect=None;src='unknown'
        name=pool[uid]['name']
        item=dict(title=t,author=name,likes=x['likes'],collects=collect,collectsSource=src,
                  viralScore=None,category=cat,bizLine=business(t),tags=[name,cat],link=x['link'],
                  publishDate=pub.isoformat(),sampleKind='当日观测' if fresh else '历史参考',
                  analysis=('近七日发布，当日有观测。' if fresh else '历史教学样本，不能据此判断当前热度。')+'可借鉴结构，事实和规则需独立核对。',template=PATTERNS[cat])
        if obs:item['observedAt']=x['observedAt']
        source_date=x.get('publishedAt') or x.get('publishTime')
        if len(source_date)>10:item['publishedAt']=source_date
        # Professional securities accounts only. A platform verification badge alone is insufficient.
        case=pool[uid]['type']=='专业号' and '证券' in name
        basic=bool(re.search('什么是|什么叫|搞懂|看懂|读懂|避坑|知识|入门|攻略|教程|风险|新手|区别|指南',t))
        key=(not fresh,not basic,bool(usage[nid]),age//30,-x['likes'],nid)
        candidates.append((key,uid,case,item))
    selected=[];counts=Counter();taken=set();titles=set();lines=Counter();types=Counter()
    for cases,target in [(True,4),(False,20)]:
        while len(selected)<target:
            valid=[q for q in candidates if (not cases or q[2]) and counts[q[1]]<2 and q[3]['link'] not in taken and q[3]['title'] not in titles]
            if not valid:break
            key,uid,_,x=min(valid,key=lambda q:(q[0][0],counts[q[1]],q[0][1],lines[q[3]['bizLine']],types[q[3]['category']],q[0]))
            taken.add(x['link']);titles.add(x['title']);counts[uid]+=1;lines[x['bizLine']]+=1;types[x['category']]+=1
            selected.append(dict(x,id=len(selected)+1,platform='券商案例' if cases else '小红书'))
    return selected,dict(stats),len(candidates)

def kind(s):
    for k in TYPES:
        if k in s:return k
    if '合集' in s or '榜单' in s:return '合集榜单'
    if '清单' in s:return '避坑'
    if '分步' in s:return '教程'
    if '一图流' in s:return '数据卡片'

def verify(d):
    hs,ts,vs=[d[k] for k in KEYS]
    errors=[]
    def test(ok,msg):
        if not ok:errors.append(msg)
    test([len(hs),len(ts),len(vs)]==[30,10,20],'目标数量未满足')
    test([h['id'] for h in hs]==list(range(1,31)),'热点 ID 应为 1 至 30')
    test(all((x.get('mx') is True and x['source']=='东方财富妙想') if x['id']>20 else (x.get('mx',False) is False and x['source']!='东方财富妙想') for x in hs),'妙想来源或编号不符')
    tier=Counter(x['tier'] for x in hs)
    test(tier['一级']>=6 and tier['二级']>=12 and tier['常青']>=4,'热点分级不足')
    test(sum(x['biz']=='券商案例' for x in hs)>=3,'券商案例热点不足')
    test(1<=sum(t['eduCategory']=='券商案例' for t in ts)<=2,'券商案例选题比例异常')
    test(3<=sum(x['platform']=='券商案例' for x in vs)<=5,'券商案例笔记不足或过多')
    test(all(kind(x.get('framework','')) for x in hs+ts),'内容框架无法归类')
    test(len({kind(t['framework']) for t in ts}-{None})>=4,'选题少于四类')
    test(all(v['category'] in TYPES for v in vs),'笔记类别不规范')
    pm=op=0
    for x in hs+ts+vs:
        title=' '.join([x.get(k,'') for k in ('title','hotTitle','name')]+x.get('titles',[]))
        test(not BLOCK.search(title),'标题待复核 '+title[:24])
        if MARKET.search(title):
            pm+=1;test(bool(x.get('majorEvent') and x.get('educationAngle')),'盘面例外未说明')
        if OPINION.search(title):
            op+=1;test(bool(re.search('读懂研报|看懂研报|如何读研报',title)),'观点例外须讲解研报读法')
    test(pm<=1 and op<=1,'盘面或观点例外超过一条')
    return errors

def snapshot(content):
    return {k:decode(content,k)[0] for k in KEYS}

def render(file,data,day,pool):
    s=(ROOT/file).read_text(encoding='utf-8-sig')
    if file=='simple/index.html':s=compact(s,(ROOT/'index.html').read_text(encoding='utf-8-sig'))
    for k in [*KEYS,'viralLibrary']:
        _,(i,j)=decode(s,k)
        s=s[:i]+js(data[k])+s[j:]
    s,n=re.subn(r'var wbBatch = "[0-9-]+";',f'var wbBatch = "{day}";',s)
    local=[dict(name=x['name'],rotation=x['group'],url='https://www.xiaohongshu.com/user/profile/'+x['uid']) for x in pool.values()]
    require('var wbLocalPool = null;' in s,'需要配套的 3.0 试用模板')
    s=s.replace('var wbLocalPool = null;', 'var wbLocalPool = '+js(local)+';')
    require(n==1,'未找到试用版日期')
    require(snapshot(s)=={k:data[k] for k in KEYS},'两版内容核对失败')
    if file=='index.html':
        require(re.search(r'var fzAccounts = \[\];',s),'内部账号数据不能进入试用输出')
        require(all(fn in s for fn in ['renderPosters','posterTemplates','saveToLS','addCustomWord','getCreateDrafts','saveCreateDraft','openTeardownPicker']),'完整版功能不完整')
    return s

def main():
    cmd=argparse.ArgumentParser(description=__doc__)
    cmd.add_argument('--accounts',type=Path,required=True)
    cmd.add_argument('--date',type=dt.date.fromisoformat,default=dt.datetime.now(SH).date())
    cmd.add_argument('--library',type=Path)
    cmd.add_argument('--history',type=Path,default=ROOT/'history')
    cmd.add_argument('--data',type=Path)
    cmd.add_argument('--observations',type=Path)
    cmd.add_argument('--out',type=Path,required=True)
    a=cmd.parse_args()
    require((not a.data and not a.observations) or a.library,'加载观测或批次时必须提供 --library')
    pool,aliases=roster(read(a.accounts))
    folder=a.out/a.date.isoformat()
    require(not folder.exists(),'该批次已存在，请更换 --out，避免覆盖')
    today=[{k:x[k] for k in ('name','uid','type')} for x in pool.values() if x['group']==a.date.weekday()]
    folder.mkdir(parents=True)
    def write(name,obj):
        p=folder/name
        p.parent.mkdir(exist_ok=True,parents=True)
        p.write_text(js(obj) if not isinstance(obj,str) else obj,encoding='utf-8')
    write('plan.json',dict(updatedAt=str(a.date),accounts=today,exclude=read(a.accounts).get('exclude',[])))
    write('rotation.json',dict(updatedAt=str(a.date),accounts=list(pool.values()),weekday='Monday=0'))
    print('轮换池',len(pool),'当日计划',len(today))
    if not a.library:return 0
    lib=read(a.library)
    extra,ignored=accept_observations(read(a.observations) if a.observations else [],a.date,pool)
    notes=lib['notes']+extra
    used,history=recent_ids(a.history,a.date)
    vc,stats,eligible=shortlist(notes,a.date,pool,aliases,used)
    cases=sum(x['platform']=='券商案例' for x in vc)
    report={'选样日期':str(a.date),'本地轮换账号':len(pool),'计划账号':len(today),'原库记录':len(lib['notes']),'计划内观测':len(extra),'拒收观测':ignored,
            '去重ID':len(set(n['id'] for n in notes)),'库作者':len(set(n['author'] for n in notes)),
            '含收藏值':sum(n.get('collects') is not None for n in notes),'已对照历史日期':history,
            '筛除原因（按最先命中计）':stats,'通过初筛':eligible,'候选数':len(vc),'作者数':len(set(v['author'] for v in vc)),
            '券商案例候选':cases,'笔记来源':dict(Counter(v['sampleKind'] for v in vc)),'线上同步':'未执行'}
    write('candidates.json',vc)
    issues=[]
    if ignored:issues.append('部分授权观测未通过校验')
    if len(vc)!=20 or not 3<=cases<=5:issues.append('笔记数或券商案例不满足要求，不重复补位')
    if len(history)!=7:issues.append('近七日归档不完整，已同时参考库内使用日期')
    if any(x['sampleKind']=='历史参考' for x in vc):issues.append('含历史参考，不能称为今日新爆款')
    if a.data:
        if a.data.suffix=='.js':
            content=a.data.read_text(encoding='utf-8-sig')
            m=re.match(r'/\*\s*(\d{4}-\d{2}-\d{2})\b',content)
            require(m and m[1]==str(a.date),'数据日期与选样日期不符')
            data=snapshot(content)
        else:
            require(a.data.name=='data_'+str(a.date)+'.json','文件名需包含准确批次日期')
            data=read(a.data)
        data['viralContent']=vc
        issues.extend(verify(data))
        if vc:
            issues.extend(check(data,a.date))
            write('candidates.json',vc)
        else:issues.append('无可用候选')
        if a.date!=dt.datetime.now(SH).date():issues.append('非当日批次，仅可回放')
        issues.append('未联网核实链接及人工审核，不自动发布')
        # Store only public-facing note fields in the local trial pages.
        data['viralLibrary']=clean_library(notes)
        if vc:
            for f in ('index.html','simple/index.html'):
                write(f,render(f,data,a.date,pool))
            batch='/* '+str(a.date)+' review only */\n\n'+'\n\n'.join('var '+k+' = '+js(data[k])+';' for k in KEYS)+'\n'
            write('data.js',batch)
            write('history/data-'+str(a.date)+'.js',batch)
            write('history/index.js','var HISTORY_DATES = '+json.dumps([str(a.date)])+';\n')
            require(snapshot(batch)=={k:data[k] for k in KEYS},'输出不一致')
            report['数据指纹']=hashlib.sha256(batch.encode()).hexdigest()
    else:issues.append('未提供同批次财经资讯，只生成选样结果')
    report['待处理']=list(dict.fromkeys(issues))
    write('report.json',report)
    print(js(report))
    return 2 if issues else 0

def clean_library(notes):
    seen=set();out=[]
    for n in sorted(notes,key=lambda n:moment(n['observedAt']) if n.get('observedAt') else dt.datetime.min.replace(tzinfo=SH),reverse=True):
        nid=n.get('id','')
        if not re.fullmatch('[a-f0-9]{24}',nid) or nid in seen:continue
        if n.get('link')!='https://www.xiaohongshu.com/explore/'+nid:continue
        seen.add(nid)
        out.append(dict(id=nid,title=html.escape(n['title']),author=html.escape(n['author']),
                        platform='小红书',category=n['category'] if n.get('category') in TYPES else '科普',
                        link=n['link'],likes=n['likes'] if type(n.get('likes')) is int else None,
                        collects=n.get('collects') if n.get('collectsSource') in ('verified','observed') and type(n.get('collects')) is int and n['collects']>=0 else None,
                        tags=[],firstSeen=n.get('firstSeen'),publishTime=n.get('publishedAt') or n.get('publishTime')))
    return out

if __name__=='__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    try:sys.exit(main())
    except (ValueError,KeyError,TypeError,OSError) as exc:
        print('当日更新失败，未执行发布。',exc,file=sys.stderr)
        sys.exit(1)
