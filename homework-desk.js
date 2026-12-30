/* Dashboard uses the same assignment IDs and saved drafts as the exercise player. */
(function(){
'use strict';
const data=window.arina1214Data;
if(!data||!window.arinaDeskBatches)return;
const doc=document,body=doc.body,side=doc.getElementById('side'),desk=doc.createElement('section');
desk.id='arDesk';desk.setAttribute('aria-label','Домашняя работа');
doc.querySelector('.main').prepend(desk);
const shapes={
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 train:'M4 20V4m0 16h17M7 14l5-5 3 3 6-7m-6 0h6v6',
 pen:'m15 5 4 4M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM12 20h9',
 date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 15h1m3 0h1m3 0h1',
 archive:'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
 right:'M5 12h14m-6-6 6 6-6 6',chev:'m9 6 6 6-6 6',check:'m5 12 4 4L19 6',
 chart:'M4 20V4m0 16h17M9 16v-5m5 5V6m5 10V9',
 mail:'M3 5h18v14H3zM3 6l9 7 9-7',clock:'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9M12 7v5l3 2'
};
const icon=k=>'<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[k]+'"/></svg>';
side.querySelector('.evBrand').innerHTML='<span class="arMark">'+icon('book')+'</span><span>Арина<small>ЕГЭ · Английский</small></span>';
const stat=side.querySelector('[data-statgrad]');stat.insertAdjacentHTML('afterbegin',icon('check'));
const topics=side.querySelector('[data-k="topics"]');topics.insertAdjacentHTML('beforebegin','<hr class="evKeep">');
const archiveButton=doc.createElement('button');
archiveButton.type='button';archiveButton.className='evKeep evItem arHistory';
archiveButton.innerHTML=icon('archive')+'<span>Прошлые задания<small></small></span>';
side.querySelector('[data-k="hw"]').after(archiveButton);
archiveButton.onclick=()=>openPastHomework();
const resources=doc.querySelector('#evG-trainers');
const resourceToggle=side.querySelector('[data-k="trainers"]');
resourceToggle.insertAdjacentHTML('beforeend',icon('chev'));
const memo=side.querySelector('a[href*="pamyatki-lexis"]');
const list=doc.createElement('button');
list.type='button';list.innerHTML=icon('train')+'Тренажёры';
memo.className='arMaterial';list.className='arMaterial';
resources.prepend(list,memo);
const syncResources=()=>{
 const open=resources.classList.contains('open');
 doc.querySelectorAll('[data-k="trainers"]').forEach(el=>{
  el.setAttribute('aria-controls',resources.id);el.setAttribute('aria-expanded',String(open));
 });
};
new MutationObserver(syncResources).observe(resources,{attributes:true,attributeFilter:['class']});syncResources();
function collapseResources(){
 resources.classList.remove('open');side.classList.remove('open');
}
memo.addEventListener('click',collapseResources);
list.onclick=()=>{
 collapseResources();closeFullScreen();openTrainersTab();
 const grid=doc.querySelector('#fullScreenPanel .trGrid');
 for(const item of resources.querySelectorAll(':scope > :is(button,a):not(.arMaterial):not(.trTabBtn)')){
  const btn=doc.createElement('button');btn.type='button';btn.className='trTile';
  const label=item.cloneNode(true),hint=label.querySelector('small');
  hint?.remove();
  const heading=doc.createElement('b');heading.textContent=label.textContent.trim().replace(/^09[.]11[.]2026 · /,'');
  btn.append(heading);if(hint)btn.append(hint);
  btn.onclick=()=>{closeFullScreen();item.click()};
  if(item.getAttribute('onclick')?.includes('vocabulary3036')){
   if(hint)hint.textContent='Homework · варианты 1–10';
   btn.onclick=()=>{evGo('hw');desk.querySelector('.words .arStart,.words .arCell')?.focus()};
  }
  grid.append(btn);
 }
};
const diag=doc.querySelector('.main>p a[href*="diagnostic-listening"]');
if(diag){
 const link=doc.createElement('a');link.href=diag.href;link.className='evItem evKeep';link.innerHTML=icon('chart')+'Диагностика';link.title=diag.textContent;side.append(link);
}
const close=doc.createElement('button');close.type='button';close.className='arSideClose evKeep';close.textContent='Закрыть меню';close.onclick=()=>side.classList.remove('open');side.querySelector('.evBrand').after(close);
const month=d=>ArinaCal.ru(d);
const complete=id=>Boolean(w3Get(id).done);
const draft=id=>!complete(id)&&Object.keys(w3Get(id).draft||{}).length>0;

function card(list,gr){
 const a=list.filter(id=>!complete(id)),n=list.length-a.length;
 const next=a.filter(draft).sort((a,b)=>(w3Get(b).edited||0)-(w3Get(a).edited||0))[0]||a[0];
 const title=gr?'Грамматика':'Лексика';
 const cta=next?(draft(next)?'Продолжить':'Начать')+' вариант '+Number(next.slice(8)):'Все варианты сданы';
 const cells=list.map(id=>{
  const num=Number(id.slice(8)),state=complete(id)?'sent':draft(id)?'writing':'empty';
  const label=title+' · Вариант '+num+' · '+({sent:'сдано',writing:'черновик',empty:'не сдано'})[state];
  return '<button class="arCell '+state+'" data-variant="'+id+'" aria-label="'+label+'" title="'+w3Esc(data[id].title)+'">'+num+(state==='sent'?icon('check'):state==='writing'?'<i></i>':'')+'</button>';
 }).join('');
 return '<article class="arSet '+(gr?'forms':'words')+'"><div class="arHead"><span class="arBadge">'+icon(gr?'pen':'book')+'</span><div><h2>'+title+'</h2><p>'+(gr?'Впиши форму слова':'Выбери слово по смыслу')+'</p></div><b>'+n+' / '+list.length+'</b></div>'+
 '<div class="arNums">'+cells+'</div>'+(next?'<button class="arStart" data-start="'+next+'">'+cta+icon('right')+'</button>':'<div class="arSent">'+icon('check')+cta+'</div>')+'</article>';
}

/* 23 December: reuse original task IDs and keep only work not yet submitted. */
const wednesdayListeningId='hw1223-listening23';
let wednesdayListeningSent=false;
const wednesdayReading='w4l2-r11',wednesdaySpeaking='w4l2-iv-schools';
const educationCards='education-30-days-cards.html';
function availableWednesday(){
 const done=id=>complete(id)&&!w3Get(id).done?.pending;
 const items=[
   !wednesdayListeningSent&&['Listening','Tasks 2 & 3–9','data-ar19="wedListen"'],
   !done(wednesdayReading)&&['Reading','Task 11 · 2 texts','data-ar-wed-task="read" data-variant="'+wednesdayReading+'"'],
   ...[2,5].filter(n=>!window.arina19Sent('hw1220-e'+n)).map(n=>['Writing','Email '+n,'data-ar19="next" data-ar-wed-letter data-new-open="w" data-new-item="'+n+'"']),
   !done(wednesdaySpeaking)&&['Speaking','Schools of the future','data-ar-wed-task="speak" data-variant="'+wednesdaySpeaking+'"']
 ].filter(Boolean);
 return '<section id="homework-23-december" class="arExtraHomework arWednesday" aria-label="Homework for Wednesday 23 December"><div class="arWedHead"><div><small>WEDNESDAY · 23 DECEMBER</small><h2>Homework</h2><p>Только задания, которые ещё не сданы.</p></div><a class="arTopicsShortcut" href="'+educationCards+'"><span>TOPICS · FLASHCARDS</span><strong>Education · 30 Days Practice</strong></a><a class="arTopicsShortcut arCompareShortcut" href="https://altatiana7.github.io/Tatyana-English-Hub/ege-trainers/task4-compare.html?v=20261226-speed" target="_blank" rel="noopener"><span>SPEAKING · TASK 4</span><strong>Compare Photos · Speed Game</strong><span>Advantages / Disadvantages · 20 sec</span></a></div><div class="arWedList">'+(items.length?items.map(([t,l,a])=>'<button type="button" '+a+'><b>'+t+'</b><span>'+l+'</span></button>').join(''):'<strong>✓ Всё сдано</strong>')+'</div></section>';
}
const topicsGroup=doc.getElementById('evG-topics');
if(topicsGroup){
 doc.querySelectorAll('.evItem[data-k="topics"],#evTabs [data-k="topics"]').forEach(b=>{for(const t of b.childNodes){if(t.nodeType===3&&t.textContent.trim()==='Темы')t.textContent='Topics'}});
 const topicsTab=doc.querySelector('.side .evItem[data-k="topics"]');
 const homeworkTab=doc.querySelector('.side .evItem[data-k="hw"]');
 if(topicsTab&&homeworkTab)homeworkTab.after(topicsTab,topicsGroup);
 if(new URLSearchParams(location.search).get('section')==='topics'&&!topicsGroup.classList.contains('open'))topicsTab?.click();
 const deckLink=doc.createElement('a');
 deckLink.className='evEduTopic arTopicDeck';deckLink.href=educationCards;deckLink.textContent='Education · 30 Days Practice';
 deckLink.setAttribute('aria-label','Education · 30 Days Practice · 60 question and answer cards');
 topicsGroup.prepend(deckLink);
}
doc.head.insertAdjacentHTML('beforeend',`<style>

.side .evItem[data-k="topics"],.side .evItem[data-k="topics"]:not(.on){color:#174a39;font-weight:800;background:#ddf0e5;border-left:3px solid #388570}
.side .evItem[data-k="topics"].on{background:#c9e8d8}
.side a.arTopicDeck{font-weight:750!important}
.arWedHead{display:flex;align-items:center;justify-content:space-between;gap:6px 12px;margin-bottom:4px}
.arTopicsShortcut{display:block;flex:0 1 auto;padding:5px 10px;border:1px solid #86b69f;border-radius:8px;background:#dcefe5;color:#164635;text-decoration:none;line-height:1.2}
.arTopicsShortcut span,.arTopicsShortcut strong{display:block}.arTopicsShortcut span{font-size:10px;font-weight:750;letter-spacing:.065em;margin-bottom:2px}.arTopicsShortcut strong{font-size:13px;font-weight:750}
.arCompareShortcut{background:#edf3ff;color:#244776;border-color:#a9c1e0;min-height:44px}.arCompareShortcut:hover{background:#dce9fb}.arCompareShortcut span:last-child{letter-spacing:0;font-size:11px;margin:3px 0 0}.arTopicsShortcut:hover{background:#cce9d9}.arTopicsShortcut:focus-visible{outline:2px solid #1e6e52;outline-offset:2px}
@media(max-width:800px){#evTabs button[data-k="topics"]{background:#dcefe5;color:#174a39;font-weight:800;border-radius:8px}#evTabs button[data-k="topics"].on{background:#c9e8d8}}
@media(max-width:540px){.arWedHead{align-items:flex-start;flex-wrap:wrap}.arTopicsShortcut{margin-bottom:3px}}
.arTopicDeck{display:block;color:#215a45;text-decoration:none;padding:7px 10px;margin:4px 0 7px;border:1px solid #b5d7c8;border-radius:8px;line-height:1.24;background:#e6f4eb}
.arWednesday{display:block!important;background:#f2f9f5!important;border:1px solid #c8ded1!important;padding:12px!important;margin:0 0 10px!important;border-radius:13px}
.arWednesday h2{margin:0;color:#194e3f}.arWednesday p{margin:1px 0 7px;font-size:13px}.arWednesday small{font-weight:800;letter-spacing:.07em;color:#3a695b}
.arWedList{display:grid;grid-template-columns:repeat(auto-fit,minmax(124px,1fr));gap:7px}.arWednesday .arWedList button{width:100%;margin:0;text-align:left;min-height:54px}.arWedList span{display:block;font-size:12px;font-weight:500;line-height:1.25}
.arWedList button[data-new-open]{background:#f8eef9;color:#602c64;border-color:#dbc4e0}.arWedList button[data-variant="w4l2-r11"]{background:#edf4fc;color:#244776;border-color:#bfd2e9}

/* Wednesday Homework layout only: moderate widths and content-sized rows. */
body.deskOn.evHomeOn .main:has(#homework-23-december,#ar19Frame){padding:8px clamp(8px,1vw,15px) 6px!important}
body.deskOn #arDesk:has(#homework-23-december,#ar19Frame){max-width:1200px;margin:0 auto;gap:8px}
#arDesk .arWednesday{padding:9px 10px!important;margin:0!important}
#arDesk .arWednesday .arWedList{grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:6px;max-width:1060px}
#arDesk .arWednesday .arWedList button{padding:5px 8px;min-height:44px}
#arDesk:has(#ar19Frame)>.arFresh{justify-self:start;padding:5px 10px;min-height:34px}
#fullScreenPanel:has(#plRoot[data-ar-wed-task="read"]){overflow:auto!important}
#fullScreenPanel:has(#plRoot[data-ar-wed-task="read"])>.content{height:auto;max-width:1120px!important}
#plRoot[data-ar-wed-task="read"].plReadMaster.plWide{height:auto}
#plRoot[data-ar-wed-task="read"].plReadMaster :is(.plCard,.rdGrid){flex:0 0 auto;align-items:start}
#plRoot[data-ar-wed-task="read"].plReadMaster :is(.rdText,.rdQs){padding:8px 10px!important}
#plRoot[data-ar-wed-task="read"].plReadMaster.plReadMatch .rdText p{max-width:78ch}
#plRoot[data-ar-wed-task="speak"]{width:100%;max-width:960px;margin-inline:auto}
@media(max-width:800px){body.deskOn.evHomeOn .main:has(#homework-23-december,#ar19Frame){padding:8px 7px calc(54px + env(safe-area-inset-bottom))!important}#plRoot[data-ar-wed-task="read"].plReadMaster.plWide .rdText{min-height:0}}

/* 30 December: scoped compact dashboard. The legacy arNewSets CSS is injected later,
   so explicit specificity and priority prevent the 12-column grid from collapsing. */
body.deskOn #arDesk .ar30Sets.arNewSets{display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr))!important;gap:8px!important;align-items:stretch;width:100%;margin:0!important}
body.deskOn #arDesk .ar30Sets.arNewSets>.arSet{grid-column:span 4!important;min-width:0!important;min-height:0!important;height:auto!important;margin:0!important;padding:9px!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:6px!important}
body.deskOn #arDesk .ar30Sets.arNewSets>.arSet:nth-child(n+4){grid-column:span 3!important}
body.deskOn #arDesk .ar30Sets .arHead{display:grid!important;grid-template-columns:30px minmax(0,1fr) auto!important;gap:6px!important;min-width:0;align-items:start!important;margin:0!important}
body.deskOn #arDesk .ar30Sets .arBadge{width:30px!important;height:30px!important;border-radius:8px!important}
body.deskOn #arDesk .ar30Sets .arHead h2{font-size:clamp(15px,1.3vw,19px)!important;line-height:1.16!important;margin:0!important;overflow-wrap:normal}
body.deskOn #arDesk .ar30Sets .arHead p{font-size:12px!important;line-height:1.25!important;margin:2px 0 0!important}
body.deskOn #arDesk .ar30Sets .arHead>b{font-size:12px!important;white-space:nowrap;line-height:1.3}
body.deskOn #arDesk .ar30Sets .ar30Nums{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important;margin:0!important}
body.deskOn #arDesk .ar30Sets .ar30N2{grid-template-columns:repeat(2,minmax(0,1fr))!important}
body.deskOn #arDesk .ar30Sets .ar30N1{grid-template-columns:1fr!important}
body.deskOn #arDesk .ar30Sets .arCell{min-width:0!important;min-height:0!important;height:33px!important;line-height:1!important;font-size:15px!important;padding:4px 6px!important;margin:0!important;border-radius:7px!important}
body.deskOn #arDesk .ar30Sets .arStart{height:34px!important;min-height:0!important;font-size:13px!important;padding:5px 8px!important;white-space:normal;margin:0!important;border-radius:7px!important}
body.deskOn #arDesk #homework-30-december.arCurrentIntro{min-height:78px!important;padding:9px 16px!important;margin:0!important;gap:2px!important}
body.deskOn #arDesk #homework-30-december h1{font-size:clamp(19px,2vw,25px)!important;margin:1px 0 3px!important;line-height:1.15!important}
body.deskOn #arDesk #homework-30-december .arKicker{font-size:12px!important;margin:0!important}
body.deskOn #arDesk #homework-30-december .arProgress{font-size:13px!important;margin:0!important}
#arDesk .ar30Previous{padding:0!important;margin-top:3px!important;border-radius:10px}
#arDesk .ar30Previous>summary{min-height:36px!important;background:#dfece4;border-radius:9px;color:#184b3d;cursor:pointer;font-size:14px!important;font-weight:750;padding:7px 12px!important}
#arDesk .ar30PreviousContent{display:grid;gap:8px;padding:8px}
@media(max-width:1050px){body.deskOn #arDesk .ar30Sets.arNewSets>.arSet:nth-child(n){grid-column:span 4!important}}
@media(max-width:760px){body.deskOn #arDesk .ar30Sets.arNewSets>.arSet:nth-child(n){grid-column:span 6!important}}
@media(max-width:450px){body.deskOn #arDesk .ar30Sets.arNewSets>.arSet:nth-child(n){grid-column:span 12!important}body.deskOn #arDesk .ar30Sets .arCell{height:38px!important}}

/* Homework focus: dashboard stays compact, every opened assignment uses the viewport. */
body.deskOn:has(#ar19Frame),body.deskOn:has(#fullScreenPanel[style*="display: block"] #plRoot),body.deskOn:has(#taskModal[style*="display: block"]){overflow:hidden!important;--side:0px}
body.deskOn:has(#ar19Frame) :is(#side,#evTabs,.top),body.deskOn:has(#fullScreenPanel[style*="display: block"] #plRoot) :is(#side,#evTabs,.top),body.deskOn:has(#taskModal[style*="display: block"]) :is(#side,#evTabs,.top){display:none!important}
body.deskOn.evHomeOn .main:has(#ar19Frame){margin:0!important;padding:0!important;min-height:0!important;max-width:none!important}
body.deskOn #arDesk:has(#ar19Frame){position:fixed!important;inset:0!important;z-index:150!important;display:grid!important;grid-template-rows:auto minmax(0,1fr)!important;gap:0!important;max-width:none!important;width:100%!important;height:100dvh!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:#fdfcf8;overflow:hidden!important}
body.deskOn #arDesk:has(#ar19Frame)>.arFresh{justify-self:start;align-self:start;margin:5px 10px 4px!important;min-height:30px!important;padding:4px 10px!important;font-size:13px!important}
body.deskOn #arDesk #ar19Frame{display:block!important;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important}
body.deskOn #fullScreenPanel:has(#plRoot){inset:0!important;max-width:none!important;overflow:auto!important;padding:6px clamp(8px,1vw,14px)!important}
body.deskOn #fullScreenPanel:has(#plRoot)>.content,body.deskOn #fullScreenPanel #plRoot{width:100%!important;max-width:none!important}
body.deskOn #taskModal[style*="display: block"]{inset:0!important}
body.deskOn #taskModal[style*="display: block"] .taskModalCard{width:100%!important;max-width:none!important;margin:0!important;border-radius:0!important}
</style>`);

const homework19={
 dec30:['Homework · Work & Careers · 30 December','homework-30-december.html?v=20261230-compact-focus'],
 wedListen:['Listening · Tasks 2 & 3–9','homework-23-listening.html'],
 next:['ЕГЭ · Продолжение','homework-19/next.html'],
 ege:['Практика ЕГЭ','homework-19/ege.html'],
 edu:['Education Revision','homework-19/education.html']
};
/* 30 December: isolated assignment identifiers; the existing submission RPC and historical records stay unchanged. */
const dec30Ids=['hw1230-r','hw1230-g','hw1230-wf','hw1230-e1','hw1230-e2','hw1230-essay','hw1230-iv19','hw1230-iv33','hw1230-iv26','hw1230-iv10','hw1230-iv16','hw1230-photo'];
const dec30Sent=new Set(),dec30Sending=new Set();
window.arina30Sent=id=>dec30Ids.includes(id)&&dec30Sent.has(id);
window.arina30Submit=async(payload)=>{
 const id=payload?.test_id;
 if(!dec30Ids.includes(id))throw Error('Unknown assignment');
 await window.arina19Sync();
 if(dec30Sent.has(id))return true;
 if(dec30Sending.has(id))throw Error('Already sending');
 dec30Sending.add(id);
 try{
  const result=await saveArinaHomework(payload);
  if(result==null||result===false||result.error||result.success===false||result.ok===false)throw Error('Unconfirmed');
  dec30Sent.add(id);return true;
 }finally{dec30Sending.delete(id)}
};
function december30Card(){
 const n=dec30Ids.filter(id=>dec30Sent.has(id)).length;
 const cards=[
  {stage:1,title:'Грамматика',desc:'Впиши форму слова · 19–24',tone:'forms',icon:'pen',tiles:['1','2','3','4','5','6'],ids:Array(6).fill('hw1230-g')},
  {stage:2,title:'Словообразование',desc:'Образуй слово · 25–29',tone:'words',icon:'book',tiles:['1','2','3','4','5'],ids:Array(5).fill('hw1230-wf')},
  {stage:3,title:'Письмо',desc:'Электронное письмо №37',tone:'letters',icon:'mail',tiles:['1','2'],ids:['hw1230-e1','hw1230-e2'],labels:['Work or study','Inventions']},
  {stage:0,title:'Чтение',desc:'Задание 12–18 · REDO',tone:'words',icon:'book',tiles:['13','15','16','17','18'],ids:Array(5).fill('hw1230-r')},
  {stage:4,title:'Эссе',desc:'Задание 38 · Future Jobs',tone:'letters',icon:'chart',tiles:['1'],ids:['hw1230-essay']},
  {stage:5,title:'Интервью',desc:'Задание 3 · 5 аудио',tone:'forms',icon:'clock',tiles:['1','2','3','4','5'],ids:['hw1230-iv19','hw1230-iv33','hw1230-iv26','hw1230-iv10','hw1230-iv16'],labels:['Household chores','Planning the day','Helping others','Foreign languages','Science']},
  {stage:6,title:'Сравнение фото',desc:'Задание 4 · Volunteering',tone:'words',icon:'book',tiles:['1'],ids:['hw1230-photo']}
 ];
 const make=c=>{
  const flags=c.ids.map(id=>dec30Sent.has(id)),done=flags.filter(Boolean).length,first=flags.indexOf(false),next=first<0?0:first;
  const nums=c.tiles.map((label,i)=>'<button type="button" class="arCell '+(flags[i]?'sent':'empty')+'" data-ar19="dec30" data-new-open="'+c.stage+'" data-new-item="'+(i+1)+'" title="'+(c.labels?.[i]||c.title+' · '+label)+'" aria-label="'+c.title+' · '+(c.labels?.[i]||label)+(flags[i]?' · сдано':'')+'">'+label+(flags[i]?icon('check'):'')+'</button>').join('');
  return '<article class="arSet '+c.tone+'"><div class="arHead"><span class="arBadge">'+icon(c.icon)+'</span><div><h2>'+c.title+'</h2><p>'+c.desc+'</p></div><b>'+done+' / '+c.tiles.length+'</b></div><div class="arNums ar30Nums ar30N'+c.tiles.length+'">'+nums+'</div><button type="button" class="arStart" data-ar19="dec30" data-new-open="'+c.stage+'" data-new-item="'+(next+1)+'">'+(first<0?'Открыть сданное':'Открыть задание')+icon('right')+'</button></article>';
 };
 return '<header id="homework-30-december" class="arIntro arCurrentIntro"><div class="arKicker">'+icon('date')+'30 декабря</div><h1>Домашняя работа</h1><div class="arProgress"><progress value="'+n+'" max="12" aria-label="Сдано заданий"></progress><span>Сдано <b>'+n+' из 12</b></span></div></header><section class="arSets arNewSets ar30Sets" aria-label="Домашняя работа на 30 декабря">'+cards.map(make).join('')+'</section>';
}
const valid19=/^(?:hw1216-(?:g(?:1[1-9]|20)|wf(?:[1-9]|10)|v1[1-5])|hw1220-(?:r[gwv]|n[gv]|e[1-6]))$/;
const sending19=new Set();
const server19=new Set();
let sync19=null;
window.arina19Sent=id=>valid19.test(id)&&(server19.has(id)||(complete(id)&&!w3Get(id).done.pending));
window.arina19Sync=()=>sync19??=(async()=>{
 try{
  const rows=await arinaFetchDone();
  if(!Array.isArray(rows))return;
  wednesdayListeningSent=rows.some(row=>['hw1223-listening23','arina-diagnostic-listening-reading-2026-11'].includes(row?.test_id));
  for(const row of rows){
   const id=row?.test_id;
   if(dec30Ids.includes(id)&&Array.isArray(row.details)&&row.details.some(d=>String(d?.chosen??'').trim()&&String(d.chosen).trim()!=='—'))dec30Sent.add(id);
   if(!valid19.test(id))continue;
   if(Array.isArray(row.details)&&row.details.length&&row.details.every(d=>!String(d?.chosen??'').trim()||String(d.chosen).trim()==='—'))continue;
   server19.add(id);
  }
  paint();
 }finally{sync19=null}
})();
const count19=()=>['g','wf','v'].flatMap((t,i)=>Array.from({length:i===2?5:10},(_,n)=>'hw1216-'+t+((i===1?1:11)+n))).filter(window.arina19Sent).length;
window.arina19Submit=async(payload,answers)=>{
 const id=payload.test_id;
 if(!valid19.test(id))throw Error('Unknown variant');
 await window.arina19Sync();
 if(window.arina19Sent(id))return;
 if(sending19.has(id))throw Error('Already sending');
 sending19.add(id);
 try{
  const result=await saveArinaHomework(payload);
  if(result==null||result===false||result.error||result.success===false||result.ok===false)throw Error('Unconfirmed');
  server19.add(id);
  w3Set(id,{done:{answers,total:payload.max_score,date:new Date().toLocaleDateString('ru-RU'),pending:false}});
 }finally{sending19.delete(id)}
};
const freshIds=['hw1220-ng','hw1220-nv',...Array.from({length:6},(_,i)=>'hw1220-e'+(i+1))];
const freshCompleted=()=>freshIds.filter(window.arina19Sent).length;
function freshCard(type){
 const ix=type==='g'?0:type==='v'?1:2,writing=ix===2;
 const title=['Грамматика','Лексика','Письмо'][ix],desc=['Впиши форму слова','Выбери слово по смыслу','Электронное письмо №37'][ix];
 const topics=['Volunteering','Natural phenomena','Future plans','Camping','Environment protection','Russian cuisine'];
 const flags=Array.from({length:6},(_,n)=>window.arina19Sent(freshIds[writing?n+2:ix]));
 const n=flags.filter(Boolean).length, first=flags.indexOf(false);
 const qs=Array.from({length:6},(_,i)=>{
 const detail=writing?topics[i]:'пропуск '+((ix===0?19:31)+i);
 return '<button type="button" class="arCell '+(flags[i]?'sent':'empty')+'" data-ar19="next" data-new-open="'+type+'" data-new-item="'+(i+1)+'" title="'+detail+'" aria-label="'+title+' · '+detail+(flags[i]?' · сдано':'')+'">'+(i+1)+(flags[i]?icon('check'):'')+'</button>';
 }).join('');
 const cta=first<0?'Открыть сданное':writing?'Открыть письмо '+(first+1):'Открыть задание';
 return '<article class="arSet '+['forms','words','letters'][ix]+'"><div class="arHead"><span class="arBadge">'+icon(['pen','book','mail'][ix])+'</span><div><h2>'+title+'</h2><p>'+desc+'</p></div><b>'+n+' / 6</b></div><div class="arNums">'+qs+'</div><button type="button" class="arStart" data-ar19="next" data-new-open="'+type+'" data-new-item="'+(first<0?1:first+1)+'">'+cta+icon('right')+'</button></article>';
}
function show19(code,block,item,wed=false){
 if(!Object.hasOwn(homework19,code))return;
 const [name,url]=homework19[code];
 const frame=doc.createElement('iframe');
 frame.id='ar19Frame';frame.title=name;if(code==='dec30')frame.allow='microphone';frame.src=url+(code==='dec30'&&block!==undefined?'&'+new URLSearchParams({stage:block,item:item||'1'}):code==='ege'?'?v=submitted-status':code==='next'?'?'+new URLSearchParams({v:'20261220-cards',block:block||'g',item:item||'1',...(wed?{layout:'wed-compact'}:{})}):'');
 frame.style.cssText='display:block;width:100%;height:100%;min-height:0;background:#fdfcf8;border:0;border-radius:0';
 // Earlier assignments use the same full-height host. Widen their existing page
 // containers only; leave their content, audio, keys and submission logic intact.
 if(code!=='dec30')frame.addEventListener('load',()=>{
  try{
   const child=frame.contentDocument;if(!child?.head)return;
   const wide=child.createElement('style');wide.id='arinaHomeworkFullViewport';
   wide.textContent=':is(body>main,body>header,body>.wrap,html.wed-compact .wrap){max-width:none!important;width:100%;margin-inline:0!important}'+(code==='wedListen'?'.panes>section,.panes #passage{max-height:none!important;overflow:visible!important}':'');
   child.head.append(wide);
  }catch{/* The full-height frame remains usable if the child cannot be styled. */}
 });
 const back=doc.createElement('button');
 back.type='button';back.className='arFresh';back.textContent='← К домашке';
 back.onclick=()=>{desk.replaceChildren();paint();(block?desk.querySelector('.arStart[data-new-open="'+block+'"]'):desk.querySelector('[data-ar19="'+code+'"]'))?.focus()};
 desk.replaceChildren(back,frame);back.focus();scrollTo(0,0);
}
function paint(){
 if(desk.querySelector('#ar19Frame'))return;
 const batches=arinaDeskBatches(),b=batches.find(x=>x.tasks.some(t=>data[t.id]));
 if(!b)return;
 const ids=b.tasks.map(t=>t.id).filter(id=>data[id]);
 const prior=batches.filter(x=>x.given<b.given),latest=batches.filter(x=>x.given>b.given);
 const old=prior.reduce((sum,x)=>sum+x.left.length,0);
 const count=ids.filter(complete).length;
 const note=prior.length?month(prior[0].due)+(prior[0].left.length?'':' ✓'):'Архив';
 archiveButton.querySelector('em')?.remove();
 if(prior[0]?.left.length)archiveButton.insertAdjacentHTML('beforeend','<em aria-label="Не сдано за прошлые уроки: '+old+'">'+prior[0].left.length+'</em>');
 archiveButton.querySelector('small').textContent=note;
 archiveButton.title=old?'Несданных заданий за все прошлые уроки: '+old:'Открыть архив по датам';
 const help=desk.querySelector('#ar19Old .arGuide')?.open;const oldOpen=desk.querySelector('#ar30Previous')?.open;
 const badge=doc.getElementById('evLeft');
 if(badge){
  const remaining=dec30Ids.filter(id=>!dec30Sent.has(id)).length;
  badge.title='Осталось в текущей домашке';badge.textContent=remaining;badge.style.display=remaining?'':'none';
 }
 if(!body.classList.contains('deskOn'))return;
 const recent=freshCompleted();
 desk.innerHTML=december30Card()+'<details class="arGuide ar30Previous" id="ar30Previous" '+(oldOpen?'open':'')+'><summary>'+icon('archive')+'Предыдущая домашняя работа'+icon('chev')+'</summary><div class="ar30PreviousContent">'+availableWednesday()+'<header class="arIntro arCurrentIntro"><div class="arKicker">'+icon('date')+'20 декабря'+'</div><h1>Домашняя работа</h1><div class="arProgress"><progress value="'+recent+'" max="8" aria-label="Сдано блоков и писем"></progress><span>Сдано <b>'+recent+' из 8</b></span></div></header>'+
 '<section class="arSets arNewSets" aria-label="Домашняя работа на 20 декабря">'+['g','v','w'].map(freshCard).join('')+'</section>'+
 '<section class="arExtraHomework" aria-label="Домашняя работа к 19 декабря"><b>К уроку 19 декабря</b>'+
 '<button type="button" data-ar19="ege">Практика ЕГЭ · '+(count19()?('сдано '+count19()+' из 25'):'25 вариантов')+'</button>'+
 '<button type="button" data-ar19="edu">Education Revision · лексика, грамматика, чтение и аудио</button></section>'+
 '<details class="arGuide" '+(desk.querySelector('#ar19Old')?.open?'open':'')+' id="ar19Old"><summary>'+icon('archive')+'Предыдущая домашняя работа'+icon('chev')+'</summary>'+
 '<header class="arIntro"><div class="arProgress"><progress value="'+count+'" max="'+ids.length+'"></progress><span>Сдано <b>'+count+' из '+ids.length+'</b></span></div></header>'+
 latest.map(x=>'<button class="arFresh" data-date="'+x.given+'">К уроку '+month(x.due)+' · осталось '+x.left.length+icon('right')+'</button>').join('')+
 '<div class="arSets">'+card(ids.filter(id=>data[id].rows),true)+card(ids.filter(id=>data[id].choices),false)+'</div>'+
 '<section class="arExtraHomework" aria-label="Дополнительные задания"><b>Дополнительные задания</b>'+b.tasks.filter(t=>!data[t.id]).map(t=>'<button type="button" data-variant="'+w3Esc(t.id)+'">'+w3Esc(t.title)+(complete(t.id)?' ✓ Сдано':'')+'</button>').join('')+'</section>'+
 '<div class="arHelp"><span>'+icon('mail')+'Отправляй каждый вариант учителю отдельно.</span><span class="arLegend"><i></i>Черновик '+icon('check')+'Сдано</span></div>'+
 '<div class="arBottom"><button class="arMobilePast" data-archive>'+icon('archive')+'Прошлые задания'+(prior.length&&!prior[0].left.length?'<em>✓ Сдано</em>':'')+icon('chev')+'</button>'+
 '<details class="arGuide" '+(help?'open':'')+'><summary>'+icon('mail')+'Как сдать работу'+icon('chev')+'</summary><ol><li>Открой любой вариант и заполни все семь пропусков.</li><li>Нажми «Отправить учителю». Дождись галочки у номера варианта.</li><li>После отправки изменить ответы нельзя. Работу проверит учитель.</li></ol></details></div></details></div></details>';

}
desk.addEventListener('toggle',e=>{
 if(e.target.open&&e.target.matches('details:not(#ar19Old):not(#ar30Previous)')){
  desk.querySelectorAll('details[open]').forEach(x=>{if(x!==e.target&&x.id!=='ar19Old'&&x.id!=='ar30Previous'&&!x.contains(e.target))x.open=false});
  e.target.scrollIntoView({block:'nearest'});
 }
},true);
desk.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.ar19)show19(b.dataset.ar19,b.dataset.newOpen,b.dataset.newItem,b.hasAttribute('data-ar-wed-letter'));
 else if(b.dataset.variant||b.dataset.start){openW3Task(b.dataset.variant||b.dataset.start);if(b.dataset.arWedTask){const player=doc.getElementById('plRoot');if(player)player.dataset.arWedTask=b.dataset.arWedTask;}}

 else if(b.hasAttribute('data-archive'))openPastHomework();
 else if(b.dataset.date)openHwBoard(b.dataset.date);

});
window.paintArinaDesk=paint;
window.showArinaDesk=()=>{
 body.classList.add('evHomeOn','deskOn');
 doc.querySelectorAll('.evItem,#evTabs button').forEach(b=>b.classList.toggle('on',b.dataset.k==='hw'));
 doc.querySelectorAll('.evGroup.open').forEach(x=>x.classList.remove('open'));
 doc.querySelectorAll('[data-k="topics"]').forEach(b=>b.setAttribute('aria-expanded','false'));
 side.classList.remove('open');side.scrollTop=0;desk.replaceChildren();paint();scrollTo(0,0);
};
/* One week at a time, with a direct button for each available lesson. */
window.showArinaLessons=function(w=ACTIVE_WEEK){
 if(!Number.isInteger(w)||w<0||w>ACTIVE_WEEK)w=ACTIVE_WEEK;
 side.classList.remove('open');
 const groups=weeks.slice(0,ACTIVE_WEEK+1).map((_,j)=>'<button type="button" aria-pressed="'+(j===w)+'" data-week="'+j+'">Неделя '+(j+1)+'</button>').join('');
 const rows=weeks[w].l.map((lesson,i)=>{
  if(!ARINA_LESSONS[w+'-'+i]||(w===ACTIVE_WEEK&&!ARINA_OPEN_LESSONS.includes(i)))return '';
  const [n,total]=lessonProgress(w,i);
  return '<button type="button" data-lesson="'+i+'"><span>Урок '+(i+1)+'</span><b>'+w3Esc(lesson[0])+'</b><small>'+(total?(n===total?'✓ Выполнено':'Выполнено '+n+' из '+total):'Материалы')+'</small>'+icon('chev')+'</button>';
 }).join('');
 openFullScreen('','<section class="arPastView arCourse"><h1>Уроки</h1><nav aria-label="Недели">'+groups+'</nav><div>'+rows+'</div></section>');
 const panel=doc.querySelector('#fullScreenPanel'),back=panel.querySelector('.fullScreenBack');
 panel.scrollTop=0;back.textContent='← К заданиям';back.onclick=()=>evGo('hw');
 panel.querySelectorAll('[data-week]').forEach(b=>b.onclick=()=>{showArinaLessons(+b.dataset.week);panel.querySelector('[aria-pressed=true]').focus()});
 panel.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.lesson;
  closeFullScreen();openLesson(w,i);
  const a=doc.querySelector('#lessonPage .lessonBack');
  if(a){a.textContent='← К урокам';a.onclick=()=>{arinaCurLesson=null;closeLesson();showArinaLessons(w)}}
 });
};

window.addEventListener('load',()=>window.arina19Sync());
window.addEventListener('focus',()=>{if(body.classList.contains('deskOn'))window.arina19Sync()});
window.addEventListener('online',()=>window.arina19Sync());
const q=new URLSearchParams(location.search);
if(q.get('section')==='topics'){
 showArinaDesk();evGo('topics');
}else if(q.get('section')==='homework'||q.get('assignment')==='1214'||(!q.has('section')&&!q.has('hw')&&!q.has('task')))showArinaDesk();else paint();
if(q.get('assignment')==='1230'){showArinaDesk();}
})();
