/* ЕДИНЫЙ СПИСОК ДОМАШЕК АРИНЫ — его читают оба сайта:
   · сайт Арины (экран «Домашка» по датам уроков),
   · учительский сайт (карточка «Домашка Арины»: что задано, что сдано, что ждём).

   КАК ДОБАВИТЬ НОВУЮ ДОМАШКУ: дописать ОДНУ запись в начало ARINA_HW_LIST:
     given  — день, когда домашка выдана (ГГГГ-ММ-ДД);
     tasks  — [id задания (тот же test_id, что уходит в базу), название, тип].
              тип: 'auto' — проверяется само, 'write' — письмо/эссе, 'speak' — устное с записью голоса,
              'open'  — тренировка, открыта всегда (в «осталось» не считается).
   Даты урока и срока считаются сами: уроки Арины — понедельник, среда, суббота.
   «Урок» = последний день занятий не позже given, «сдать к» = следующий день занятий. */
(function(){
'use strict';
/* 0 = вс, 1 = пн … 6 = сб */
var DAYS=[1,3,6];
function d0(x){var d=x instanceof Date?new Date(x.getTime()):(function(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2])})(x);d.setHours(0,0,0,0);return d}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function isLesson(x){return DAYS.indexOf(d0(x).getDay())>-1}
function lessonOnOrBefore(x){var d=d0(x);while(!isLesson(d))d.setDate(d.getDate()-1);return d}
function nextLessonAfter(x){var d=d0(x);do{d.setDate(d.getDate()+1)}while(!isLesson(d));return d}
/* урок, к которому сейчас готовимся: сегодня, если сегодня день занятий, иначе ближайший следующий */
function currentLesson(now){var d=d0(now||new Date());return isLesson(d)?d:nextLessonAfter(d)}
function ru(x,opt){return d0(x).toLocaleDateString('ru-RU',opt||{day:'numeric',month:'long'})}
function ruDay(x){return ru(x,{weekday:'long',day:'numeric',month:'long'})}
function ruShort(x){return ru(x,{day:'numeric',month:'long'})+' · '+ru(x,{weekday:'short'})}
window.ArinaCal={DAYS:DAYS,d0:d0,iso:iso,isLesson:isLesson,lessonOnOrBefore:lessonOnOrBefore,nextLessonAfter:nextLessonAfter,currentLesson:currentLesson,ru:ru,ruDay:ruDay,ruShort:ruShort};

/* 11 декабря · Education: готовый банк заданий ФИПИ и тренажёр писем, № 58. */
if(typeof W3_TASKS!=='undefined'){
 Object.assign(W3_TASKS,{
  "hw1211-edu-boston-wf": {
    "label": "Homework · Education · 12 декабря",
    "part": "C",
    "title": "Education · Словообразование · Boston Public Library",
    "sub": "Открытый банк ФИПИ · 6 пропусков",
    "type": "gap",
    "tight": true,
    "big": true,
    "intro": "Определи часть речи и измени слово в скобках. Отправь результат после проверки.",
    "sets": [
      {
        "title": "Boston Public Library",
        "start": 1,
        "lines": [
          [
            "Dating from 1852, Boston Public Library contributes much to Boston’s reputation as the “Athens of America”. The old building is notable for its magnificent facade and interior art. ___ can pick up a free brochure.",
            "VISIT",
            [
              "visitors"
            ],
            ""
          ],
          [
            "The brochure will be ___ to visitors.",
            "HELP",
            [
              "helpful"
            ],
            ""
          ],
          [
            "___, free guided tours depart from the entrance hall at various times.",
            "ALTERNATIVE",
            [
              "alternatively"
            ],
            ""
          ],
          [
            "This ___ building, inspired by Italian Renaissance, can boast of enormous bronze doorways, iron gates and lanterns.",
            "ORIGIN",
            [
              "original"
            ],
            ""
          ],
          [
            "From there a marble staircase leads the guests inside. Besides this ___ artistry, the library holds untold treasures in its special collections, including John Adams’ personal library.",
            "AMAZE",
            [
              "amazing"
            ],
            ""
          ],
          [
            "If you visit this place once, it will be ___ for you to forget it.",
            "POSSIBLE",
            [
              "impossible"
            ],
            ""
          ]
        ]
      }
    ]
  },
  "hw1211-edu-sam37": {
    "label": "Homework · Education · 12 декабря",
    "part": "C",
    "title": "Education · Письмо 37 · Work or study",
    "sub": "Тренажёр писем ФИПИ, № 58 · 100–140 слов",
    "type": "write",
    "letter": true,
    "intro": "Напиши письмо, проверь его по чек-листу и отправь учителю.",
    "check": [
      [
        "Dear Sam,",
        1
      ],
      [
        "Поблагодарила за письмо",
        1
      ],
      [
        "Ответила на все три вопроса Сэма",
        1
      ],
      [
        "Задала три вопроса о свадьбе его сестры",
        1
      ],
      [
        "Есть завершающая фраза, пожелание и имя",
        0
      ],
      [
        "100–140 слов",
        0
      ]
    ],
    "items": [
      [
        "<span class=\"plEy\">Письмо 37 · Work or study</span><span class=\"plLet\">You have received an email message from your English-speaking pen-friend Sam:<br>From: Sam@mail.uk<br>To: Russian_friend@ege.ru<br>Subject: Work or study<br>…I really don’t know whether to enter a college or to start working after finishing<br>school. What are your plans? Do many Russian school-leavers continue their<br>education in universities, why? Where can a teenager work in Russia after finishing<br>school?<br>My elder sister is getting married next week, it will be a big wedding…</span><span class=\"plFrom\">Write an email to Sam.<br>In your message:<br>- answer his questions;<br>- ask 3 questions about his sister’s wedding.<br>Write 100–140 words.<br>Remember the rules of email writing.</span>",
        "",
        "Dear Sam,",
        14
      ]
    ]
  }
});
 const ids=["hw1211-edu-boston-wf","hw1211-edu-sam37"];
 if(typeof ARINA_ASSIGNED_DEFAULT!=='undefined')ids.forEach(id=>{if(!ARINA_ASSIGNED_DEFAULT.includes(id))ARINA_ASSIGNED_DEFAULT.push(id)});
 try{const key='arinaHwAdd-20261211-edu';if(!localStorage.getItem(key)){const assigned=JSON.parse(localStorage.getItem('arinaAssigned')||'null');if(Array.isArray(assigned)){ids.forEach(id=>{if(!assigned.includes(id))assigned.push(id)});localStorage.setItem('arinaAssigned',JSON.stringify(assigned))}localStorage.setItem(key,'1')}}catch(e){}
}

window.ARINA_HW_LIST=[
 /* 21 декабря: задания на среду отображаются отдельным блоком homework-desk.js. Здесь регистрация для общей сводки учителя. */
 {"given":"2026-12-21","managedBy":"homework-desk","tasks":[["hw1223-listening23","Listening · задания 2 и 3–9","auto"],["w4l2-r11","Reading · задание 11 · два текста","auto"],["hw1220-e2","Writing · письмо 37 №2","write"],["hw1220-e5","Writing · письмо 37 №5","write"],["w4l2-iv-schools","Speaking · Schools of the future","speak"]]},
 {"given":"2026-12-14","tasks":[["hw1214-g1","Грамматика · Вариант 1","write"],["hw1214-g2","Грамматика · Вариант 2","write"],["hw1214-g3","Грамматика · Вариант 3","write"],["hw1214-g4","Грамматика · Вариант 4","write"],["hw1214-g5","Грамматика · Вариант 5","write"],["hw1214-g6","Грамматика · Вариант 6","write"],["hw1214-g7","Грамматика · Вариант 7","write"],["hw1214-g8","Грамматика · Вариант 8","write"],["hw1214-g9","Грамматика · Вариант 9","write"],["hw1214-g10","Грамматика · Вариант 10","write"],["hw1214-v1","Лексика · Вариант 1","write"],["hw1214-v2","Лексика · Вариант 2","write"],["hw1214-v3","Лексика · Вариант 3","write"],["hw1214-v4","Лексика · Вариант 4","write"],["hw1214-v5","Лексика · Вариант 5","write"],["hw1214-v6","Лексика · Вариант 6","write"],["hw1214-v7","Лексика · Вариант 7","write"],["hw1214-v8","Лексика · Вариант 8","write"],["hw1214-v9","Лексика · Вариант 9","write"],["hw1214-v10","Лексика · Вариант 10","write"]]},
 {"given":"2026-12-11","tasks":[["hw1211-edu-boston-wf","Education · Словообразование · Boston Public Library","auto"],["hw1211-edu-sam37","Education · Письмо 37 · Work or study","write"]]},
 {"given": "2026-12-07", "tasks": [["hw1209-revision-1", "Revision · Mixed Tenses", "auto"], ["hw1209-revision-2", "Revision · Comparatives, plurals, Passive", "auto"], ["hw1209-revision-3", "Revision · Word Formation", "auto"], ["hw1209-revision-4", "Revision · Vocabulary", "auto"]]},
 {given:'2026-12-05',tasks:[['hw-statgrad-20261205','СтатГрад · АЯ2610101 · Listening, Reading, Grammar, Vocabulary, Writing 37','auto']]},
 {given:'2026-12-03',tasks:[['hw1203-reading11','ЕГЭ · Чтение 11 · A map made by students','auto'],['hw1203-reading12','ЕГЭ · Чтение 12–18 · The school radio archive','auto'],['hw-education-cards','Education · Карточки','open'],['hw-education-phrasals','Education · Фразовые глаголы','auto']]},
 {given:'2026-11-25',tasks:[['hw1125-essay','Эссе 38.1 · Volunteering','write'],['hw1126-errors-reading','Тест по ошибкам · лексика и чтение','auto']]},
 {given:'2026-11-23',tasks:[
  ['hw1123-reading11','Чтение 11 · 2 текста из сборника','auto'],
  ['hw1123-reading12','Чтение 12–18 · завершение диагностики','auto']]},
 {given:'2026-11-22',tasks:[['hw1122-error-check','Error Check · 12 вопросов · 15 минут','auto']]},
 {given:'2026-11-18',tasks:[
  ['hw1118-pc','Past Simple или Past Continuous? · 14','auto'],
  ['hw1118-pp','Past Perfect · Past Perfect Continuous · 14','auto'],
  ['hw1118-mist','Mistakes · 16 Nov · 12','auto'],
  ['hw1118-g19','ЕГЭ 19–24 · прошедшие времена · 2 текста','auto'],
  ['hw1118-w25','ЕГЭ 25–29 · словообразование · 2 текста','auto'],
  ['hw1118-voc','Vocabulary 30–36 · Penny · Thanksgiving','auto']]},
 {given:'2026-11-16',tasks:[
  ['hw1116-wf','Word families · кто? что? какой? как?','auto'],
  ['hw1116-r10','Reading · задание 10 · Great apes','auto'],
  ['hw1116-spell','Spelling cards · 25–29','open'],
  ['hw1116-future','Mistakes · Future · 14','auto'],
  ['hw1116-cards','Cards · Future & Passive','open'],
  ['hw1116b-eh','Error Hunter · found / founded · its / it’s · 14','auto'],
  ['hw1116b-wfq','Word formation · Who or what? · 14','auto'],
  ['hw1116b-g19','ЕГЭ 19–24 · ФИПИ · 2 текста','auto'],
  ['hw1116b-w25','ЕГЭ 25–29 · ФИПИ · 2 текста','auto']]},
 {given:'2026-11-14',tasks:[
  ['hw1114-essay','Эссе 38 · Environment · диаграмма','write'],
  ['hw1114-passive','Passive · мои ошибки · 19','auto'],
  ['hw1114-past','Past · мои ошибки · 20','auto']]},
 {given:'2026-11-12',tasks:[
  ['hw1112-letter-sammy','Письмо 37 · Sammy','write'],
  ['hw1112-letter-dan','Письмо 37 · Dan','write'],
  ['hw1112-letter-susan','Письмо 37 · Susan','write'],
  ['hw1112-g19','ЕГЭ 19–24 · ФИПИ · 4 текста','auto'],
  ['hw1112-wf','ЕГЭ 25–29 · словообразование · 4 текста','auto']]},
 {given:'2026-11-09',tasks:[
  ['w4l5-hw-fam-t2','Family · Task 2 · Questions about an advert','speak'],
  ['w4l5-hw-fam-iv1','Family · Task 3 · Interview 1 · Family life','speak'],
  ['w4l5-hw-fam-iv2','Family · Task 3 · Interview 2 · Friendship','speak'],
  ['w4l5-hw-science','ЕГЭ 19–24 · A school science club','auto'],
  ['w4l5-hw-wf','ЕГЭ 25–29 · словообразование · 3 текста','auto'],
  ['w4l5-hw-r11','Чтение · задание 11 · Veliky Novgorod','auto'],
  ['w4l5-hw-voc','Vocabulary 30–36 · 2 текста','auto']]},
 {given:'2026-11-08',tasks:[
  ['w5l1-hw-letter','Письмо 37 · чек-лист · Ann','write'],
  ['w5l1-hw-passive','Passive · 20','auto'],
  ['w5l1-hw-future','Future · 20','auto'],
  ['w5l1-hw-read','Чтение вслух · 10 текстов','open']]},
 {given:'2026-11-02',tasks:[
  ['hw1102-read','Чтение вслух · 5 текстов','speak'],
  ['hw1102-iv1','Interview 1 · Everyday reading','speak'],
  ['hw1102-iv2','Interview 2 · School and learning','speak'],
  ['hw1102-iv3','Interview 3 · Technology and free time','speak'],
  ['hw1102-grammar','Грамматика · 30 · Present / Past','auto']]}
];

/* готовый расчёт: каждая домашка с датой урока и сроком, новые сверху */
window.arinaHwBatches=function(){
 return (window.ARINA_HW_LIST||[]).filter(function(b){return b.managedBy!=='homework-desk'}).map(function(b){var les=lessonOnOrBefore(b.given),due=nextLessonAfter(les);
  return {given:b.given,lesson:iso(les),due:iso(due),tasks:b.tasks.map(function(t){return {id:t[0],title:t[1],kind:t[2]||'auto'}})}})
  .sort(function(a,b){return a.given<b.given?1:-1});
};
})();

/* Confirmed receipts only. Keep scores, recordings and answers out of the shared list. */
window.arinaConfirmedIds=new Set([
 "hw1211-edu-boston-wf",
 "hw1211-edu-sam37",
 "hw1209-revision-1",
 "hw1209-revision-4",
 "hw1209-revision-2",
 "hw1209-revision-3",
 "hw1203-reading11",
 "hw1203-reading12",
 "hw-education-phrasals",
 "hw1102-iv1",
 "hw1102-iv2",
 "hw1102-iv3",
 "hw1102-grammar",
 "hw1126-errors-reading",
 "hw1123-reading11",
 "hw1125-essay",
 "hw1123-reading12",
 "hw1118-pp",
 "hw1122-error-check",
 "hw1118-voc",
 "hw1118-mist",
 "hw1118-g19",
 "hw1118-pc",
 "hw1118-w25",
 "hw1116b-w25",
 "hw1116b-g19",
 "hw1116-r10",
 "hw1114-past",
 "hw1116b-eh",
 "hw1116-future",
 "hw1116b-wfq",
 "hw1116-wf",
 "hw1114-essay",
 "hw1112-letter-susan",
 "hw1112-g19",
 "w4l5-hw-r11",
 "hw1114-passive",
 "hw1112-letter-dan",
 "hw1112-wf",
 "hw1112-letter-sammy",
 "w5l1-hw-letter",
 "w4l5-hw-fam-iv2",
 "w4l5-hw-fam-iv1",
 "w4l5-hw-fam-t2",
 "w4l5-hw-voc",
 "w4l5-hw-wf",
 "w4l5-hw-science",
 "w5l1-hw-future",
 "w5l1-hw-passive",
 "w4l1-hw-iv-inventions",
 "w4l1-hw-r11",
 "w4l1-iv-friends",
 "w3l3-interview2",
 "w4l1-hw-form",
 "w4l1-hw-tf",
 "w4l1-hw-smolensk",
 "w4l2-warmup",
 "w4l1-tea",
 "w4l2-wf",
 "w4l1-hw-fix",
 "w4l1-hw-letters",
 "w4l1-hw-wf2",
 "hw-statgrad-20261205",
 "russia-reading10-1",
 "fam-g3",
 "fam-g6",
 "fam-w7",
 "fam-r1",
 "fam-r2",
 "fam-r3",
 "ege37-20261031-letter-1",
 "ege37-20261031-letter-2",
 "ege37-20261031-letter-3"
]);
