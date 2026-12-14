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
function paint(){
 const batches=arinaDeskBatches(),b=batches.find(x=>x.tasks.some(t=>data[t.id]));
 if(!b)return;
 const ids=b.tasks.map(t=>t.id).filter(id=>data[id]);
 const prior=batches.filter(x=>x.given<b.given),latest=batches.filter(x=>x.given>b.given);
 const old=prior.reduce((sum,x)=>sum+x.left.length,0);
 const count=ids.filter(complete).length;
 const options=prior.map(x=>'<option value="'+x.given+'">'+month(x.due)+' · '+(x.left.length?'осталось '+x.left.length:'сдано')+'</option>').join('');
 const selection=desk.querySelector('#arDates')?.value;
 const expanded=desk.querySelector('details')?.open;
 const help=desk.querySelector('.arGuide')?.open;
 const badge=doc.getElementById('evLeft');
 if(badge)badge.title='Осталось с учётом прошлых заданий';
 desk.innerHTML='<header class="arIntro"><div class="arKicker">'+icon('date')+'К уроку '+month(b.due)+' · '+ArinaCal.ru(b.due,{weekday:'long'})+'</div>'+
 '<h1>Домашняя работа</h1><div class="arProgress"><progress value="'+count+'" max="'+ids.length+'"></progress><span>Сдано <b>'+count+' из '+ids.length+'</b></span></div></header>'+
 latest.map(x=>'<button class="arFresh" data-date="'+x.given+'">К уроку '+month(x.due)+' · осталось '+x.left.length+icon('right')+'</button>').join('')+
 '<div class="arSets">'+card(ids.filter(id=>data[id].rows),true)+card(ids.filter(id=>data[id].choices),false)+'</div>'+
 '<div class="arHelp"><span>'+icon('mail')+'Отправляй каждый вариант учителю отдельно.</span><span class="arLegend"><i></i>Черновик '+icon('check')+'Сдано</span></div>'+
 '<div class="arBottom"><details '+(expanded?'open':'')+'><summary>'+icon('archive')+'Прошлые задания'+(old?'<em>Осталось '+old+'</em>':'')+icon('chev')+'</summary>'+
 '<div class="arPast"><label for="arDates">К уроку</label><select id="arDates">'+options+'</select><button data-archive>Открыть</button><a href="./ege37-homework-2026-10-31/">31 октября</a><button data-older>Все задания</button></div></details>'+
 '<details class="arGuide" '+(help?'open':'')+'><summary>'+icon('mail')+'Как сдать работу'+icon('chev')+'</summary><ol><li>Открой любой вариант и заполни все семь пропусков.</li><li>Нажми «Отправить учителю». Дождись галочки у номера варианта.</li><li>После отправки изменить ответы нельзя. Работу проверит учитель.</li></ol></details></div>';
 const selector=desk.querySelector('#arDates');
 selector.value=selection||prior.find(x=>x.left.length)?.given||prior[0]?.given||'';
}
desk.addEventListener('toggle',e=>{
 if(e.target.open&&e.target.matches('details')){
  desk.querySelectorAll('details[open]').forEach(x=>{if(x!==e.target)x.open=false});
  e.target.scrollIntoView({block:'nearest'});
 }
},true);
desk.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.variant||b.dataset.start)openW3Task(b.dataset.variant||b.dataset.start);

 else if(b.hasAttribute('data-archive'))openHwBoard(desk.querySelector('#arDates').value);
 else if(b.dataset.date)openHwBoard(b.dataset.date);
 else if(b.hasAttribute('data-older'))openHwOlder();
});
window.paintArinaDesk=paint;
window.showArinaDesk=()=>{
 body.classList.add('evHomeOn','deskOn');
 doc.querySelectorAll('.evItem,#evTabs button').forEach(b=>b.classList.toggle('on',b.dataset.k==='hw'));
 doc.querySelectorAll('.evGroup.open').forEach(x=>x.classList.remove('open'));
 doc.querySelectorAll('[data-k="topics"]').forEach(b=>b.setAttribute('aria-expanded','false'));
 side.classList.remove('open');side.scrollTop=0;desk.replaceChildren();paint();scrollTo(0,0);
};
const q=new URLSearchParams(location.search);
if(!q.has('section')&&!q.has('hw')&&!q.has('task')||q.get('assignment')==='1214')showArinaDesk();
})();
