"""生成两套独立的试用页。只读数据，不执行输入脚本，不上传。Python 3.9+。"""
from pathlib import Path
import argparse, re, json, sys, datetime as dt, collections
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parent
SH=dt.timezone(dt.timedelta(hours=8))
KEYS=['hotspots','topicPlans','viralContent']
def require(b, message):
    if not b: raise ValueError(message)
def decode(text,k):
    m=re.search(r'(?m)^\s*(?:var|let|const)\s+'+k+r'\s*=\s*',text)
    require(m,'未找到 '+k)
    obj,end=json.JSONDecoder().raw_decode(text,m.end())
    require(isinstance(obj,list) and obj and all(isinstance(o,dict) for o in obj),k+' 应为非空对象数组')
    return obj,(m.end(),end)
def values(d):
    if isinstance(d,dict):
        for v in d.values():yield from values(v)
    elif isinstance(d,list):
        for v in d:yield from values(v)
    else:yield d
def urlkey(url):
    u=urlsplit(url)
    require(u.scheme in ('http','https') and u.hostname and not u.username and not u.password,'无效原文地址')
    require(not re.search(r'(?i)(?:xsec_token|access_token|api_key)=',url),'原文地址含临时凭据参数，请提供公开地址')
    m=re.search('/(?:explore|discovery/item)/([a-f0-9]{24})',u.path,re.I)
    if m and (u.hostname=='xiaohongshu.com' or u.hostname.endswith('.xiaohongshu.com')):return 'xhs:'+m[1].lower()
    return u.hostname+u.path.rstrip('/')+('?'+u.query if u.query else '')
def check(data,day):
    warnings=[]
    h,p,v=[data[k] for k in KEYS]
    for k in KEYS:
        for i,row in enumerate(data[k],1):
            for s in values(row):
                if isinstance(s,str):require(not re.search(r'[<>\x00]',s),f'{k} 第{i}条含不支持的标记字符')
            for field in {'hotspots':['source','tier','biz','title','link','framework'],'topicPlans':['name','eduCategory','direction','eduTopic','framework','hotTitle','time','copyStyle','imgStyle'],'viralContent':['title','platform','author','link','category','template','analysis']}[k]:
                require(isinstance(row.get(field),str) and row[field].strip(),f'{k} 第{i}条缺少 {field}')
            for field in {'hotspots':['tags','titles'],'topicPlans':['titles'],'viralContent':['tags']}[k]:
                a=row.get(field);require(isinstance(a,list) and all(isinstance(s,str) for s in a) and (a or field=='tags'),f'{k} 第{i}条 {field} 类型错误')
            if k=='topicPlans':
                require(type(row.get('stars')) in [int,float] and 0<=row['stars']<=5,'选题星级需为 0 到 5')
                continue
            require(type(row.get('id')) is int and row['id']>0,f'{k} 的 id 需为正整数')
            require(not re.search(r"""["'\\\s]""",row['link']),'原文链接含非法字符')
            if k=='hotspots':
                require(type(row.get('heat')) in [int,float] and 0<=row['heat']<=100,'热度需为 0 到 100')
                require(all(not re.search(r"""["'\\\r\n]""",s) for s in row['tags']),'话题标签含不支持的字符')
                require(row['tier'] in ['一级','二级','常青'],'热点分级不匹配')
                require(not re.search(r"""["'\\]""",row['biz']),'业务类型含不支持的字符')
            else:
                require(all(not re.search(r"""["'\\]""",row[f]) for f in ['platform','category']),'平台名或分类含不支持的字符')
                for name in ('likes','collects'):
                    n=row.get(name);require(n is None or type(n) is int and n>=0,name+' 应为非负整数或 null')
    for k in ['hotspots','viralContent']:
        a=data[k];require(len({r['id'] for r in a})==len(a),k+' 的 id 重复')
        require(len({urlkey(r['link']) for r in a})==len(a),k+' 同一原文重复，请合并并保留选题关联')
        missing=sum(not r.get('publishedAt') for r in a)
        if missing:warnings.append(f'{k} 有 {missing}/{len(a)} 条缺发布时间，不能据此判定新鲜度。')
        for r in a:
            if not r.get('publishedAt'):continue
            tm=dt.datetime.fromisoformat(r['publishedAt'].replace('Z','+00:00'))
            require(tm.tzinfo is not None,'publishedAt 需要带时区')
            elapsed=day-tm.astimezone(SH).date()
            require(elapsed.days>=0,'发布时间晚于批次日期，请核对原文')
            if elapsed.days>1 and r.get('tier')=='一级':warnings.append('一级热点距批次超过一个自然日，请复核时效。编号 '+str(r['id']))
    ids={o['id'] for o in h}
    require(all(type(o.get('relatedHotId')) is int and o['relatedHotId'] in ids for o in p),'选题存在无效热点关联')
    pending=0
    for t in p:
        r=t.get('riskLevel') or t.get('compliance')
        if r not in ('safe','caution','risky'):
            t['riskLevel']='pending';pending+=1
    if pending:warnings.append(f'{pending}/{len(p)} 个选题未提供标准风险等级，保留说明并标为待复核。')
    test=[x for x in v if x.get('likes') and x.get('collects') is not None]
    prop=[x for x in test if x['likes']*7//10==x['collects']]
    flagged=len(test)>=5 and len(prop)>=.9*len(test)
    if flagged:warnings.append(f'{len(prop)}/{len(test)} 条收藏数吻合点赞数的七成向下取整，请回查上游。')
    hidden=0
    for x in v:
        if x.get('collectsSource') not in ['observed','verified'] or x.get('collects') is None or (flagged and x in prop and x.get('collectsSource')!='verified'):
            hidden+=1;x.update(collects=None,collectsSource='unknown',viralScore=None,analysis='仅作结构参考，原始互动口径待核实。')
    if hidden:warnings.append(f'已隐藏 {hidden} 条缺乏可核实依据的收藏及关联评分。')
    authors=collections.Counter(r['author'] for r in v)
    if sum(n for _,n in authors.most_common(3))>=.6*len(v):warnings.append('前三个作者占榜单至少六成，请补充中小账号。')
    if len(set(r.get('bizLine') for r in v))<2:warnings.append('业务线未提供或仅一类，请检查标签和样本覆盖。')
    ev=collections.Counter(x.get('eventId') for x in h if x.get('eventId'))
    if any(n>1 for n in ev.values()):warnings.append('存在同一事件的多条报道，推荐区按事件去重。')
    return warnings
def main():
    a=argparse.ArgumentParser(description=__doc__)
    a.add_argument('source',type=Path,help='QoderWork 导出的 data.js')
    a.add_argument('--date',help='显式批次日期 YYYY-MM-DD，默认从数据文件头读取')
    a.add_argument('--out',type=Path,default=ROOT/'预检结果')
    a.add_argument('--strict',action='store_true',help='存在任意警告时只输出报告，不生成网页')
    args=a.parse_args()
    raw=args.source.read_text(encoding='utf-8-sig')
    m=re.match(r'\s*/\*\s*(\d{4}-\d\d-\d\d)\b',raw)
    if m and args.date: require(m[1]==args.date,'文件头日期与指定日期不一致')
    day=dt.date.fromisoformat(args.date or (m[1] if m else ''))
    today=dt.datetime.now(SH).date()
    data={k:decode(raw,k)[0] for k in KEYS}
    warnings=[]
    history=args.source.resolve().parent/'history'
    if not history.is_dir():
        history=ROOT/'history'
    prior=set()
    for offset in range(8):
        f=history/('data-'+(day-dt.timedelta(days=offset)).isoformat()+'.js')
        if not f.exists():continue
        previous=f.read_text(encoding='utf-8-sig')
        if offset==0:
            mismatch=[k for k in KEYS if decode(previous,k)[0]!=data[k]]
            if mismatch:warnings.append('同日归档和当前批次不一致，需核对 '+', '.join(mismatch))
        else:
            prior.update(urlkey(x['link']) for x in decode(previous,'viralContent')[0])
    repeated=sum(urlkey(x['link']) in prior for x in data['viralContent'])
    if repeated:warnings.append(f'与前七日可用归档重复的笔记共 {repeated} 条。')
    if not prior:warnings.append('缺少前七日归档，未验证跨日重复。')
    warnings+=check(data,day)
    if day!=today:warnings.insert(0,'素材批次与北京时间当日不一致，禁止当作今日资讯推送。')
    result=['小红书工作台每日数据预检',f'素材批次　{day}　　校验日　{today}',f"热点 {len(data['hotspots'])} 条　选题 {len(data['topicPlans'])} 个　笔记 {len(data['viralContent'])} 条",'']+warnings+['','仅作格式与一致性检查，未核实原文、授权或内容合规。']
    dest=args.out/day.isoformat()
    require(not dest.exists(),'结果目录已存在。请更换 --out 参数，保留原有版本。')
    pages={}
    if not (warnings and args.strict):
        for file in ['index.html','simple/index.html']:
            s=(ROOT/file).read_text(encoding='utf-8-sig')
            for k in KEYS:
                _,(i,j)=decode(s,k)
                s=s[:i]+json.dumps(data[k],ensure_ascii=False,indent=2,allow_nan=False)+s[j:]
            s,n=re.subn(r'var wbBatch = "[0-9-]+";',f'var wbBatch = "{day}";',s)
            require(n==1,'模板批次字段不匹配')
            pages[file]=s
    dest.mkdir(parents=True)
    (dest/'预检报告.txt').write_text('\n'.join(result),encoding='utf-8-sig')
    print('\n'.join(result))
    if not pages:return 2
    for file,s in pages.items():
        output=dest/file;output.parent.mkdir(exist_ok=True);output.write_text(s,encoding='utf-8-sig')
    return 0
if __name__=='__main__':
    try:sys.exit(main())
    except (OSError,ValueError,TypeError,KeyError) as exc:print('未能完成生成，请检查输入及目录。',exc);sys.exit(1)
