'use strict';
const $ = selector => document.querySelector(selector);
const chapters = [
 ['The first salary','“Where should my first savings go?”','Define a goal and build a repeatable saving habit before picking an investment.','j1-first-salary','Young professional beginning their career'],
 ['A life together','“If something happens to me, who pays the EMI?”','Review how much the household would need to cover its debts and everyday costs.','j2-wedding-home','Couple beginning married life'],
 ['School and college','“Can I promise her college, no matter what?”','Estimate the costs and put a date on the goal before choosing how to save.','j3-school','Schoolchildren in their classroom'],
 ['Building a business','“What would put the business at risk?”','Plan for losses that could stop the business trading, including damage or losing a key person.','j4-business','A business owner in his workshop'],
 ['Preparing to retire','“When the salary stops, what replaces it?”','Compare expected income with regular expenses and keep room for surprise costs.','j5-pre-retirement','Professional preparing for retirement'],
 ['Leaving a legacy','“How do I pass on what I built?”','Review nominations and make sure family members know where to find the important documents.','j6-legacy','Several generations of one family']
];
const controls = [...document.querySelectorAll('[data-stage]')];
for (const b of controls) b.addEventListener('click', () => {
  const i = Number(b.dataset.stage);
  const [name,title,description,img,alt] = chapters[i];
  $('#stage-step').textContent = 'Chapter ' + String(i + 1).padStart(2,'0') + ' · ' + name;
  $('#stage-title').textContent = title;
  $('#stage-copy').textContent = description;
  $('#stage-img').src = 'assets/' + img + '.webp';
  $('#stage-img').alt = alt;
  controls.forEach(x => { x.classList.toggle('active',x===b); x.setAttribute('aria-pressed',String(x===b)); });
});
const menu = $('#menu'), nav = $('#nav-links');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');}));
const question = $('#question'), status = $('#status'), message = $('#message');
question.addEventListener('input', () => question.setCustomValidity(''));
const service = $('#service'), contactWa = $('#contact-wa'), defaultWa = contactWa.href;
const updateTopic = () => {
  $('#result').hidden = true;
  contactWa.href = service.value ? defaultWa.split('?')[0] + '?text=' +
    encodeURIComponent('Hello URJAA Consultancy. I would like to ask about ' + service.value + '.') : defaultWa;
};
service.addEventListener('change', updateTopic);
for (const link of document.querySelectorAll('[data-topic]')) link.addEventListener('click', () => {
  service.value = link.dataset.topic;
  updateTopic();
  requestAnimationFrame(() => question.focus({preventScroll:true}));
});

$('#enquiry').addEventListener('submit', event => {
  event.preventDefault();
  if (!question.value.trim()) { question.setCustomValidity('Enter a short question first.'); question.reportValidity(); return; }
  message.value = 'Hello URJAA Consultancy,\nI would like to ask about ' + $('#service').value.toLowerCase() + '.\n' + question.value.trim();
  $('#result').hidden = false;
  status.textContent = '';
  message.focus();
});
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(message.value); status.textContent = 'Draft copied.'; }
  catch { message.focus(); message.select(); status.textContent = 'The draft is selected. Use Copy to save it.'; }
});
