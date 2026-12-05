(function(){'use strict';
const id='hw-statgrad-20261205';
W3_TASKS[id]={label:'Homework · 5 Dec',title:'СтатГрад · АЯ2610101',sub:'Listening 3–9 · Reading 10–18 · Grammar 19–24 · Word Formation 25–29 · Vocabulary 30–36 · Writing 37',type:'mc',items:[],intro:'Восемь блоков. Результаты отправляются учителю из тренажёра.'};
if(!ARINA_ASSIGNED_DEFAULT.includes(id))ARINA_ASSIGNED_DEFAULT.push(id);
(window.ARINA_HW_BATCHES=window.ARINA_HW_BATCHES||[]).push([id]);
try{const marker='arinaHwAdd-statgrad-20261205';if(!localStorage.getItem(marker)){const list=JSON.parse(localStorage.getItem('arinaAssigned')||'null');if(Array.isArray(list))localStorage.setItem('arinaAssigned',JSON.stringify([...new Set([...list,id])]));localStorage.setItem(marker,'1')}}catch(e){}
const previous=openW3Task;
openW3Task=function(task){if(task===id){location.href='statgrad-20261205.html';return}return previous.apply(this,arguments)};
window.openW3Task=openW3Task;
})();