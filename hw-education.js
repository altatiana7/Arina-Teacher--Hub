(function () {
'use strict';

const cardsId = 'hw-education-cards';
const quizId = 'hw-education-phrasals';
const label = 'Homework · Education';

W3_TASKS[cardsId] = {
  label, part: 'C', title: 'Education · Карточки', sub: '20 карточек с переводом и озвучкой', type: 'cards', items: [],
  cards: [
    ['attend classes', 'посещать занятия', 'Students must attend classes regularly to stay on the course.'],
    ['take an exam', 'сдавать экзамен', 'We take our final exam in June.'],
    ['pass an exam', 'успешно сдать экзамен', 'Mia passed her exam on her first attempt.'],
    ['retake an exam', 'пересдавать экзамен', 'You can retake the exam in September.'],
    ['get a high mark', 'получить высокую оценку', 'He got a high mark for his science project.'],
    ['meet a deadline', 'уложиться в срок', 'Our group worked after school to meet the deadline.'],
    ['receive feedback', 'получить обратную связь', 'You will receive feedback on your first draft.'],
    ['earn a qualification', 'получить квалификацию', 'She earned a teaching qualification last year.'],
    ['apply for a scholarship', 'подать заявку на стипендию', 'He applied for a scholarship to cover his tuition fees.'],
    ['develop study skills', 'развивать учебные навыки', 'The course helps pupils develop effective study skills.'],
    ['catch up on', 'наверстать пропущенное', 'I need to catch up on the lessons I missed last week.'],
    ['fall behind', 'отстать в учёбе', 'It is easy to fall behind if you miss several classes.'],
    ['hand in', 'сдать работу на проверку', 'Hand in your essay at the end of the lesson.'],
    ['drop out of', 'бросить учёбу, не завершив курс', 'He dropped out of the course halfway through the term.'],
    ['look up', 'найти информацию в справочнике или словаре', 'I looked up the word in an online dictionary.'],
    ['go over', 'повторить, просмотреть ещё раз', 'Let’s go over the key points before the test.'],
    ['work out', 'разобраться, найти решение', 'We worked out how to solve the problem together.'],
    ['sign up for', 'записаться на занятие или курс', 'I signed up for an evening photography class.'],
    ['put off', 'отложить на потом', 'Don’t put off revising until the night before the exam.'],
    ['carry out', 'провести, выполнить', 'The pupils carried out a simple experiment in the lab.']
  ]
};

W3_TASKS[quizId] = {
  label, part: 'C', title: 'Education · Фразовые глаголы', sub: '10 предложений · выбор ответа', type: 'mc',
  intro: 'Сначала повтори <button type="button" class="plBtn" onclick="openW3Task(\'' + cardsId + '\')">карточки Education</button>. Затем выбери подходящий глагол в каждом предложении.',
  items: [
    ['The experiment is ready to begin. Which group will ___ the first set of tests?', ['put off', 'look up', 'carry out', 'hand in'], 2, 'Carry out a test / an experiment — провести проверку или эксперимент.'],
    ['The workshop has only six places, so you need to ___ it using the registration form.', ['sign up for', 'catch up on', 'drop out of', 'go over'], 0, 'Sign up for a workshop — записаться на мастер-класс.'],
    ['The deadline has moved from Monday to Friday, so we can ___ writing the conclusion until Thursday.', ['hand in', 'work out', 'carry out', 'put off'], 3, 'Put off + -ing — отложить действие.'],
    ['Our tutor asked us to ___ our reports so she could mark them over the weekend.', ['look up', 'hand in', 'put off', 'work out'], 1, 'Hand in a report — сдать отчёт на проверку.'],
    ['Leo missed three classes this month and needs the slides to ___ the material he missed.', ['drop out of', 'sign up for', 'catch up on', 'hand in'], 2, 'Catch up on missed work — наверстать пропущенный материал.'],
    ['The teacher asked us to ___ each unfamiliar word in the glossary at the back of the textbook.', ['look up', 'hand in', 'carry out', 'put off'], 0, 'Look up a word in a glossary — найти слово в глоссарии.'],
    ['Take a ruler and see if you can ___ the height of the model from the measurements on the plan.', ['hand in', 'fall behind', 'go over', 'work out'], 3, 'Work out — здесь «вычислить», используя данные.'],
    ['There are no new facts today. We’re just going to ___ the safety rules one more time.', ['sign up for', 'go over', 'put off', 'carry out'], 1, 'Go over the rules — повторить или ещё раз разобрать правила.'],
    ['If I keep missing maths lessons, I’ll ___ and the rest of the class will start the next unit before me.', ['fall behind', 'sign up for', 'look up', 'hand in'], 0, 'Fall behind — отстать от темпа группы.'],
    ['Mina planned to finish the evening course, but she had to ___ it when she moved to another city.', ['look up', 'carry out', 'drop out of', 'go over'], 2, 'Drop out of a course — уйти с курса до его окончания.']
  ]
};

ARINA_ASSIGNED_DEFAULT.push(quizId);
(window.ARINA_HW_BATCHES = window.ARINA_HW_BATCHES || []).push([quizId]);
try {
  const marker = 'arinaHwAdd-education';
  if (!localStorage.getItem(marker)) {
    const assigned = JSON.parse(localStorage.getItem('arinaAssigned') || 'null');
    if (Array.isArray(assigned) && !assigned.includes(quizId)) {
      localStorage.setItem('arinaAssigned', JSON.stringify([...assigned, quizId]));
    }
    localStorage.setItem(marker, '1');
  }
} catch (error) {
  // The Homework board remains available when local storage is disabled.
}

window.addEventListener('load', () => {
  const id = new URLSearchParams(location.search).get('hw');
  if (id === cardsId || id === quizId) {
    openNavigator();
    openW3Task(id);
  }
});
})();
