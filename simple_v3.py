"""Assemble the compact view locally using shared UI functions. No user data or uploads."""
from daily import require

def compact(s,full):
    if 'var wbLocalPool = null;' in s and 'function wbSample(' in s:
        return s
    def block(source,start,end):
        i=source.index(start)
        return source[i:source.index(end,i)]
    for start,end,prefix in [
        ('function wbReport()', 'function renderTopbar()', 'function wbSample('),
        ('function wbRotation()', 'function renderBenchmarks()', 'var wbLocalPool = null;')]:
        code=block(full,prefix,end).replace("viralContent\\'","viral\\'")
        s=s.replace(block(s,start,end),code)
    replacements=[
        ('简易版1.6 试用','简易版3.0 试用'),
        ("if(x.collectsSource==='verified')return false;","if(!wbValid(x.collects))return true;\n if(x.collectsSource==='verified')return false;"),
        ("if(x.platform==='券商案例')return","if(x.platform==='券商案例'&&!x.sampleKind)return"),
        ('内部试用 · 发布前须人工审核','试用数据 · 原文待核实 · 发布前须人工审核'),
        ("参考笔记链接:v?.link,","参考笔记链接:v?.link,观测口径:v?wbSample(v):undefined,参考笔记发布日期:v?.publishedAt||v?.publishDate,"),
        ("var filteredViral = viralContent.filter(function(v) {","var filteredViral = viralContent.filter(function(v) {\n    if (window._sampleFilter && window._sampleFilter!=='全部' && wbSample(v)!==window._sampleFilter) return false;"),
        (" 条爆款</div>"," 条参考笔记</div>"),
        ("wbEsc(v.publishedAt || '发布时间待核')","wbEsc(wbSample(v))+' · '+wbEsc(v.publishedAt || v.publishDate || '发布时间待核')"),
        ("(n.likes || 0)","wbNum(n.likes)")]
    for source,target in replacements:
        require(source in s,'简易版模板不匹配，请检查分支版本')
        s=s.replace(source,target)
    return s
