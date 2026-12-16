"""Print a daily JSON worklist or rank authorized observations for review."""
import argparse, json, datetime as dt, sys, re
from pathlib import Path
from daily import ROOT, SH, decode, require, urlkey

def accounts():
    pools=[]
    for path in ['index.html','simple/index.html']:
        s=(ROOT/path).read_text(encoding='utf-8-sig')
        rows=[dict(x,kind=kind) for k,kind in [('kosAccounts','KOS'),('proAccounts','专业号')] for x in decode(s,k)[0]]
        require(len(set(x['url'] for x in rows))==len(rows),'重复账号')
        pools.append(rows)
    require(pools[0]==pools[1],'两个版本的对标账号不一致')
    return pools[0]

def plan(day):
    group=(day-dt.date(2026,12,14)).days%7
    return [dict(profileId=x['url'].split('/')[-1],name=x['name'],kind=x['kind'],url=x['url']) for x in accounts() if x['rotation']==group]

def shortlist(rows,day,history):
    pool={x['profileId']:x for x in plan(day)}
    seen=set()
    for file in history.glob('data-????-??-??.js'):
        gap=(day-dt.date.fromisoformat(file.stem[5:])).days
        if 0<gap<=7:
            seen.update(urlkey(x['link']) for x in decode(file.read_text(encoding='utf-8-sig'),'viralContent')[0])
    def time(t):
        v=dt.datetime.fromisoformat(t.replace('Z','+00:00'))
        require(v.tzinfo is not None,'时间需带时区')
        return v.astimezone(SH)
    notes={}
    for r in rows:
        pid=r['profileId']
        if pid not in pool:continue
        key=urlkey(r['link'])
        if not re.fullmatch('xhs:[0-9a-f]{24}',key) or key in seen:continue
        post,obs=time(r['publishedAt']),time(r['observedAt'])
        if obs.date()!=day or not dt.timedelta(0)<=obs-post<=dt.timedelta(days=7):continue
        if type(r['likes']) is not int or r['likes']<0:continue
        if key in notes and notes[key][0]>=obs:continue
        notes[key]=(obs,dict(profileId=pid,author=pool[pid]['name'],title=r['title'],link='https://www.xiaohongshu.com/explore/'+key[4:],publishedAt=post.isoformat(),observedAt=obs.isoformat(),likes=r['likes']))
    counts={};result=[]
    for _,r in sorted(notes.values(),key=lambda t:(-t[1]['likes'],t[1]['link'])):
        pid=r['profileId']
        if counts.get(pid,0)>=2:continue
        counts[pid]=counts.get(pid,0)+1
        result.append(r)
        if len(result)==20:break
    return result

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--date',type=dt.date.fromisoformat,default=dt.datetime.now(SH).date())
    p.add_argument('--notes',type=Path)
    p.add_argument('--history',type=Path,default=ROOT/'history')
    a=p.parse_args()
    sys.stdout.reconfigure(encoding='utf-8')
    if a.notes:
        require(a.history.is_dir(),'缺少历史目录')
        output=shortlist(json.loads(a.notes.read_text(encoding='utf-8-sig')),a.date,a.history)
    else:output=plan(a.date)
    print(json.dumps(output,ensure_ascii=False,indent=2))
