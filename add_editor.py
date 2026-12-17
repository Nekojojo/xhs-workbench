"""Install the editorial review tools in a new local build. No uploads."""
from pathlib import Path
import sys
def enhance(s):
    def edit(old,new):
        nonlocal s
        if s.count(old)!=1:raise ValueError('模板不匹配 '+old[:40])
        s=s.replace(old,new)
    edit('</head>','''<style>
.editorBrief{padding:14px 16px;background:#fafafa;border-left:3px solid #cc1324;line-height:1.75;font-size:14px;margin:12px 0;color:#222;overflow-wrap:anywhere}
.editorBrief p{font-size:13px;margin:6px 0;color:#555}.editorBrief a{color:#bd0f20}
.pair{display:block;font-size:13px;margin:12px 0;color:#444}.pair select{display:block;font:inherit;width:100%;max-width:100%;color:#202020;background:white;padding:9px;margin-top:6px;border:1px solid #ddd}
#reviewList{max-height:260px;overflow:auto}#reviewList button{color:#bb1020!important}
</style></head>''')
    edit('function wbPanel(){',Path(__file__).with_name('editor_plus.js').read_text(encoding='utf8')+'\nfunction wbPanel(){')
    edit('复制到 QoderWork 使用','复制到获准使用的写作工具')
    edit(" '<div class=\"wb-config\">'+wbMenu", """ (source?briefFor(source,!!v)+'<button type="button" class="btn btn-sm" onclick="useAngle()">用建议问题作标题</button>'+comboSelect(h,v):'')+
 '<div class="wb-config">'+wbMenu""")
    edit(" aiPrompt=wbPrompt(template);",r" aiPrompt=wbPrompt(template)+'\n\n'+editorialPrompt();")
    edit("v?'参考笔记只借鉴结构", "v&&paired().h?'优先核对所选独立资讯，不得把笔记当成事实来源。':v?'参考笔记只借鉴结构")
    edit("选题:title||t?.name||h?.title||'请先向我询问选题'","选题:title||t?.name||h?.title||(v?angleFor(v)[0]:'请先向我询问选题')")
    lines=s.splitlines(keepends=True)
    for i,line in enumerate(lines):
        if '小红书风格标题' in line and 'xhs-titles' in line:lines[i]="    h += briefFor(t,false);\n"+line
        if '<strong>爆款原因' in line:lines[i]="    h += briefFor(v,true);\n"
        if 'id="wordCount"' in line:lines[i]=line+"""  h += '<div class="editorBrief" id="reviewList" aria-live="polite"></div>';\n"""
    s=''.join(lines)
    edit('    document.getElementById(\'main\').innerHTML = fn();',"""    document.getElementById('main').innerHTML = fn();watchReview();""")
    s=s.replace('this.getAttribute(\\\'data-t\\\')">','this.getAttribute(\\\'data-t\\\');document.getElementById(\\\'createTitle\\\').dispatchEvent(new Event(\\\'input\\\'))">')
    if not all(x in s for x in ['briefFor(t,false)','briefFor(v,true)','id="reviewList"']):raise ValueError('缺少提示位置')
    return s
if __name__=='__main__':
    a,b=map(Path,sys.argv[1:])
    pages={k:enhance((a/k).read_text(encoding='utf-8-sig')) for k in ['index.html','simple/index.html']}
    b.mkdir(parents=True,exist_ok=False)
    (b/'simple').mkdir()
    for k,s in pages.items():(b/k).write_text(s,encoding='utf8')
