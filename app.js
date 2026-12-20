import { subjects } from './data.js';
import { lessons } from './lessons.js';
import { simulados, simuladoQuestions, simuladoAreas, simuladoMeta } from './simulados-data.js';
import { resolveLegacyKey, resolveLegacyTopic } from './compat-alias.js';
import { detalhesBase } from './curriculo.js';

const main = document.querySelector('#main');
const progressKey = 'trilha-enem-progress-v1';
const historyKey = 'trilha-theme-results-v1';
const lastKey = 'trilha-last-lesson-v1';
const simuladoResultsKey = 'trilha-simulados-results-v1';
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
const completed = new Set(Array.isArray(initial) ? initial.filter(value => typeof value === 'string').map(migrateKey) : []);
// Links e progresso salvos antes da reorganização do catálogo continuam válidos.
function migrateKey(key) {
  if (validKeys.has(key)) return key;
  return resolveLegacyKey(key) || key;
}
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
const simuladoAreaMap = Object.fromEntries(simuladoAreas.map(area => [area.id, area]));
const simuladosById = new Map(simulados.map(simulado => [simulado.id, simulado]));
let simuladoFilter = 'todas';
let activeSimulado = null;
let simuladoClockId = null;

function parseRoute() {
  const parts = location.hash.slice(1).split('/');
  let decoded;
  try { decoded = parts.map(part => decodeURIComponent(part)); } catch { return {view:'notfound'}; }
  const [type, subjectId, themeTitle, topic] = decoded;
  if (!type || type === 'inicio') return {view:'inicio'};
  if (type === 'materias' || type === 'checklist') return {view:type};
  if (type === 'simulados') return {view:'simulados'};
  if (type === 'simulado' && decoded.length === 2 && simuladosById.has(subjectId)) return {view:'simulado-run', simuladoId:subjectId};
  const subject = subjects.find(item => item.id === subjectId);
  if (!subject) return {view:'notfound'};
  if (type === 'materia' && decoded.length === 2) return {view:'materia', subject};
  const legacy = resolveLegacyTopic(subject.id, themeTitle, topic);
  const theme = subject.modules.find(item => item.title === themeTitle)
    || subject.modules.find(item => item.title === legacy?.themeTitle);
  if (!theme) return {view:'notfound'};
  if ((type === 'tema' || type === 'simulado') && decoded.length === 3) return {view:type, subject, theme};
  if (type === 'subtopico' && decoded.length === 4) {
    const current = theme.topics.includes(topic) ? topic : (theme.topics.includes(legacy?.topic) ? legacy.topic : null);
    if (current) return {view:'subtopico', subject, theme, topic:current};
  }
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
  main.innerHTML = `<div class="page home-page"><section class="home-intro"><div><h1>Estudo para ENEM<br>e vestibulares<span>.</span></h1><p>Encontre matérias, aulas e exercícios em um só lugar.</p><a href="#materias" class="button button-light">Explorar matérias <span aria-hidden="true">→</span></a></div><div class="intro-number" aria-hidden="true"><span>SEU PROGRESSO</span><strong>${currentCount()}<small> / ${allTopics.length}</small></strong><p>subtópicos marcados</p></div></section>
  ${recent ? `<section class="resume-strip"><div><span class="eyebrow">CONTINUAR ESTUDANDO</span><h2>${esc(recent.topic)}</h2><p>${esc(recent.subject.name)} / ${esc(recent.theme.title)}</p></div><a class="text-link" href="${lessonLink(recent.subject,recent.theme,recent.topic)}">Retomar aula →</a></section>` : ''}
  <form id="homeSearch" class="home-search" role="search"><label for="homeSearchInput">Buscar no programa</label><div class="search-input"><span aria-hidden="true">⌕</span><input id="homeSearchInput" type="search" placeholder="Busque uma matéria, tema ou subtópico" autocomplete="off"><button type="submit">Buscar →</button></div></form>
  <section class="simulado-cta"><div><span class="eyebrow">SIMULADOS</span><h2>${simuladoMeta.totalSimulados} simulados com questões oficiais</h2><p>${simuladoMeta.totalQuestions.toLocaleString('pt-BR')} questões de ${simuladoExamsSentence()}, com gabarito, fonte e correção ao final.</p></div><a class="button" href="#simulados">Ver simulados <span aria-hidden="true">→</span></a></section>
  <section class="home-grid"><div><div class="section-title"><div><span class="eyebrow">PROGRAMA DE ESTUDOS</span><h2>Matérias</h2></div><a class="text-link" href="#materias">Ver todas →</a></div><div class="subject-list">${subjects.map(subjectRow).join('')}</div></div>
  <aside class="home-aside"><span class="eyebrow">DISPONÍVEL AGORA</span><h2>Aulas publicadas</h2><p>As ${published.length} aulas já têm explicação, exercícios e revisão. Escolha uma matéria para começar.</p><div class="available-list">${subjects.map(item => {const count = published.filter(entry => entry.subject === item).length; return count ? `<a href="${subjectLink(item)}"><strong>${esc(item.name)}</strong><small>${count} aulas</small></a>` : '';}).join('')}</div><a class="text-link aside-link" href="#materias">Ver todas as aulas →</a></aside></section></div>`;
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
function baseCurricular(subject, theme) {
  const { rotulo, itens } = detalhesBase(subject.id, theme.title);
  if (!rotulo) return '';
  return `<details class="curriculo-base"><summary>Base na matriz do ENEM: ${esc(rotulo)}</summary><ul>${itens.map(item => `<li><strong>${esc(item.codigo)}</strong> (${esc(item.competencia)}) ${esc(item.texto)}</li>`).join('')}</ul><p class="muted-small">Competências e habilidades da Matriz de Referência do Enem (Inep/MEC, 2026).</p></details>`;
}
function renderTheme(subject, theme) {
  const items=topicItems(subject,theme), count=availableCount(items), done=doneCount(items);
  const results = readJSON(historyKey, []);
  const history = Array.isArray(results) ? results.filter(item => item && item.subjectId===subject.id && item.themeTitle===theme.title && Number.isFinite(item.score) && Number.isFinite(item.total) && Number.isFinite(item.correct)).slice(0,3) : [];
  main.innerHTML = `<div class="page">${crumb([{label:'Matérias',href:'#materias'},{label:subject.name,href:subjectLink(subject)},{label:theme.title}])}${pageHead(subject.name,theme.title,`${items.length} subtópicos · ${done} marcados como estudados · ${count} aulas disponíveis`)}${baseCurricular(subject,theme)}<div class="theme-layout"><section><div class="section-title"><div><span class="eyebrow">ROTEIRO DO TEMA</span><h2>Subtópicos</h2></div><span>Na ordem de estudo</span></div><div class="topic-list">${items.map((item,i) => `<div class="topic-row"><span class="row-number">${String(i+1).padStart(2,'0')}</span><div class="row-main"><strong>${esc(item.topic)}</strong><small>${lessons[item.key] ? 'Aula, exercícios e revisão' : 'Conteúdo em preparação'}</small><a class="topic-action" href="${lessonLink(subject,theme,item.topic)}" aria-label="${lessons[item.key] ? 'Abrir aula' : 'Ver detalhes'}: ${esc(item.topic)}">${lessons[item.key] ? 'Abrir aula' : 'Ver detalhes'} →</a></div><label class="check-control"><input type="checkbox" aria-label="Marcar ${esc(item.topic)} como estudado" data-progress="${esc(item.key)}" ${completed.has(item.key)?'checked':''}><span>Estudado</span></label></div>`).join('')}</div></section><aside class="assessment-info"><span class="eyebrow">AVALIAÇÃO</span><h2>Simulado do tema</h2>${count ? `<p>${count===items.length ? 'Uma questão dos exercícios de cada subtópico deste tema.' : `Simulado parcial: aborda ${count} de ${items.length} subtópicos com aulas publicadas. Usa uma questão dos exercícios de cada subtópico disponível; não avalia o tema inteiro.`}</p><button class="button button-dark" id="startQuiz" type="button">Iniciar simulado →</button>` : '<p>Em preparação. O simulado será disponibilizado quando houver questões para este tema.</p>'}<p class="muted-small">Nota simples de 0 a 10, sem cálculo TRI.</p>${history.length?`<h3>Últimos resultados</h3><ul class="history-list">${history.map(item=>`<li><span>${esc(new Date(item.date).toLocaleDateString('pt-BR'))} · ${item.covered || item.total}/${item.themeTotal || items.length} subtópicos</span><strong>${item.score.toFixed(1).replace('.',',')} / 10</strong></li>`).join('')}</ul>`:''}</aside></div></div>`;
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
const simuladoSourceOrder = ['ENEM', 'UEA', 'FUVEST'];
const listagem = items => items.length < 3 ? items.join(' e ') : `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
const simuladoExamsSentence = () => listagem(simuladoMeta.sources.map(source => source.exam));
const simuladoArea = simulado => simuladoAreaMap[simulado.area];
const simuladoPath = simulado => `#simulado/${encodeURIComponent(simulado.id)}`;
const simuladoSourceSummary = simulado => simuladoSourceOrder.filter(exam => simulado.sources[exam]).map(exam => `${simulado.sources[exam]} ${exam}`).join(' + ');
const simuladoDate = iso => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const day = date.toLocaleDateString('pt-BR', {day:'2-digit', month:'2-digit'});
  const time = date.toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
  return `${day} · ${time}`;
};
function simuladoHistory() {
  const value = readJSON(simuladoResultsKey, []);
  return Array.isArray(value) ? value.filter(item => item && typeof item.simuladoId === 'string' && Number.isFinite(item.correct) && Number.isFinite(item.total)).slice(0,100) : [];
}
function formatMath(value) {
  return value
    .replace(/10\^\{([^}]+)\}\s*10[−-]?\d+/g, '10<sup>$1</sup>')
    .replace(/10\^\(([^)]+)\)/g, '10<sup>$1</sup>')
    .replace(/10\^([−-]?\d+)/g, '10<sup>$1</sup>')
    .replace(/10\s?-\s?²/g, '10<sup>−2</sup>');
}
function inlineFormat(value) {
  return formatMath(value)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])_([^_\n]+)_(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>');
}
function richText(value) {
  if (!value) return '';
  const safe = esc(String(value)).replace(/\r\n/g, '\n');
  return safe.split(/\n{2,}/).map(part => {
    const lines = part.split('\n');
    const proseLike = lines.length > 2 && lines.filter(line => line.trim().length > 45).length >= Math.ceil(lines.length * 0.6);
    let joined = lines[0] || '';
    for (let index = 1; index < lines.length; index++) {
      const previous = lines[index-1].trim();
      const line = lines[index].trim();
      // Quebras de linha de PDF no meio de frases longas não devem virar <br>.
      if (/^[a-záéíóúâêôãõç]/.test(line) && (proseLike || previous.length > 60)) joined += ' ' + line;
      else joined += '\n' + line;
    }
    return `<p>${inlineFormat(joined).replace(/\n/g, '<br>')}</p>`;
  }).join('');
}
function inlineText(value) {
  if (!value) return '';
  return inlineFormat(esc(String(value)).replace(/\s*\n+\s*/g, ' '));
}
function splitLongStatement(text) {
  const lines = text.split('\n');
  const commandStart = /^(?:(?:n[ae]ss[ea]|n[ae]st[ea]|n[ao])\s+(?:texto|crônica|conto|tirinha|charge|cartum|poema|canção|propaganda|anúncio|imagem|obra)\b|de acordo com o texto\b|segundo o texto\b|a partir do texto\b|com base no texto\b|o texto\b|a crônica\b|a tirinha\b|a charge\b|o cartum\b|o autor\b|o eu lírico\b|considerando\b|analise\b|assinale\b|qual\b|que\b|como\b|por que\b)/i;
  for (let index = lines.length - 1; index >= Math.max(0, lines.length - 5); index--) {
    const line = lines[index].trim();
    if (line.length < 20 || !commandStart.test(line)) continue;
    const before = lines.slice(0, index).join('\n').trim();
    const after = lines.slice(index).join('\n').trim();
    if (before.length >= 120 && after.length >= 20 && after.length <= 700) return [before, after];
  }
  return [text.trim(), ''];
}
function questionBodyHtml(question) {
  const context = question.context?.trim();
  const statement = question.statement?.trim();
  const contextHtml = context ? `<div class="question-context">${richText(question.context)}</div>` : '';
  if (!statement) return contextHtml;
  if (!context && question.statement.length > 200) {
    const [lead, command] = splitLongStatement(question.statement);
    if (!command) return `<div class="question-context">${richText(question.statement)}</div>`;
    return `<div class="question-context">${richText(lead)}</div><div class="question-command">${richText(command)}</div>`;
  }
  // Comandos longos sem contexto (textos de apoio da UEA/ENEM) ficam em prosa;
  // o estilo de comando é reservado a perguntas curtas ou a comandos separados.
  const command = context || question.statement.length <= 200;
  return contextHtml + `<div class="${command ? 'question-command' : 'question-context'}">${richText(question.statement)}</div>`;
}
function simuladoSourceLink(question) {
  return `Fonte: <a href="${esc(question.source.url)}" target="_blank" rel="noopener noreferrer">${esc(question.source.label)} · questão ${esc(question.source.number)}</a> <span aria-hidden="true">↗</span>`;
}
function renderSimulados() {
  const history = simuladoHistory();
  const lastBySim = new Map();
  for (const item of history) if (!lastBySim.has(item.simuladoId)) lastBySim.set(item.simuladoId, item);
  const totalQuestions = simuladoMeta.totalQuestions.toLocaleString('pt-BR');
  main.innerHTML = `<div class="page simulados-page">
    ${crumb([{label:'Início',href:'#inicio'},{label:'Simulados'}])}
    ${pageHead('BANCO DE PROVAS OFICIAIS','Simulados',`${simuladoMeta.totalSimulados} simulados de ${simuladoMeta.questionsPerSimulado} questões para treinar no ritmo da prova. Todo o conteúdo vem de provas oficiais, com a fonte em cada questão.`)}
    <section class="simulado-overview">
      <div class="simulado-stats">
        <div class="simulado-stat"><strong>${simuladoMeta.totalSimulados}</strong><span>simulados</span></div>
        <div class="simulado-stat"><strong>${totalQuestions}</strong><span>questões oficiais</span></div>
        <div class="simulado-stat"><strong>${simuladoMeta.sources.length}</strong><span>bancas e vestibulares</span></div>
        <div class="simulado-stat"><strong>${simuladoMeta.questionsPerSimulado}</strong><span>questões por prova</span></div>
      </div>
      <p class="simulado-overview-note"><strong>Sem questões inventadas.</strong> Os itens são transcritos de provas oficiais de ${listagem(simuladoMeta.sources.map(source => `${esc(source.exam)} (${esc(source.years)})`))}. Cada questão mostra a prova, o ano, a área e o número original.</p>
    </section>
    <div class="simulado-filter" role="group" aria-label="Filtrar simulados por área">
      <button type="button" data-area="todas" aria-pressed="${simuladoFilter==='todas'}">Todas <span>${simulados.length}</span></button>
      ${simuladoAreas.map(area => `<button type="button" data-area="${esc(area.id)}" aria-pressed="${simuladoFilter===area.id}">${esc(area.label)} <span>${simulados.filter(item => item.area===area.id).length}</span></button>`).join('')}
    </div>
    <div id="simuladoGrid"></div>
    <section class="simulado-history">
      <div class="section-title"><div><span class="eyebrow">SEU HISTÓRICO</span><h2>Últimos resultados</h2></div><span>${history.length ? `${history.length} ${history.length===1?'concluído':'concluídos'}` : 'Salvo neste aparelho'}</span></div>
      ${history.length ? `<ul class="simulado-history-list">${history.slice(0,8).map(item => {
        const itemSimulado = simuladosById.get(item.simuladoId);
        if (!itemSimulado) return '';
        return `<li><div><strong>${esc(itemSimulado.title)}</strong><small>${esc(simuladoDate(item.date))} · ${item.correct} acertos · ${item.wrong} erros${item.blank ? ` · ${item.blank} em branco` : ''}${item.seconds ? ` · ${formatDuration(item.seconds)}` : ''}</small></div><span class="history-score">${item.correct}/${item.total}</span><a class="text-link" href="${simuladoPath(itemSimulado)}" aria-label="Refazer ${esc(itemSimulado.title)}">Refazer →</a></li>`;
      }).join('')}</ul>` : '<p class="empty-inline">Nenhum simulado concluído ainda. Escolha um acima para começar.</p>'}
    </section>
    <p class="simulado-footnote">As quatro áreas do ENEM reúnem as 9 matérias objetivas do programa: Linguagens (Português, Literatura, Inglês e Artes), Humanas (História, Geografia, Filosofia e Sociologia), Natureza (Biologia, Química e Física) e Matemática. Os simulados da FUVEST seguem a 1ª fase da prova, com questões de todas as matérias — inclusive as provas e os simulados oficiais publicados pela própria FUVEST. Os simulados gerais misturam as três bancas numa prova de 25 questões, como um dia de prova completo. Redação não entra nos simulados objetivos porque não há gabarito de acertos e erros para uma proposta de redação.</p>
  </div>`;
  main.querySelectorAll('[data-area]').forEach(button => button.addEventListener('click', () => {
    simuladoFilter = button.dataset.area;
    main.querySelectorAll('[data-area]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.area===simuladoFilter)));
    renderSimuladoGrid(lastBySim);
  }));
  renderSimuladoGrid(lastBySim);
}
function renderSimuladoGrid(lastBySim) {
  const target = main.querySelector('#simuladoGrid');
  if (!target) return;
  const groups = simuladoFilter==='todas' ? simuladoAreas : [simuladoAreaMap[simuladoFilter]].filter(Boolean);
  target.innerHTML = groups.map(area => {
    const items = simulados.filter(item => item.area===area.id);
    return `<section class="simulado-group"><div class="section-title"><div><span class="eyebrow">${esc(area.label)}</span><h2>${esc(area.full)}</h2></div><span>${items.length} simulados</span></div><p class="simulado-group-desc">Inclui ${area.subjects.map(subject => esc(subject)).join(' · ')}. ${esc(area.description)}</p><div class="simulado-cards">${items.map(item => {
      const last = lastBySim.get(item.id);
      return `<article class="simulado-card"><div class="simulado-card-head"><span class="area-chip is-${esc(area.tone)}">${esc(area.label)}</span><span class="simulado-card-number">SIMULADO ${String(item.number).padStart(2,'0')}</span></div><h3>Simulado ${String(item.number).padStart(2,'0')}</h3><p class="simulado-card-meta">25 questões · ${esc(simuladoSourceSummary(item))}</p><p class="simulado-card-subjects">${esc(area.subjects.join(' · '))}</p><div class="simulado-card-foot"><span class="simulado-last">${last ? `Último: ${last.correct}/${last.total}${last.seconds ? ` · ${formatDuration(last.seconds)}` : ''}` : 'Ainda não feito'}</span><a class="button button-dark" href="${simuladoPath(item)}" aria-label="${last ? 'Refazer' : 'Iniciar'} ${esc(item.title)}">${last ? 'Refazer' : 'Iniciar'} <span aria-hidden="true">→</span></a></div></article>`;
    }).join('')}</div></section>`;
  }).join('');
}
function initSimulado(simulado) {
  stopSimuladoClock();
  activeSimulado = {simulado, answers:Array(simulado.questionIds.length).fill(null), index:0, finished:false, result:null, saved:false,
    timer:{enabled:false, running:false, elapsed:0, since:null}};
}
// Cronômetro opcional: só conta depois que a pessoa liga e pode ser pausado.
function simuladoElapsed(timer) {
  if (!timer?.enabled) return 0;
  return timer.elapsed + (timer.running ? Date.now() - timer.since : 0);
}
function formatClock(milliseconds) {
  const total = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(total / 3600), minutes = Math.floor(total % 3600 / 60), seconds = total % 60;
  const pad = value => String(value).padStart(2, '0');
  return hours ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`;
}
function formatDuration(seconds) {
  const total = Math.max(0, Math.round(seconds));
  const minutes = Math.round(total / 60);
  if (minutes < 1) return `${total} s`;
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60), rest = minutes % 60;
  return rest ? `${hours} h ${String(rest).padStart(2, '0')} min` : `${hours} h`;
}
function stopSimuladoClock() {
  if (simuladoClockId) { clearInterval(simuladoClockId); simuladoClockId = null; }
}
function startSimuladoClock() {
  stopSimuladoClock();
  simuladoClockId = setInterval(updateSimuladoClock, 1000);
}
function updateSimuladoClock() {
  const clock = main.querySelector('[data-timer-clock]');
  const timer = activeSimulado?.timer;
  if (!clock || !timer?.enabled) return;
  clock.textContent = formatClock(simuladoElapsed(timer));
}
function updateSimuladoTimerUI() {
  const timer = activeSimulado?.timer;
  if (!timer) return;
  const clock = main.querySelector('[data-timer-clock]');
  const toggle = main.querySelector('#timerToggle');
  const off = main.querySelector('#timerOff');
  if (clock) { clock.hidden = !timer.enabled; clock.textContent = formatClock(simuladoElapsed(timer)); clock.classList.toggle('is-paused', !timer.running); }
  if (toggle) { toggle.setAttribute('aria-pressed', String(timer.enabled)); toggle.textContent = timer.enabled ? (timer.running ? 'Pausar' : 'Retomar') : 'Iniciar cronômetro'; }
  if (off) off.hidden = !timer.enabled;
}
function freezeSimuladoTimer(state) {
  const timer = state?.timer;
  if (!timer?.enabled) return 0;
  timer.elapsed = simuladoElapsed(timer);
  timer.running = false;
  timer.since = null;
  stopSimuladoClock();
  updateSimuladoTimerUI();
  return Math.round(timer.elapsed / 1000);
}
function setSimuladoMessage(text) {
  const message = main.querySelector('#simuladoMessage');
  if (message) message.textContent = text;
}
function updateSimuladoProgress() {
  if (!activeSimulado) return;
  const state = activeSimulado;
  const answered = state.answers.filter(answer => answer !== null).length;
  const meta = main.querySelector('[data-answered]');
  if (meta) meta.textContent = `${answered} respondida${answered===1?'':'s'}`;
  const sheetCount = main.querySelector('.answer-sheet-head span');
  if (sheetCount) sheetCount.textContent = `${answered}/${state.simulado.questionIds.length}`;
  main.querySelectorAll('[data-question]').forEach(button => {
    const index = Number(button.dataset.question);
    const answer = state.answers[index];
    const current = index === state.index;
    button.classList.toggle('is-answered', answer !== null);
    button.classList.toggle('is-current', current);
    if (current) button.setAttribute('aria-current','true'); else button.removeAttribute('aria-current');
    button.setAttribute('aria-label', `Questão ${index+1}: ${answer===null ? 'em branco' : `alternativa ${answer}`}${current ? ', atual' : ''}`);
  });
}
function renderSimuladoRunner() {
  if (!activeSimulado) return;
  const state = activeSimulado;
  const simulado = state.simulado;
  const area = simuladoArea(simulado);
  const question = simuladoQuestions[simulado.questionIds[state.index]];
  const answered = state.answers.filter(answer => answer !== null).length;
  const options = question.alternatives.map(option => `<label class="simulado-option ${state.answers[state.index]===option.letter?'is-selected':''}"><input type="radio" name="simulado-answer" value="${esc(option.letter)}" ${state.answers[state.index]===option.letter?'checked':''}><span class="option-letter">${esc(option.letter)}</span><span class="option-text">${inlineText(option.text)}</span></label>`).join('');
  const sheet = simulado.questionIds.map((id, index) => {
    const answer = state.answers[index];
    const current = index === state.index;
    const label = `Questão ${index+1}: ${answer===null ? 'em branco' : `alternativa ${answer}`}${current ? ', atual' : ''}`;
    return `<button type="button" data-question="${index}" class="${answer!==null?'is-answered ':''}${current?'is-current':''}" aria-label="${esc(label)}" ${current?'aria-current="true"':''}>${index+1}</button>`;
  }).join('');
  main.innerHTML = `<div class="page simulado-run-page">
    ${crumb([{label:'Início',href:'#inicio'},{label:'Simulados',href:'#simulados'},{label:simulado.title}])}
    <header class="simulado-run-head"><div><span class="eyebrow">${esc(area.full)}</span><h1>${esc(simulado.title)}</h1><p>25 questões · ${esc(simuladoSourceSummary(simulado))} · fonte em cada questão</p></div><button type="button" class="button button-outline" id="simuladoFinishTop">Concluir</button></header>
    <div class="simulado-progress" role="progressbar" aria-label="Progresso do simulado" aria-valuemin="1" aria-valuemax="${simulado.questionIds.length}" aria-valuenow="${state.index+1}"><span style="width:${(state.index+1)/simulado.questionIds.length*100}%"></span></div>
    <div class="simulado-progress-meta"><span>Questão ${state.index+1} de ${simulado.questionIds.length}</span><span data-answered>${answered} respondida${answered===1?'':'s'}</span><div class="simulado-timer"><span class="timer-clock${state.timer.running?'':' is-paused'}" role="timer" aria-label="Tempo do simulado" data-timer-clock ${state.timer.enabled?'':'hidden'}>${formatClock(simuladoElapsed(state.timer))}</span><button type="button" class="timer-toggle" id="timerToggle" aria-pressed="${state.timer.enabled}">${state.timer.enabled ? (state.timer.running ? 'Pausar' : 'Retomar') : 'Iniciar cronômetro'}</button><button type="button" class="timer-off" id="timerOff" aria-label="Desligar cronômetro" ${state.timer.enabled?'':'hidden'}>×</button></div></div>
    <div class="simulado-layout">
      <section class="simulado-main">
        <article class="simulado-question" id="simuladoQuestion" tabindex="-1">
          <div class="question-top"><span class="question-index">QUESTÃO ${String(state.index+1).padStart(2,'0')} <small>de ${simulado.questionIds.length}</small></span><span class="source-pill">${esc(question.source.display)}</span><span class="area-pill is-${esc(area.tone)}">${esc(area.label)}</span></div>
          ${questionBodyHtml(question)}
          <fieldset class="question-options"><legend class="sr-only">Alternativas da questão ${state.index+1}</legend>${options}</fieldset>
          <p class="question-source">${simuladoSourceLink(question)}</p>
        </article>
        <div class="simulado-controls"><button type="button" class="button button-outline" id="simuladoPrev" ${state.index===0?'disabled':''}>← Anterior</button>${state.index < simulado.questionIds.length-1 ? '<button type="button" class="button button-dark" id="simuladoNext">Próxima →</button>' : '<button type="button" class="button button-dark" id="simuladoFinish">Concluir simulado</button>'}</div>
        <p class="simulado-message" id="simuladoMessage" role="status"></p>
      </section>
      <aside class="simulado-side">
        <div class="answer-sheet"><div class="answer-sheet-head"><h2>Mapa do simulado</h2><span>${answered}/${simulado.questionIds.length}</span></div><div class="answer-grid" role="group" aria-label="Ir para uma questão">${sheet}</div><div class="answer-legend"><span><i class="dot answered" aria-hidden="true"></i>Respondida</span><span><i class="dot" aria-hidden="true"></i>Em branco</span><span><i class="dot current" aria-hidden="true"></i>Atual</span></div></div>
        <div class="simulado-side-card"><span class="eyebrow">COMO FUNCIONA</span><p>Você pode deixar questões em branco e concluir quando quiser. O resultado mostra acertos, erros, questões em branco e o gabarito de cada item.</p><p class="muted-small">O cronômetro é opcional: ligue acima para marcar o tempo da tentativa. Ele fica registrado no resultado.</p><button type="button" class="button button-dark" id="simuladoFinishSide">Concluir simulado</button><a class="text-link" href="#simulados">Sair do simulado</a></div>
      </aside>
    </div>
  </div>`;
  main.querySelectorAll('input[name=simulado-answer]').forEach(input => input.addEventListener('change', () => {
    state.answers[state.index] = input.value;
    main.querySelectorAll('.simulado-option').forEach(label => label.classList.toggle('is-selected', label.querySelector('input').checked));
    updateSimuladoProgress();
  }));
  main.querySelector('#timerToggle')?.addEventListener('click', () => {
    const timer = state.timer;
    if (!timer.enabled) {
      timer.enabled = true; timer.running = true; timer.elapsed = 0; timer.since = Date.now();
      startSimuladoClock();
      setSimuladoMessage('Cronômetro ligado. O tempo fica registrado no resultado.');
    } else if (timer.running) {
      timer.elapsed = simuladoElapsed(timer); timer.running = false; timer.since = null;
      stopSimuladoClock();
      setSimuladoMessage('Cronômetro pausado.');
    } else {
      timer.running = true; timer.since = Date.now();
      startSimuladoClock();
      setSimuladoMessage('Cronômetro retomado.');
    }
    updateSimuladoTimerUI();
  });
  main.querySelector('#timerOff')?.addEventListener('click', () => {
    stopSimuladoClock();
    state.timer = {enabled:false, running:false, elapsed:0, since:null};
    updateSimuladoTimerUI();
    setSimuladoMessage('Cronômetro desligado.');
  });
  if (state.timer.enabled && state.timer.running) startSimuladoClock();
  const goToQuestion = index => {
    state.index = index;
    renderSimuladoRunner();
    requestAnimationFrame(() => {
      main.querySelector('#simuladoQuestion')?.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:'instant'});
    });
  };
  main.querySelector('#simuladoPrev')?.addEventListener('click', () => goToQuestion(state.index-1));
  main.querySelector('#simuladoNext')?.addEventListener('click', () => goToQuestion(state.index+1));
  main.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => goToQuestion(Number(button.dataset.question))));
  main.querySelector('#simuladoFinish')?.addEventListener('click', requestSimuladoFinish);
  main.querySelector('#simuladoFinishTop')?.addEventListener('click', requestSimuladoFinish);
  main.querySelector('#simuladoFinishSide')?.addEventListener('click', requestSimuladoFinish);
}
function requestSimuladoFinish() {
  if (!activeSimulado) return;
  const blanks = activeSimulado.answers.filter(answer => answer === null).length;
  if (blanks && !window.confirm(`Você deixou ${blanks} ${blanks===1?'questão em branco':'questões em branco'}. Concluir o simulado mesmo assim?`)) {
    const message = main.querySelector('#simuladoMessage');
    if (message) message.textContent = `Há ${blanks} ${blanks===1?'questão em branco':'questões em branco'}. Responda ou conclua mesmo assim.`;
    return;
  }
  finishSimulado();
}
function finishSimulado() {
  if (!activeSimulado) return;
  const state = activeSimulado;
  const simulado = state.simulado;
  const questions = simulado.questionIds.map(id => simuladoQuestions[id]);
  const seconds = freezeSimuladoTimer(state);
  let correct = 0, wrong = 0, blank = 0;
  const bySource = {};
  questions.forEach((question, index) => {
    const selected = state.answers[index];
    const exam = question.source.exam;
    if (!bySource[exam]) bySource[exam] = {correct:0, total:0};
    bySource[exam].total += 1;
    if (selected === null) blank += 1;
    else if (selected === question.answer) { correct += 1; bySource[exam].correct += 1; }
    else wrong += 1;
  });
  const result = {simuladoId:simulado.id, area:simulado.area, title:simulado.title, correct, wrong, blank, total:questions.length, bySource, seconds, date:new Date().toISOString()};
  if (!state.saved) {
    store(simuladoResultsKey, [result, ...simuladoHistory()].slice(0,100));
    state.saved = true;
  }
  state.result = result;
  state.finished = true;
  renderSimuladoResult();
  window.scrollTo({top:0,behavior:'instant'});
}
function renderSimuladoResult() {
  if (!activeSimulado?.result) return;
  const state = activeSimulado;
  const simulado = state.simulado;
  const area = simuladoArea(simulado);
  const result = state.result;
  const questions = simulado.questionIds.map(id => simuladoQuestions[id]);
  const percentage = Math.round(result.correct / result.total * 100);
  const sourceRows = simuladoSourceOrder.filter(exam => result.bySource[exam]).map(exam => {
    const data = result.bySource[exam];
    return `<div class="source-row"><span>${esc(exam)}</span><strong>${data.correct}/${data.total}</strong></div>`;
  }).join('');
  const correction = questions.map((question, index) => {
    const selected = state.answers[index];
    const status = selected===null ? 'blank' : selected===question.answer ? 'correct' : 'wrong';
    const statusLabel = status==='correct' ? 'Acertou' : status==='wrong' ? 'Errou' : 'Em branco';
    const alternatives = question.alternatives.map(option => {
      const isCorrect = option.letter===question.answer;
      const isSelected = option.letter===selected;
      return `<li class="${isCorrect?'is-correct ':''}${isSelected?'is-selected':''}"><span class="option-letter">${esc(option.letter)}</span><span class="option-text">${inlineText(option.text)}</span>${isCorrect?'<span class="gabarito-tag">Gabarito</span>':''}${isSelected&&!isCorrect?'<span class="gabarito-tag is-selected">Sua resposta</span>':''}</li>`;
    }).join('');
    return `<details class="result-question is-${status}"><summary><span class="result-question-number">${String(index+1).padStart(2,'0')}</span><span class="result-question-title">${esc(question.source.display)}</span><span class="status-chip is-${status}">${statusLabel}</span><span class="result-question-caret" aria-hidden="true">⌄</span></summary><div class="result-question-body">${questionBodyHtml(question)}<p class="result-answer-line">Sua resposta: <strong>${selected===null?'em branco':esc(selected)}</strong> · Gabarito: <strong>${esc(question.answer)}</strong></p><ul class="gabarito-list">${alternatives}</ul><p class="question-source">${simuladoSourceLink(question)}</p></div></details>`;
  }).join('');
  main.innerHTML = `<div class="page simulado-result-page">
    ${crumb([{label:'Início',href:'#inicio'},{label:'Simulados',href:'#simulados'},{label:simulado.title},{label:'Resultado'}])}
    <header class="simulado-result-head"><div><span class="eyebrow">RESULTADO · ${esc(area.full)}</span><h1>${result.correct} <small>/ ${result.total}</small></h1><p>${percentage}% de acertos · ${esc(simulado.title)}</p></div><div class="result-stats"><div class="result-stat is-correct"><strong>${result.correct}</strong><span>acertos</span></div><div class="result-stat is-wrong"><strong>${result.wrong}</strong><span>erros</span></div><div class="result-stat"><strong>${result.blank}</strong><span>em branco</span></div>${result.seconds ? `<div class="result-stat is-time"><strong>${formatDuration(result.seconds)}</strong><span>tempo</span></div>` : ''}</div></header>
    <div class="result-bar" aria-hidden="true"><span class="is-correct" style="width:${result.correct/result.total*100}%"></span><span class="is-wrong" style="width:${result.wrong/result.total*100}%"></span><span class="is-blank" style="width:${result.blank/result.total*100}%"></span></div>
    <div class="result-summary"><section><h2>Desempenho por fonte</h2><div class="source-breakdown">${sourceRows}</div><h2 style="margin-top:26px">O que este simulado cobriu</h2><p class="result-hint">${simulado.area === 'linguagens' ? `Português, Literatura, Inglês e Artes — ${simulado.mix.Linguagens || simulado.questionIds.length} questões` : Object.entries(simulado.mix).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR')).map(([subject, count]) => `${esc(subject)} ${count}`).join(' · ')}. Cada questão traz a prova, o ano e o número original; confira o gabarito oficial no link da fonte.</p></section><aside class="result-actions"><span class="eyebrow">CONTINUAR</span><p>Refaça este simulado ou escolha outro da área. Seu histórico fica salvo neste aparelho.</p><button type="button" class="button button-dark" id="simuladoRedo">Refazer simulado</button><a class="button button-outline" href="#simulados">Voltar aos simulados</a><a class="text-link" href="#simulados">Ver histórico completo →</a></aside></div>
    <h2>Correção questão a questão</h2>
    <p class="result-hint">Abra cada questão para ver sua resposta, o gabarito e a fonte. Questões em branco aparecem separadas.</p>
    <div class="result-list">${correction}</div>
  </div>`;
  main.querySelector('#simuladoRedo')?.addEventListener('click', () => {
    initSimulado(simulado);
    renderSimuladoRunner();
    window.scrollTo({top:0,behavior:'instant'});
  });
}

function navigate() {
  lessonTab='article';
  const route=parseRoute();
  if (route.view !== 'simulado') quiz=null;
  if (route.view !== 'simulado-run') { activeSimulado=null; stopSimuladoClock(); }
  document.querySelectorAll('[data-nav]').forEach(link=>{const active=route.view==='inicio'?'inicio':route.view==='checklist'?'checklist':route.view==='simulados'||route.view==='simulado-run'?'simulados':'materias';if(link.dataset.nav===active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
  if(route.view==='inicio')renderHome();
  else if(route.view==='materias'||route.view==='checklist')renderCatalog(route.view==='checklist');
  else if(route.view==='materia')renderSubject(route.subject);
  else if(route.view==='tema')renderTheme(route.subject,route.theme);
  else if(route.view==='subtopico')renderLesson(route.subject,route.theme,route.topic);
  else if(route.view==='simulados')renderSimulados();
  else if(route.view==='simulado-run') { const simulado=simuladosById.get(route.simuladoId); if(!simulado) { main.innerHTML=`<div class="page">${pageHead('NAVEGAÇÃO','Simulado não encontrado','O endereço pode estar incorreto ou o simulado pode ter mudado.')}<a href="#simulados" class="button button-dark">Ver simulados →</a></div>`; } else { if (!activeSimulado || activeSimulado.simulado.id!==simulado.id) initSimulado(simulado); if (activeSimulado.finished) renderSimuladoResult(); else renderSimuladoRunner(); } }
  else if(route.view==='simulado') { if (!quiz || quiz.subject!==route.subject || quiz.theme!==route.theme) { startQuiz(route.subject,route.theme); if(!quiz) { location.replace(themeLink(route.subject,route.theme)); return; } } else renderQuiz(); }
  else main.innerHTML=`<div class="page">${pageHead('NAVEGAÇÃO','Página não encontrada','O endereço pode estar incorreto ou o conteúdo pode ter mudado.')}<a href="#materias" class="button button-dark">Ver matérias →</a></div>`;
  document.title=route.view==='subtopico'?`${route.topic} · Trilha`:route.view==='tema'?`${route.theme.title} · Trilha`:route.view==='simulados'?'Simulados · Trilha':route.view==='simulado-run'?`${simuladosById.get(route.simuladoId)?.title || 'Simulado'} · Trilha`:'Trilha · Estudos';
  main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
}
// Preserve answers when clicking between sections; require confirmation before leaving an unfinished quiz.
document.addEventListener('click', event => {if(event.defaultPrevented)return;const link=event.target.closest('a[href^="#"]');if(!link || link.hash===location.hash || link.classList.contains('skip-link'))return;const leavingQuiz=quiz&&!quiz.finished;const leavingSimulado=activeSimulado&&!activeSimulado.finished;if(!leavingQuiz&&!leavingSimulado)return;if(!confirm('Sair do simulado? As respostas desta tentativa serão perdidas.'))event.preventDefault();});
window.addEventListener('beforeunload',event=>{if((quiz&&!quiz.finished)||(activeSimulado&&!activeSimulado.finished)){event.preventDefault();event.returnValue='';}});
document.querySelector('.skip-link').addEventListener('click', event=>{event.preventDefault();main.focus();});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click', event=>{if(link.hash===location.hash && !quiz && !activeSimulado){event.preventDefault();searchText='';navigate();}}));
document.addEventListener('visibilitychange', () => {
  const timer = activeSimulado?.timer;
  if (!document.hidden || !timer?.running) return;
  timer.elapsed = simuladoElapsed(timer); timer.running = false; timer.since = null;
  stopSimuladoClock();
  updateSimuladoTimerUI();
  setSimuladoMessage('Cronômetro pausado enquanto você esteve fora.');
});
window.addEventListener('hashchange',navigate);
window.addEventListener('storage',event=>{if(event.key===progressKey){const value=readJSON(progressKey,[]);completed.clear();if(Array.isArray(value))value.filter(item=>typeof item==='string').forEach(item=>completed.add(item));if(!quiz && !activeSimulado)navigate();}});
const installButton=document.querySelector('#installButton');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false;});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;const prompt=installPrompt;installPrompt=null;installButton.hidden=true;await prompt.prompt();await prompt.userChoice;});
window.addEventListener('appinstalled',()=>{installPrompt=null;installButton.hidden=true;});
navigate();
