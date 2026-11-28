const profile = {
  name: 'Abraham Josue Calderón Hidalgo',
  age: 18,
  university: 'UNEFA',
  experience: '2 años aprendiendo programación',
  about: 'Soy nuevo creando páginas web y poco a poco voy mejorando, aprendiendo programación y sacando nuevos proyectos. Estudio en la UNEFA y tengo 18 años. Llevo 2 años aprendiendo programación; sigo creciendo con cada proyecto.'
};

const answers = [
  { keys: ['quién', 'quien', 'nombre', 'abraham'], reply: `Me llamo ${profile.name}, tengo ${profile.age} años y estoy empezando a crear páginas web. ¡Mucho gusto!` },
  { keys: ['estud', 'unefa', 'universidad'], reply: `Estoy estudiando en la ${profile.university} y aprendiendo programación poco a poco.` },
  { keys: ['experiencia', 'años', 'tiempo', 'aprend'], reply: `Llevo ${profile.experience}. Soy nuevo creando páginas, pero cada proyecto me ayuda a mejorar.` },
  { keys: ['proyecto', 'página', 'web', 'crea'], reply: 'Estoy comenzando a crear páginas web y poco a poco voy mejorando y sacando nuevos proyectos.' },
  { keys: ['hola', 'buenas', 'hey'], reply: `¡Hola! 👋 Soy el asistente de ${profile.name}. Puedes preguntarme sobre sus estudios, proyectos o experiencia.` }
];

const form = document.querySelector('#chat-form');
const input = document.querySelector('#chat-input');
const messages = document.querySelector('#chat-messages');
const suggestions = document.querySelector('.suggestions');

function addMessage(text, sender) {
  const article = document.createElement('article');
  article.className = `message ${sender === 'user' ? 'user-message' : 'bot-message'}`;
  if (sender === 'bot') {
    const label = document.createElement('span');
    label.className = 'message-label';
    label.textContent = 'ASISTENTE';
    article.append(label);
  }
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  const time = document.createElement('time');
  time.textContent = 'Ahora';
  article.append(paragraph, time);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
}

function getAnswer(question) {
  const normalized = question.toLocaleLowerCase('es');
  const match = answers.find(item => item.keys.some(key => normalized.includes(key)));
  return match?.reply ?? `${profile.about} ¿Quieres saber algo más?`;
}

function sendQuestion(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  addMessage(cleanQuestion, 'user');
  input.value = '';
  const typing = document.createElement('div');
  typing.className = 'message bot-message typing';
  typing.setAttribute('aria-label', 'El asistente está escribiendo');
  typing.innerHTML = '<span></span><span></span><span></span>';
  messages.append(typing);
  messages.scrollTop = messages.scrollHeight;
  window.setTimeout(() => {
    typing.remove();
    addMessage(getAnswer(cleanQuestion), 'bot');
  }, 550);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  sendQuestion(input.value);
});

suggestions.addEventListener('click', event => {
  const button = event.target.closest('button[data-question]');
  if (button) sendQuestion(button.dataset.question);
});
