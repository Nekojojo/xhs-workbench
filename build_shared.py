"""Prepare independent full and simple review pages. Does not publish."""
from pathlib import Path
import argparse,re
from daily import require,decode,KEYS
from simple_v3 import compact
def build(src,root):
    require('function feedParse(' not in src,'请使用未组装的模板')
    js=(Path(__file__).parent/'shared_feed.js').read_text(encoding='utf8')
    def replace(a,b,code):
        nonlocal src
        i=src.index(a);j=src.index(b,i)
        src=src[:i]+code+'\n'+src[j:]
    replace('function loadHistoryIndex()', 'function buildDateSelector(', "var FEED_ROOT='"+root+"';\n"+js)
    replace('function loadHistoryData(dateStr)', 'function loadTodayData()', '')
    src=re.sub(r'<script src="(?:\.\./)?history/index\.js"></script>','',src)
    src=src.replace("wbEsc(wbDate())+'　/　试用批次　 ·　 原文及内容待复核", "feedLabel()+'")
    src=src.replace("wbEsc(date)+'</b><span>'","feedLabel()+'</b><span>'")
    src=src.replace("loadHistoryIndex();\nnav(", "loadHistoryIndex();\nif(location.protocol!=='file:'){feedState='正在读取共享数据';refreshFeed('')}\nnav(")
    require("refreshFeed('')" in src and 'history-data-script' not in src,'初始化不匹配')
    return src
def main():
    p=argparse.ArgumentParser()
    p.add_argument('templates',type=Path)
    p.add_argument('out',type=Path)
    a=p.parse_args()
    pages={};baseline=None
    for f,root in [('index.html','./'),('simple/index.html','../')]:
        s=(a.templates/f).read_text(encoding='utf-8-sig')
        if root=='../' and 'function wbSample(' not in s:
            s=compact(s,(a.templates/'index.html').read_text(encoding='utf-8-sig'))
        arrays=[decode(s,k)[0] for k in KEYS+['kosAccounts','proAccounts']]
        require(not baseline or baseline==arrays,'基础数据不一致')
        baseline=arrays
        pages[f]=build(s,root)
    a.out.mkdir(parents=True,exist_ok=False)
    for name,s in pages.items():
        path=a.out/name;path.parent.mkdir(exist_ok=True)
        path.write_text(s,encoding='utf8')
if __name__=='__main__':main()
