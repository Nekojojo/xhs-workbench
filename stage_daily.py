"""Validate locally and stage only daily data. Never uploads or edits live files."""
import argparse,sys,re,datetime as dt,json,hashlib
from pathlib import Path
from daily import check,require,KEYS,SH
from workbench_v3 import verify,snapshot,js,recent_ids,moment
def stage(source,history,out,day):
    raw=source.read_text(encoding='utf-8-sig')
    require(re.match(r'^\s*/\*\s*'+str(day)+r'\b',raw),'批次日期不符')
    d=snapshot(raw)
    flags=verify(d)+[w for w in check(d,day) if not w.startswith('已隐藏')]
    seen,days=recent_ids(history,day)
    if len(days)!=7:flags.append('近七日历史不完整')
    if any(x.get('riskLevel')=='risky' or x.get('compliance')=='risky' for x in d['topicPlans']):flags.append('高风险选题需移除或修订')
    counts={}
    for x in d['viralContent']:
        m=re.fullmatch(r'https://www\.xiaohongshu\.com/explore/([0-9a-f]{24})',x['link'])
        if not m or m[1] in seen:flags.append('笔记链接非标准或七日内重复')
        key=x.get('profileId') or x['author']
        counts[key]=counts.get(key,0)+1
        if counts[key]>2:flags.append('同作者超过两篇')
        if not x.get('likes') or x['likes']<100:flags.append('点赞不足')
        if not x.get('observedAt') or not x.get('publishedAt'):
            flags.append('缺少笔记发布时间或观测时间');continue
        p,o=moment(x['publishedAt']),moment(x['observedAt'])
        if p>o or o.date()!=day or (day-p.date()).days>=7 or o>dt.datetime.now(SH):
            flags.append('笔记非本批观测或已超时')
        else:x['sampleKind']='当日观测'
    flags=list(dict.fromkeys(flags))
    if flags:
        print('待复核，未生成发布文件')
        print('\n'.join(flags));return 2
    data='/* '+str(day)+' daily */\n'+'\n'.join('var '+k+' = '+js(d[k])+';' for k in KEYS)+'\n'
    require(snapshot(data)==d,'回读内容不一致')
    out.mkdir(exist_ok=False,parents=True)
    (out/'data.js').write_bytes(data.encode())
    print('仅完成本地结构预检，人工核验来源、链接及发布权限后再同步。SHA256',hashlib.sha256(data.encode()).hexdigest())
    return 0
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    for key in ('source','history','out'):p.add_argument(key,type=Path)
    a=p.parse_args()
    try:sys.exit(stage(a.source,a.history,a.out,dt.datetime.now(SH).date()))
    except (ValueError,KeyError,TypeError,AttributeError,OSError) as e:
        sys.exit('当日更新失败，未授权发布。'+str(e))
