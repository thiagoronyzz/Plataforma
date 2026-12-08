import { subjects } from './data.js';
import { lessons } from './lessons.js';

const main = document.querySelector('#main');
const progressKey = 'trilha-enem-progress-v1';
const historyKey = 'trilha-theme-results-v1';
const lastKey = 'trilha-last-lesson-v1';
const keyFor = (subject, theme, topic) => `${subject.id}::${theme.title}::${topic}`;
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const norm = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
const slug = (...parts) => '#' + parts.map((part, i) => i === 0 ? part : encodeURIComponent(part)).join('/');
const subjectLink = subject => slug('materia', subject.id);
const themeLink = (subject, theme) => slug('tema', subject.id, theme.title);
const lessonLink = (subject, theme, topic) => slug('subtopico', subject.id, theme.title, topic);
const allTopics = subjects.flatMap(subject => subject.modules.flatMap(theme => theme.topics.map(topic => ({subject, theme, topic, key:keyFor(subject, theme, topic)}))));
const validKeys = new Set(allTopics.map(item => item.key));
const readJSON = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } };
const initial = readJSON(progressKey, []);
// Keep the established storage key and unknown entries untouched for compatibility.
const completed = new Set(Array.isArray(initial) ? initial.filter(value => typeof value === 'string') : []);
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { document.querySelector('#storageWarning').hidden = false; return false; }
}
function mark(key, checked) { if (checked) completed.add(key); else completed.delete(key); store(progressKey, [...completed]); }
const doneCount = items => items.filter(item => completed.has(item.key)).length;
const currentCount = () => [...completed].filter(key => validKeys.has(key)).length;
const topicItems = (subject, theme) => theme.topics.map(topic => ({subject, theme, topic, key:keyFor(subject, theme, topic)}));
const availableCount = items => items.filter(item => lessons[item.key]).length;
let searchText = '';
let lessonTab = 'article';
const exerciseState = new Map();
let quiz = null;
let installPrompt = null;

function parseRoute() {
  const parts = location.hash.slice(1).split('/');
  let decoded;
  try { decoded = parts.map(part => decodeURIComponent(part)); } catch { return {view:'notfound'}; }
  const [type, subjectId, themeTitle, topic] = decoded;
  if (!type || type === 'inicio') return {view:'inicio'};
  if (type === 'materias' || type === 'checklist') return {view:type};
  const subject = subjects.find(item => item.id === subjectId);
  if (!subject) return {view:'notfound'};
  if (type === 'materia' && decoded.length === 2) return {view:'materia', subject};
  const theme = subject.modules.find(item => item.title === themeTitle);
  if (!theme) return {view:'notfound'};
  if ((type === 'tema' || type === 'simulado') && decoded.length === 3) return {view:type, subject, theme};
  if (type === 'subtopico' && decoded.length === 4 && theme.topics.includes(topic)) return {view:'subtopico', subject, theme, topic};
  return {view:'notfound'};
}
function crumb(items) { return `<nav class="breadcrumbs" aria-label="Caminho de navegação">${items.map((item,i) => `${i ? '<span aria-hidden="true">/</span>' : ''}${item.href ? `<a href="${esc(item.href)}">${esc(item.label)}</a>` : `<span aria-current="page">${esc(item.label)}</span>`}`).join('')}</nav>`; }
function pageHead(eyebrow, title, description) { return `<header class="page-head"><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1>${description ? `<p>${esc(description)}</p>` : ''}</header>`; }
function subjectItems(subject) { return allTopics.filter(item => item.subject === subject); }
function subjectRow(subject) {
  const items = subjectItems(subject), done = doneCount(items);
  return `<a class="subject-row" href="${subjectLink(subject)}"><img class="subject-thumbnail" src="/covers/${esc(subject.id)}.jpg" alt="" width="1264" height="848" loading="lazy" decoding="async"><span class="row-main"><strong>${esc(subject.name)}</strong><small>${subject.modules.length} temas · ${items.length} subtópicos</small></span><span class="row-end"><span>${done}/${items.length} estudados</span><b aria-hidden="true">↗</b></span></a>`;
}
function renderHome() {
  const published = allTopics.filter(item => lessons[item.key]);
  const last = readJSON(lastKey, null);
  const recent = last && allTopics.find(item => item.key === last.key && lessons[item.key]);
  main.innerHTML = `<div class="page home-page"><section class="home-intro"><div><span class="eyebrow light">TRILHA · ESTUDOS</span><h1>Estudo para ENEM<br>e vestibulares<span>.</span></h1><p>Encontre matérias, aulas e exercícios em um só lugar.</p><a href="#materias" class="button button-light">Explorar matérias <span aria-hidden="true">→</span></a></div><div class="intro-number" aria-hidden="true"><span>SEU PROGRESSO</span><strong>${currentCount()}<small> / ${allTopics.length}</small></strong><p>subtópicos marcados</p></div></section>
  ${recent ? `<section class="resume-strip"><div><span class="eyebrow">CONTINUAR ESTUDANDO</span><h2>${esc(recent.topic)}</h2><p>${esc(recent.subject.name)} / ${esc(recent.theme.title)}</p></div><a class="text-link" href="${lessonLink(recent.subject,recent.theme,recent.topic)}">Retomar aula →</a></section>` : ''}
  <form id="homeSearch" class="home-search" role="search"><label for="homeSearchInput">Buscar no programa</label><div class="search-input"><span aria-hidden="true">⌕</span><input id="homeSearchInput" type="search" placeholder="Busque uma matéria, tema ou subtópico" autocomplete="off"><button type="submit">Buscar →</button></div></form>
  <section class="home-grid"><div><div class="section-title"><div><span class="eyebrow">PROGRAMA DE ESTUDOS</span><h2>Matérias</h2></div><a class="text-link" href="#materias">Ver todas →</a></div><div class="subject-list">${subjects.map(subjectRow).join('')}</div></div>
  <aside class="home-aside"><span class="eyebrow">DISPONÍVEL AGORA</span><h2>Aulas publicadas</h2><p>Estas aulas já têm explicação, exercícios e revisão. Os demais subtópicos estão em preparação.</p><div class="available-list">${published.map(item => `<a href="${lessonLink(item.subject,item.theme,item.topic)}"><small>${esc(item.subject.name)}</small><strong>${esc(item.topic)}</strong><span aria-hidden="true">↗</span></a>`).join('')}</div></aside></section></div>`;
  main.querySelector('#homeSearch').addEventListener('submit', event => {event.preventDefault();searchText=main.querySelector('#homeSearchInput').value;location.hash='#materias';});
}
function renderCatalog(checklist = false) {
  main.innerHTML = `<div class="page">${crumb([{label:'Início',href:'#inicio'},{label:checklist?'Checklist':'Matérias'}])}${pageHead(checklist?'ACOMPANHAMENTO':'PROGRAMA DE ESTUDOS',checklist?'Checklist de estudos':'Encontre o que estudar',checklist?'Marque o que você já estudou. As marcações são independentes da disponibilidade de aulas.':'Busque por matéria, tema ou subtópico, ou escolha uma matéria abaixo.')}<div class="search-box"><label for="catalog-search">Buscar no programa</label><div class="search-input"><span aria-hidden="true">⌕</span><input id="catalog-search" type="search" autocomplete="off" placeholder="Ex.: frações, cinemática, Brasil" value="${esc(searchText)}"><button type="button" id="clearSearch" aria-label="Limpar busca" ${searchText?'':'hidden'}>×</button></div></div><div id="catalog-results" aria-live="polite"></div></div>`;
  const input = document.querySelector('#catalog-search');
  input.addEventListener('input', () => { searchText = input.value; document.querySelector('#clearSearch').hidden = !searchText; renderCatalogResults(checklist); });
  document.querySelector('#clearSearch').addEventListener('click', () => { searchText=''; input.value=''; document.querySelector('#clearSearch').hidden=true; renderCatalogResults(checklist); input.focus(); });
  renderCatalogResults(checklist);
}
function renderCatalogResults(checklist) {
  const target = document.querySelector('#catalog-results');
  const query = norm(searchText.trim());
  if (!query) {
    target.innerHTML = `<div class="section-title compact"><h2>${checklist?'Escolha uma matéria':'Todas as matérias'}</h2><span>${subjects.length} matérias</span></div><div class="subject-list catalog-list">${subjects.map(subjectRow).join('')}</div>`;
    return;
  }
  const matching = [];
  for (const subject of subjects) for (const theme of subject.modules) {
    const whole = norm(`${subject.name} ${subject.area} ${theme.title}`).includes(query);
    const topics = whole ? theme.topics : theme.topics.filter(topic => norm(topic).includes(query));
    if (topics.length) matching.push({subject,theme,topics,whole});
  }
  target.innerHTML = matching.length ? `<div class="section-title compact"><h2>Resultados</h2><span>${matching.length} ${matching.length===1?'tema':'temas'}</span></div><div class="search-results">${matching.map(({subject,theme,topics,whole}) => `<section class="search-group"><div><span class="eyebrow">${esc(subject.name)}</span><h3><a href="${themeLink(subject,theme)}">${esc(theme.title)} →</a></h3></div>${!whole ? `<ul>${topics.map(topic => `<li><a href="${lessonLink(subject,theme,topic)}">${esc(topic)} <small>${lessons[keyFor(subject,theme,topic)] ? 'Aula disponível' : 'Em preparação'}</small></a></li>`).join('')}</ul>` : `<p>${theme.topics.length} subtópicos · ${availableCount(topicItems(subject,theme))} aulas disponíveis</p>`}</section>`).join('')}</div>` : `<div class="empty"><h2>Nenhum resultado para “${esc(searchText.trim())}”</h2><p>Tente outro termo ou busque pelo nome da matéria.</p></div>`;
}
function renderSubject(subject) {
  const items = subjectItems(subject);
  main.innerHTML = `<div class="page">${crumb([{label:'Matérias',href:'#materias'},{label:subject.name}])}<div class="subject-cover-head">${pageHead(subject.area,subject.name,subject.description)}<img class="subject-cover-image" src="/covers/${esc(subject.id)}.jpg" alt="" width="1264" height="848" decoding="async"></div><div class="subject-summary"><div><strong>${subject.modules.length}</strong><span> temas</span></div><div><strong>${doneCount(items)} / ${items.length}</strong><span> subtópicos marcados</span></div><div><strong>${availableCount(items)}</strong><span> aulas publicadas</span></div></div><div class="section-title"><div><span class="eyebrow">PROGRAMA</span><h2>Temas de ${esc(subject.name)}</h2></div><span>Na ordem do programa</span></div><div class="theme-list">${subject.modules.map((theme,index) => {const list=topicItems(subject,theme);return `<a href="${themeLink(subject,theme)}" class="theme-row"><span class="row-number">${String(index+1).padStart(2,'0')}</span><span class="row-main"><strong>${esc(theme.title)}</strong><small>${list.length} subtópicos · ${availableCount(list)} aulas disponíveis</small></span><span class="row-end"><span>${doneCount(list)}/${list.length} estudados</span><b aria-hidden="true">→</b></span></a>`;}).join('')}</div></div>`;
}
function renderTheme(subject, theme) {
  const items=topicItems(subject,theme), count=availableCount(items), done=doneCount(items);
  const results = readJSON(historyKey, []);
  const history = Array.isArray(results) ? results.filter(item => item && item.subjectId===subject.id && item.themeTitle===theme.title && Number.isFinite(item.score) && Number.isFinite(item.total) && Number.isFinite(item.correct)).slice(0,3) : [];
  main.innerHTML = `<div class="page">${crumb([{label:'Matérias',href:'#materias'},{label:subject.name,href:subjectLink(subject)},{label:theme.title}])}${pageHead(subject.name,theme.title,`${items.length} subtópicos · ${done} marcados como estudados · ${count} aulas disponíveis`)}<div class="theme-layout"><section><div class="section-title"><div><span class="eyebrow">ROTEIRO DO TEMA</span><h2>Subtópicos</h2></div><span>Na ordem de estudo</span></div><div class="topic-list">${items.map((item,i) => `<div class="topic-row"><span class="row-number">${String(i+1).padStart(2,'0')}</span><div class="row-main"><strong>${esc(item.topic)}</strong><small>${lessons[item.key] ? 'Aula, exercícios e revisão' : 'Conteúdo em preparação'}</small><a class="topic-action" href="${lessonLink(subject,theme,item.topic)}" aria-label="${lessons[item.key] ? 'Abrir aula' : 'Ver detalhes'}: ${esc(item.topic)}">${lessons[item.key] ? 'Abrir aula' : 'Ver detalhes'} →</a></div><label class="check-control"><input type="checkbox" aria-label="Marcar ${esc(item.topic)} como estudado" data-progress="${esc(item.key)}" ${completed.has(item.key)?'checked':''}><span>Estudado</span></label></div>`).join('')}</div></section><aside class="assessment-info"><span class="eyebrow">AVALIAÇÃO</span><h2>Simulado do tema</h2>${count ? `<p>${count===items.length ? 'Uma questão dos exercícios de cada subtópico deste tema.' : `Simulado parcial: aborda ${count} de ${items.length} subtópicos com aulas publicadas. Usa uma questão dos exercícios de cada subtópico disponível; não avalia o tema inteiro.`}</p><button class="button button-dark" id="startQuiz" type="button">Iniciar simulado →</button>` : '<p>Em preparação. O simulado será disponibilizado quando houver questões para este tema.</p>'}<p class="muted-small">Nota simples de 0 a 10, sem cálculo TRI.</p>${history.length?`<h3>Últimos resultados</h3><ul class="history-list">${history.map(item=>`<li><span>${esc(new Date(item.date).toLocaleDateString('pt-BR'))} · ${item.covered || item.total}/${item.themeTotal || items.length} subtópicos</span><strong>${item.score.toFixed(1).replace('.',',')} / 10</strong></li>`).join('')}</ul>`:''}</aside></div></div>`;
  main.querySelectorAll('[data-progress]').forEach(input => input.addEventListener('change', () => {mark(input.dataset.progress,input.checked);main.querySelector('.page-head p').textContent=`${items.length} subtópicos · ${doneCount(items)} marcados como estudados · ${count} aulas disponíveis`;}));
  document.querySelector('#startQuiz')?.addEventListener('click',()=>startQuiz(subject,theme));
}
function renderLesson(subject,theme,topic) {
  const key=keyFor(subject,theme,topic), lesson=lessons[key], index=theme.topics.indexOf(topic);
  if (lesson) store(lastKey,{key});
  const tabs = lesson ? `<nav class="lesson-tabs" aria-label="Seções do subtópico"><button type="button" data-tab="article" ${lessonTab==='article'?'aria-current="page"':''}>Aula</button><button type="button" data-tab="questions" ${lessonTab==='questions'?'aria-current="page"':''}>Exercícios <span>${lesson.questions.length}</span></button><button type="button" data-tab="review" ${lessonTab==='review'?'aria-current="page"':''}>Revisão</button></nav>` : '';
  main.innerHTML = `<div class="page lesson-page">${crumb([{label:'Matérias',href:'#materias'},{label:subject.name,href:subjectLink(subject)},{label:theme.title,href:themeLink(subject,theme)},{label:topic}])}${pageHead('SUBTÓPICO',topic,lesson ? lesson.intro : 'A aula deste subtópico ainda não foi publicada.')} ${tabs}<div id="lesson-body"></div><div class="lesson-bottom"><label class="check-control"><input type="checkbox" id="lessonComplete" ${completed.has(key)?'checked':''}><span>Marcar como estudado</span></label><div class="lesson-pagination">${index>0?`<a href="${lessonLink(subject,theme,theme.topics[index-1])}">← Anterior</a>`:''}${index<theme.topics.length-1?`<a href="${lessonLink(subject,theme,theme.topics[index+1])}">Próximo →</a>`:''}</div></div></div>`;
  main.querySelector('#lessonComplete').addEventListener('change',e=>mark(key,e.target.checked));
  main.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click',()=>{lessonTab=button.dataset.tab; renderLesson(subject,theme,topic); const active=main.querySelector(`[data-tab="${lessonTab}"]`);active.focus({preventScroll:true});active.scrollIntoView({block:'nearest'});}));
  const body=main.querySelector('#lesson-body');
  if (!lesson) {body.innerHTML=`<div class="empty"><h2>Conteúdo em preparação</h2><p>A explicação, os exercícios e a revisão ainda serão desenvolvidos especificamente para este subtópico.</p><a class="text-link" href="${themeLink(subject,theme)}">Ver outros subtópicos →</a></div>`;return;}
  if (lessonTab === 'article') {
    body.innerHTML=`<div class="reading-layout"><article class="lesson-reading">${lesson.article}</article><details class="lesson-index" ${matchMedia('(min-width: 900px)').matches?'open':''}><summary>Nesta aula</summary><div></div></details></div>`;
    const links=body.querySelector('.lesson-index div');
    body.querySelectorAll('.lesson-reading section[id]').forEach(section => {const heading=section.querySelector('h2');if(!heading)return;const button=document.createElement('button');button.type='button';button.textContent=heading.textContent;button.addEventListener('click',()=>section.scrollIntoView({behavior:'smooth',block:'start'}));links.append(button);});
  } else if (lessonTab==='review') body.innerHTML=`<article class="lesson-reading lesson-review">${lesson.review}</article>`;
  else renderExercises(body,key,lesson);
}
function renderExercises(body,key,lesson) {
  let answers=exerciseState.get(key);if(!answers){answers=lesson.questions.map(()=>({selected:null,checked:false}));exerciseState.set(key,answers);}
  body.innerHTML=`<div class="practice-intro"><span class="eyebrow">PRÁTICA</span><h2>Exercícios</h2><p>Escolha uma alternativa e confira a resolução. Suas escolhas ficam disponíveis enquanto esta página estiver aberta.</p></div>${lesson.questions.map((q,i)=>`<article class="practice-item"><span class="eyebrow">QUESTÃO ${String(i+1).padStart(2,'0')}</span><h3>${esc(q.question)}</h3><fieldset><legend class="sr-only">Alternativas da questão ${i+1}</legend>${q.options.map((option,j)=>`<label class="option"><input type="radio" name="q-${i}" value="${j}" ${answers[i].selected===j?'checked':''}><span class="option-letter">${String.fromCharCode(65+j)}</span><span>${esc(option)}</span></label>`).join('')}</fieldset><button class="button button-dark" type="button" data-check="${i}">Conferir resposta</button><div class="practice-feedback" role="status" ${answers[i].checked?'':'hidden'}>${answers[i].checked?feedback(q,answers[i].selected):''}</div></article>`).join('')}`;
  body.querySelectorAll('input[type=radio]').forEach(input=>input.addEventListener('change',()=>{const i=Number(input.name.slice(2));answers[i].selected=Number(input.value);answers[i].checked=false;input.closest('.practice-item').querySelector('.practice-feedback').hidden=true;}));
  body.querySelectorAll('[data-check]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.check), output=button.parentElement.querySelector('.practice-feedback');output.hidden=false;if(answers[i].selected===null){output.textContent='Escolha uma alternativa antes de conferir.';return;}answers[i].checked=true;output.innerHTML=feedback(lesson.questions[i],answers[i].selected);}));
}
function feedback(question, selected) {return `<strong>${selected===question.answer?'Resposta correta.':`Resposta incorreta. Alternativa correta: ${String.fromCharCode(65+question.answer)}.`}</strong><p>${esc(question.explanation)}</p>`;}
function startQuiz(subject,theme) {
  const items=topicItems(subject,theme).filter(item=>lessons[item.key]?.questions?.length);
  if(!items.length)return;
  quiz={subject,theme,items,questions:items.map(item=>lessons[item.key].questions[0]),answers:items.map(()=>null),index:0,finished:false};
  const route = slug('simulado', subject.id, theme.title);
  if (location.hash === route) renderQuiz(); else location.hash = route;
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderQuiz() {
  if(!quiz)return;
  const {subject,theme,items,questions,answers,index}=quiz,q=questions[index];
  main.innerHTML=`<div class="page quiz-page">${crumb([{label:subject.name,href:subjectLink(subject)},{label:theme.title,href:themeLink(subject,theme)},{label:'Simulado'}])}<div class="quiz-header"><div><span class="eyebrow">${items.length===theme.topics.length?'SIMULADO DO TEMA':'SIMULADO PARCIAL'}</span><h1>${esc(theme.title)}</h1><p>${items.length} de ${theme.topics.length} subtópicos incluídos. Questões autorais; nota de 0 a 10.</p></div><span class="quiz-counter">${index+1} / ${questions.length}</span></div><div class="quiz-progress" role="progressbar" aria-label="Progresso do simulado" aria-valuemin="1" aria-valuemax="${questions.length}" aria-valuenow="${index+1}"><span style="width:${(index+1)/questions.length*100}%"></span></div><p class="quiz-answered">${answers.filter(answer=>answer!==null).length} de ${questions.length} respondidas</p><article class="practice-item quiz-question"><span class="eyebrow">${esc(items[index].topic)}</span><h2>${esc(q.question)}</h2><fieldset><legend class="sr-only">Alternativas da questão ${index+1}</legend>${q.options.map((option,j)=>`<label class="option"><input type="radio" name="quiz-answer" value="${j}" ${answers[index]===j?'checked':''}><span class="option-letter">${String.fromCharCode(65+j)}</span><span>${esc(option)}</span></label>`).join('')}</fieldset></article><div class="quiz-controls"><button type="button" class="button button-outline" id="quizPrev" ${index===0?'disabled':''}>← Anterior</button>${index<questions.length-1?'<button type="button" class="button button-dark" id="quizNext">Próxima →</button>':'<button type="button" class="button button-dark" id="quizFinish">Concluir simulado</button>'}</div><p class="quiz-message" role="status" id="quizMessage"></p></div>`;
  main.querySelectorAll('input[name=quiz-answer]').forEach(input=>input.addEventListener('change',()=>{answers[index]=Number(input.value);main.querySelector('.quiz-answered').textContent=`${answers.filter(answer=>answer!==null).length} de ${questions.length} respondidas`;}));
  main.querySelector('#quizPrev').addEventListener('click',()=>{quiz.index--;renderQuiz();});
  main.querySelector('#quizNext')?.addEventListener('click',()=>{quiz.index++;renderQuiz();});
  main.querySelector('#quizFinish')?.addEventListener('click',()=>{const unanswered=answers.filter(answer=>answer===null).length;if(unanswered){main.querySelector('#quizMessage').textContent=`Faltam ${unanswered} ${unanswered===1?'resposta':'respostas'}. Volte às questões para responder antes de concluir.`;return;}finishQuiz();});
}
function finishQuiz() {
  const {subject,theme,items,questions,answers}=quiz;
  const correct=questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0);
  const score=correct/questions.length*10;
  const result={subjectId:subject.id,themeTitle:theme.title,correct,total:questions.length,score,covered:items.length,themeTotal:theme.topics.length,date:new Date().toISOString()};
  const previous=readJSON(historyKey,[]);store(historyKey,[result,...(Array.isArray(previous)?previous:[])].slice(0,50));
  quiz.finished=true;
  main.innerHTML=`<div class="page quiz-page">${crumb([{label:subject.name,href:subjectLink(subject)},{label:theme.title,href:themeLink(subject,theme)},{label:'Resultado'}])}<div class="result-header"><span class="eyebrow">RESULTADO · ${items.length===theme.topics.length?'SIMULADO':'SIMULADO PARCIAL'}</span><h1>${score.toFixed(1).replace('.',',')} <small>/ 10</small></h1><p>${correct} de ${questions.length} questões corretas · ${items.length} de ${theme.topics.length} subtópicos avaliados</p>${items.length<theme.topics.length?'<p>Este resultado não representa os subtópicos ainda sem questões.</p>':''}<a class="button button-outline" href="${themeLink(subject,theme)}">Voltar ao tema</a></div><h2>Correção comentada</h2>${questions.map((q,i)=>`<article class="result-item"><span class="eyebrow">${esc(items[i].topic)} · ${answers[i]===q.answer?'ACERTOU':'ERROU'}</span><h3>${esc(q.question)}</h3><p>Sua resposta: ${String.fromCharCode(65+answers[i])} · ${esc(q.options[answers[i]])}</p><p>Gabarito: ${String.fromCharCode(65+q.answer)} · ${esc(q.options[q.answer])}</p><div class="practice-feedback">${esc(q.explanation)}</div></article>`).join('')}</div>`;
}
function navigate() {
  lessonTab='article';
  const route=parseRoute();
  if (route.view !== 'simulado') quiz=null;
  document.querySelectorAll('[data-nav]').forEach(link=>{const active=route.view==='inicio'?'inicio':route.view==='checklist'?'checklist':'materias';if(link.dataset.nav===active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
  if(route.view==='inicio')renderHome();
  else if(route.view==='materias'||route.view==='checklist')renderCatalog(route.view==='checklist');
  else if(route.view==='materia')renderSubject(route.subject);
  else if(route.view==='tema')renderTheme(route.subject,route.theme);
  else if(route.view==='subtopico')renderLesson(route.subject,route.theme,route.topic);
  else if(route.view==='simulado') { if (!quiz || quiz.subject!==route.subject || quiz.theme!==route.theme) { startQuiz(route.subject,route.theme); if(!quiz) { location.replace(themeLink(route.subject,route.theme)); return; } } else renderQuiz(); }
  else main.innerHTML=`<div class="page">${pageHead('NAVEGAÇÃO','Página não encontrada','O endereço pode estar incorreto ou o conteúdo pode ter mudado.')}<a href="#materias" class="button button-dark">Ver matérias →</a></div>`;
  document.title=route.view==='subtopico'?`${route.topic} · Trilha`:route.view==='tema'?`${route.theme.title} · Trilha`:'Trilha · Estudos';
  main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'auto'});
}
// Preserve answers when clicking between sections; require confirmation before leaving an unfinished quiz.
document.addEventListener('click', event => {if(event.defaultPrevented)return;const link=event.target.closest('a[href^="#"]');if(!link || !quiz || quiz.finished || link.hash===location.hash)return;if(!confirm('Sair do simulado? As respostas desta tentativa serão perdidas.'))event.preventDefault();});
window.addEventListener('beforeunload',event=>{if(quiz&&!quiz.finished){event.preventDefault();event.returnValue='';}});
document.querySelector('.skip-link').addEventListener('click', event=>{event.preventDefault();main.focus();});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click', event=>{if(link.hash===location.hash && !quiz){event.preventDefault();searchText='';navigate();}}));
window.addEventListener('hashchange',navigate);
window.addEventListener('storage',event=>{if(event.key===progressKey){const value=readJSON(progressKey,[]);completed.clear();if(Array.isArray(value))value.filter(item=>typeof item==='string').forEach(item=>completed.add(item));if(!quiz)navigate();}});
const installButton=document.querySelector('#installButton');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false;});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;const prompt=installPrompt;installPrompt=null;installButton.hidden=true;await prompt.prompt();await prompt.userChoice;});
window.addEventListener('appinstalled',()=>{installPrompt=null;installButton.hidden=true;});
navigate();
