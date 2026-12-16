// Read the legacy three-array export as text. Never evaluate a remote script.
var feedState='离线预览',feedSeq=0;
function feedAssert(ok,msg){if(!ok)throw Error(msg)}
function feedParse(raw,expected){
 const date=raw.match(/^\s*\/\*\s*(\d{4}-\d\d-\d\d)[^\n]*?\*\//);
 feedAssert(date&&new Date(date[1]+'T00:00:00Z').toISOString().slice(0,10)===date[1]&&date[1]<=wbToday()&&(!expected||date[1]===expected),'批次日期不符');
 const out={date:date[1]};
 const parts=raw.slice(date[0].length).trim().split(/(?:^|\n)\s*var\s+(hotspots|topicPlans|viralContent)\s*=\s*/);
 feedAssert(parts.length===7&&!parts[0],'数据文件格式错误');
 for(let j=1;j<7;j+=2)out[parts[j]]=JSON.parse(parts[j+1].trim().replace(/;$/,''),(k,x)=>expected&&typeof x==='string'?x.replace(/</g,'＜').replace(/>/g,'＞'):x);
 const {hotspots:h,topicPlans:t,viralContent:v}=out;
 feedAssert([h,t,v].every(Array.isArray)&&h.length===30&&t.length===10&&v.length===20,'数据未满 30 / 10 / 20');
 function inspect(x){
  if(typeof x==='string')feedAssert(!/[<>\x00]/.test(x),'不支持的标记');
  else if(x&&typeof x==='object')Object.values(x).forEach(inspect)
 }
 inspect(out);
 const fields=(rows,keys)=>rows.every(r=>keys.split(' ').every(k=>typeof r[k]==='string'&&r[k].trim()));
 feedAssert(fields(h,'source title tier biz framework link')&&fields(t,'name direction framework eduTopic eduCategory hotTitle time copyStyle imgStyle')&&fields(v,'title platform author category analysis template link'),'关键字段缺失');
 const texts=a=>Array.isArray(a)&&a.every(x=>typeof x==='string');
 feedAssert(h.concat(t).every(x=>texts(x.titles)&&x.titles.length)&&h.concat(v).every(x=>texts(x.tags)&&!/[\\'"\r\n]/.test(x.tags.join(''))),'标题或标签无效');
 for(const rows of [h,v]){
  feedAssert(new Set(rows.map(x=>x.id)).size===rows.length&&rows.every(x=>Number.isInteger(x.id)&&x.id>0),'编号重复或无效');
  feedAssert(expected||new Set(rows.map(x=>x.link)).size===rows.length,'原文重复');
  for(const r of rows)feedAssert(/^https?:\/\/[^'"\\\s]+$/i.test(r.link)&&!/[\\'"]/.test([r.biz,r.platform,r.category].join('')),'原文或分类无效')
 }
 feedAssert(h.every((x,i)=>x.id===i+1&&(i>=20?x.mx===true&&x.source==='东方财富妙想':!x.mx&&x.source!=='东方财富妙想')),'妙想分组不符');
 feedAssert(t.every(x=>h.some(r=>r.id===x.relatedHotId)&&Number.isFinite(x.stars)&&x.stars>=0&&x.stars<=5),'选题关联异常');
 const ids=new Set();
 for(const r of v){
  const match=r.link.match(/^https:\/\/www\.xiaohongshu\.com\/(?:explore|discovery\/item)\/([a-f0-9]{24})(?:[?#]|$)/i);
  feedAssert(match&&(expected||!ids.has(match[1].toLowerCase())),'笔记链接无效或重复');ids.add(match[1].toLowerCase());
  if(!['verified','observed'].includes(r.collectsSource)||!Number.isInteger(r.collects)||r.collects<0)Object.assign(r,{collects:null,viralScore:null,collectsSource:'unknown',analysis:'互动数据待核，仅供结构参考。'})
 }
 return out
}
async function readFeed(path){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),12000);
 try{const response=await fetch(FEED_ROOT+path,{cache:'no-store',signal:abort.signal});feedAssert(response.ok,'读取失败');return await response.text()}finally{clearTimeout(timer)}
}
function feedLabel(){
 const missing=viralContent.filter(r=>!r.observedAt).length;
 return wbEsc(wbDate())+' · '+(currentHistoryDate?'历史回放，可能含重复项':wbEsc(feedState))+(wbDate()===wbToday()?'':' · 非今日')+'　热点 '+hotspots.length+'　选题 '+topicPlans.length+'　笔记 '+viralContent.length+(missing?'　缺观测时间 '+missing+' 篇':'')+'　原文待核'
}
async function refreshFeed(day){
 const seq=++feedSeq;
 _historyLoading=true;
 try{
  const d=feedParse(await readFeed(day?'history/data-'+day+'.js':'data.js'),day);
  if(seq!==feedSeq)return;
  if(!day){
   feedAssert(d.date>=wbBatch,'线上批次早于内置样本');
   _originalHotspots=JSON.parse(JSON.stringify(d.hotspots));
   _originalTopicPlans=JSON.parse(JSON.stringify(d.topicPlans));
   _originalViralContent=JSON.parse(JSON.stringify(d.viralContent));
   wbBatch=d.date;feedState='共享数据'
  }
  hotspots=d.hotspots;topicPlans=d.topicPlans;viralContent=d.viralContent;
  currentHistoryDate=day||'';window._sampleFilter='全部';focusIdx=0;
 }catch(err){
  if(seq!==feedSeq)return;
  if(day){updateDateLabel(currentHistoryDate);alert('历史数据未通过检查，已保留当前页面。');return}
  feedState='读取异常，保留原批次';console.warn(err.message)
 }finally{if(seq===feedSeq)_historyLoading=false}
 nav(currentPage)
}
function loadHistoryData(day){if(/^\d{4}-\d\d-\d\d$/.test(day))return refreshFeed(day)}
async function loadHistoryIndex(){
 if(location.protocol==='file:')return;
 try{
  const raw=await readFeed('history/index.js');
  const dates=JSON.parse(raw.replace(/^\s*var\s+HISTORY_DATES\s*=\s*/,'').trim().replace(/;$/,''));
  feedAssert(Array.isArray(dates)&&dates.every(d=>/^\d{4}-\d\d-\d\d$/.test(d)),'历史索引异常');
  _historyDates=Array.from(new Set(dates)).sort();buildDateSelector(_historyDates)
 }catch(e){console.warn('历史索引未加载')}
}
