/* Arina, 14 December. No keys or scoring on the student's page. */
(function(){
'use strict';
const data=window.arina1214Data,ids=Object.keys(data),sending=new Set();
const batch=ARINA_HW_LIST.find(b=>b.tasks.some(t=>t[0]===ids[0]));
if(!batch)return;
const name=id=>id.startsWith('hw1214-g')?'Грамматика':'Лексика';
const number=id=>Number(id.slice(8));
const title=id=>name(id)+' · Вариант '+number(id);
batch.tasks.forEach(([id,label])=>{
 W3_TASKS[id]={label:'Homework · 14 декабря',title:label,sub:data[id].title,type:'write',items:[]};
});
const oldAssigned=arinaAssigned;
arinaAssigned=()=>[...new Set([...oldAssigned(),...ids])];
ARINA_HW_BATCHES.push(ids);
const done=id=>!!w3Get(id).done;
function nav(id,active){
 const st=w3Get(id),n=number(id),status=st.done?'сдано':Object.keys(st.draft||{}).length?'начато':'не сдано';
 return '<button type="button" class="ahNum '+(st.done?'ahDone':status==='начато'?'ahStarted':'')+'" '+(active?'aria-current="page"':'')+' aria-label="'+title(id)+' · '+status+'" title="'+w3Esc(data[id].title)+'" data-variant="'+id+'" onclick="openW3Task(\''+id+'\')">'+n+(st.done?' ✓':'')+'</button>';
}
window.arina1214Menu=tasks=>{
 if(!tasks.length||!data[tasks[0].id])return '';
 return '<div class="ahMenu">'+[ids.slice(0,10),ids.slice(10)].map(a=>
 '<section><h2>'+name(a[0])+' <small>Сдано '+a.filter(done).length+' из 10</small></h2><div class="ahStrip">'+a.map(id=>nav(id,false)).join('')+'</div></section>').join('')+
 '<p>Выбери вариант. Ответы отправляй учителю после каждого текста. Галочкой отмечены сданные варианты.</p></div>';
};
const originalOpen=window.openW3Task;
window.openW3Task=function(id){
 if(!Object.hasOwn(data,id))return originalOpen.apply(this,arguments);
 open(id);
};
function open(id){
 const x=data[id],gr=!!x.rows,start=gr?19:30,group=ids.filter(k=>name(k)===name(id)),st=w3Get(id);
 const answers={...(st.done?.answers||st.draft||{})};
 if(typeof w3StopSpeak==='function')w3StopSpeak();
 PL=null;
 openFullScreen('','<section id="ahWork"><header><button type="button" id="ahBack">← Homework</button><strong>'+name(id)+'</strong><div class="ahStrip">'+group.map(k=>nav(k,id===k)).join('')+'</div><button type="button" id="ahToggle">'+(gr?'Лексика':'Грамматика')+' →</button></header>'+
 '<div class="ahSub"><b>Вариант '+number(id)+'</b><span>'+(gr?'Измени форму слова в рамке.':'Выбери слово для каждого пропуска.')+'</span></div>'+
 '<div id="ahSheet"></div><footer><div aria-live="polite" id="ahStatus"></div><button id="ahSend" type="button"></button></footer></section>');
 const root=document.getElementById('ahWork'),find=s=>root.querySelector(s),btn=find('#ahSend'),status=find('#ahStatus');
 const fields=[],locked=!!st.done;
 find('#ahBack').onclick=()=>{evGo('hw');const b=Array.from(document.querySelectorAll('#navRoot .navPane')).find(p=>p.querySelector('.ahMenu'));if(b)navShowWeek(+b.dataset.w)};
 find('#ahToggle').onclick=()=>openW3Task((gr?'hw1214-v':'hw1214-g')+number(id));
 const current=()=>document.getElementById('ahWork')===root&&root.closest('#fullScreenPanel').style.display!=='none';
 function info(){
  const n=fields.filter(f=>f.value.trim()).length;
  status.textContent='Заполнено '+n+' из 7';
  btn.textContent='Отправить учителю';
 }
 function field(i){
  const q=start+i,f=document.createElement(gr?'input':'select');
  f.setAttribute('aria-label','Задание '+q);f.autocomplete='off';
  if(gr){f.spellcheck=false;f.maxLength=60;f.setAttribute('autocapitalize','none')}
  else{f.add(new Option(q+' …',''));x.choices[i].forEach((a,k)=>f.add(new Option(q+' · '+a,a)))}
  f.value=answers[q]||'';f.disabled=locked;fields[i]=f;
  f.addEventListener('input',()=>{
   if(locked||sending.has(id)||done(id))return;
   if(f.value.trim())answers[q]=f.value;else delete answers[q];
   w3Set(id,{draft:answers});info();
  });
  return f;
 }
 const model=gr?{rows:x.rows.map(([num,base,text],i)=>{
  const [before,after]=text.split('___');
  return {number:num,base,before,after,heading:i===0||i===3?x.title.split(' / ')[i===0?0:1]:null,control:field(i)};
 }),paragraphSize:20}:{title:x.title,paragraphs:x.text.split('\n').map(line=>line.split(/\{(\d+)\}/).map((part,k)=>k%2?field(+part):part))};
 const sheet=find('#ahSheet');
 sheet.append(EgeWritten.render(gr?'19–24':'30–36',model));
 if(locked){
  status.textContent='✓ Вариант '+number(id)+' отправлен учителю';
  const next=group.find(k=>!done(k))||ids.find(k=>!done(k));
  btn.textContent=next?title(next)+' →':'К домашке';
  btn.onclick=()=>next?openW3Task(next):find('#ahBack').click();
  if(!Object.keys(answers).length)sheet.innerHTML='<div class="ahReceipt">Работа сдана с другого устройства или в другом браузере. Ответы уже у учителя.</div>';
  return;
 }
 function busy(on){
  fields.forEach(f=>f.disabled=on);root.querySelectorAll('button').forEach(b=>b.disabled=on);
  if(on){status.textContent='Отправка…';btn.textContent='Подожди…'}
 }
 info();
 btn.onclick=async()=>{
  if(sending.has(id))return;
  if(done(id)){open(id);return}
  const missing=fields.find(f=>!f.value.trim());
  if(missing){status.textContent='Заполни задание № '+(start+fields.indexOf(missing));missing.focus();return}
  const passage=gr?x.rows.map(([n,s,t])=>t.replace('___','['+n+'] ('+s+')')).join(' '):x.text.replace(/\{(\d+)\}/g,(_,n)=>'['+(30+Number(n))+']');
  const details=fields.map((f,i)=>({question:gr?x.rows[i][2]+' ('+x.rows[i][1]+')':'№ '+(start+i)+' · '+x.choices[i].join(' / '),chosen:f.value.trim(),correct:'проверяет учитель',is_correct:null}));
  const values=Object.fromEntries(details.map((d,i)=>[start+i,d.chosen]));
  const payload={test_id:id,test_title:title(id)+' · '+x.title,answers:{...values,passage,manual:true},details,score:0,max_score:fields.length};
  sending.add(id);busy(true);
  try{
   const saved=await saveArinaHomework(payload);
   if(saved==null||saved===false||saved.error||saved.success===false||saved.ok===false)throw Error('unconfirmed');
  }catch(e){
   sending.delete(id);busy(false);status.textContent='Отправка не подтверждена. Ответы остались в форме.';btn.textContent='Повторить отправку';return;
  }
  sending.delete(id);
  w3Set(id,{done:{answers:values,total:0,date:new Date().toLocaleDateString('ru-RU'),pending:false}});
  if(current()){
   if(done(id))open(id);
   else{status.textContent='✓ Отправлено учителю. Браузер не сохранил статус.';find('#ahBack').disabled=false}
  }
  w3Refresh();
 };
}
w3Refresh();
if(document.body.classList.contains('evHomeOn'))evHome();
if(new URLSearchParams(location.search).get('assignment')==='1214'){
 evGo('hw');
 const panel=document.querySelector('#navRoot .navPane:has(.ahMenu)');
 if(panel)navShowWeek(+panel.dataset.w);
}
})();
