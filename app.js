import { subjects, areaOrder } from './data.js';
import { studyGuides } from './study-guides.js';
import { deepDives } from './deep-dive.js';
import { assessmentBank } from './assessment-bank.js';
import { buildThemeGuide, themeVisual } from './theme-learning.js';
import { lessons } from './lessons.js';

const STORAGE_KEY = 'trilha-enem-progress-v1';
const INSTALLED_KEY = 'trilha-enem-installed-v1';
const state = { view: 'home', subjectId: null, moduleTitle: null, area: 'Todas as áreas', query: '', expanded: new Set() };
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); } catch { completed = new Set(); }
let installPrompt = null;
let quizSession = null;
let themeQuizSession = null;
let questionFilter = 'all';

// Links conferidos a páginas de vídeos reais no YouTube. As regras por tema priorizam uma aula específica; cada matéria também tem uma revisão geral como alternativa.
const VIDEO_LIBRARY = {
  matematica: [
    { match: /porcent|percent/i, id: 'Qan3ltbPJ-U', title: 'Porcentagens Matemática ENEM — Aula de Revisão', creator: 'Professor Henry · Yes Matemática', url: 'https://www.youtube.com/watch?v=Qan3ltbPJ-U' },
    { id: 'ZhinYiA6TEw', title: 'Toda a Matemática do ENEM — Curso Completo', creator: 'Universo Narrado', url: 'https://www.youtube.com/watch?v=ZhinYiA6TEw' }
  ],
  fisica: [
    { match: /ondulatória|ondas|acústica/i, id: 'QBIJohqiYr0', title: 'Mega Revisão de Física para o ENEM — Ondulatória', creator: 'Professor Boaro', url: 'https://www.youtube.com/watch?v=QBIJohqiYr0' },
    { match: /termo|calor|gases/i, id: 'EaeVZ1Mm06s', title: 'Mega Revisão de Física para o ENEM — Termologia', creator: 'Professor Boaro', url: 'https://www.youtube.com/watch?v=EaeVZ1Mm06s' },
    { id: 'Sp5Mv4K21fY', title: 'Revisão de Física para o ENEM', creator: 'Professor Flávio', url: 'https://www.youtube.com/watch?v=Sp5Mv4K21fY' }
  ],
  quimica: [
    { match: /orgânica|orgânico|polímero|biomolécula/i, id: 'TZVMgkG0Osk', title: 'Química — Revisão Mágica para o ENEM', creator: 'Aula de revisão', url: 'https://www.youtube.com/watch?v=TZVMgkG0Osk' },
    { id: 'cGpSJY4DU-s', title: 'Aulão de Revisão ENEM — Química Geral 1', creator: 'Aula de revisão', url: 'https://www.youtube.com/watch?v=cGpSJY4DU-s' }
  ],
  biologia: [
    { id: 'A1J7LLhNqCc', title: 'Aulão de Revisão — Biologia para o ENEM', creator: 'Trio de professores · Revisão ENEM 2026', url: 'https://www.youtube.com/watch?v=A1J7LLhNqCc' }
  ],
  historia: [
    { match: /brasil/i, id: 'aZMngdNUm0Y', title: 'Revisão de História para o ENEM — Aula 1 de 3', creator: 'Suzana Luz e Raphael Leão', url: 'https://www.youtube.com/watch?v=aZMngdNUm0Y' },
    { id: 'Ap4VmtDkx7s', title: 'História ENEM — Revisão de História Geral', creator: 'Professor Pedro Alexandre', url: 'https://www.youtube.com/watch?v=Ap4VmtDkx7s' }
  ],
  geografia: [
    { match: /cartografia|mapa|fusos|coordenadas/i, id: 'y_VEMvg5Ne0', title: 'Revisão Animada de Cartografia para o ENEM', creator: 'Professor Silvester', url: 'https://www.youtube.com/watch?v=y_VEMvg5Ne0' },
    { id: 'CpgPlv0-LQw', title: 'Revisão de Geografia — ENEM e Vestibulares', creator: 'GabaritaGeo', url: 'https://www.youtube.com/watch?v=CpgPlv0-LQw' }
  ],
  filosofia: [
    { id: 'Ry4sNyM1iw0', title: 'Aulão de Revisão de Filosofia e Sociologia para o ENEM', creator: 'Professor Helton Romualdo', url: 'https://www.youtube.com/watch?v=Ry4sNyM1iw0' }
  ],
  sociologia: [
    { id: 'Ry4sNyM1iw0', title: 'Aulão de Revisão de Filosofia e Sociologia para o ENEM', creator: 'Professor Helton Romualdo', url: 'https://www.youtube.com/watch?v=Ry4sNyM1iw0' }
  ],
  linguagens: [
    { match: /literatura|poético|poema/i, id: 'PB0gTwiFxXw', title: 'Revisão ENEM — Literatura: Interpretação de Poemas', creator: 'Professora Marina Rocha', url: 'https://www.youtube.com/watch?v=PB0gTwiFxXw' },
    { match: /interpretação|semântica|coesão|coerência/i, id: 'BaJEF6W3Pcc', title: 'Interpretação de Texto — Questão do ENEM', creator: 'Professora Alice', url: 'https://www.youtube.com/watch?v=BaJEF6W3Pcc' },
    { id: 'jmYeozl9cmU', title: 'Revisão Completa de Linguagens do ENEM', creator: 'Aula de revisão', url: 'https://www.youtube.com/watch?v=jmYeozl9cmU' }
  ],
  redacao: [
    { match: /competência|norma culta/i, id: 'clp0hlgef7I', title: 'Redação ENEM — Como Melhorar a Nota nas Competências', creator: 'Aula de redação', url: 'https://www.youtube.com/watch?v=clp0hlgef7I' },
    { id: 'zsm7mbsYnAo', title: 'Como Fazer uma Boa Redação ENEM — Passo a Passo', creator: 'Profinho', url: 'https://www.youtube.com/watch?v=zsm7mbsYnAo' }
  ]
};

const $ = (selector) => document.querySelector(selector);
const moduleTotal = subjects.reduce((sum, subject) => sum + subject.modules.length, 0);
const topicTotal = subjects.reduce((sum, subject) => sum + subject.modules.reduce((n, item) => n + item.topics.length, 0), 0);
const topicKey = (subject, moduleName, topic) => `${subject.id}::${moduleName}::${topic}`;
const currentSubject = () => subjects.find((subject) => subject.id === state.subjectId) || null;
const subjectsInArea = () => state.area === 'Todas as áreas' ? subjects : subjects.filter((subject) => subject.area === state.area);
const esc = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const normalize = (text) => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
const countSubjectDone = (subject) => subject.modules.reduce((sum, item) => sum + item.topics.filter((topic) => completed.has(topicKey(subject, item.title, topic))).length, 0);
const countSubjectTopics = (subject) => subject.modules.reduce((sum, item) => sum + item.topics.length, 0);
const percent = (done, total) => total ? Math.round((done / total) * 100) : 0;

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed])); } catch { /* o progresso da sessão continua disponível */ }
  renderProgress();
}
function renderProgress() {
  const done = completed.size, overall = percent(done, topicTotal);
  $('#heroPercent').innerHTML = `${overall}<span>%</span>`;
  const rawProgress = document.querySelector('#rawProgress');
  if (rawProgress) rawProgress.textContent = `PROGRESSO GERAL | ${String(done).padStart(3, '0')}/${String(topicTotal).padStart(3, '0')} | ${(done / topicTotal * 100).toFixed(1)}%`;
  $('#heroProgress').style.width = `${overall}%`;
  if ($('#completedStat')) $('#completedStat').innerHTML = `${done} <small>/ ${topicTotal}</small>`;
  if ($('#subjectStat')) $('#subjectStat').innerHTML = `${subjects.length} <small>matérias</small>`;
  document.querySelectorAll('[data-subject-progress]').forEach((el) => {
    const item = subjects.find((candidate) => candidate.id === el.dataset.subjectProgress);
    if (item) el.textContent = `${percent(countSubjectDone(item), countSubjectTopics(item))}%`;
  });
}
function renderNav() {
  const nav = $('#subjectNav');
  $('#sideSubjectCount').textContent = String(subjects.length).padStart(2, '0');
  nav.innerHTML = areaOrder.map((area) => {
    const items = subjects.filter((subject) => subject.area === area);
    if (!items.length) return '';
    const label = area === 'Matemática e suas tecnologias' ? 'MATEMÁTICA' : area === 'Ciências da natureza e suas tecnologias' ? 'CIÊNCIAS DA NATUREZA' : area === 'Ciências humanas e suas tecnologias' ? 'CIÊNCIAS HUMANAS' : area === 'Linguagens, códigos e suas tecnologias' ? 'LINGUAGENS' : area.toUpperCase();
    return `<div class="nav-area-label">${label}</div>${items.map((subject) => `<button class="subject-nav-item ${state.subjectId === subject.id ? 'selected' : ''}" type="button" data-select-subject="${subject.id}"><span class="nav-subject-icon tone-${subject.tone}">${subject.icon}</span><span>${esc(subject.name)}</span><span class="nav-progress" data-subject-progress="${subject.id}">0%</span></button>`).join('')}`;
  }).join('');
  nav.querySelectorAll('[data-select-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.selectSubject, 'studies')));
  $('#homeNav').classList.toggle('active', state.view === 'home');
  $('#studiesNav').classList.toggle('active', ['studies','study','theme','lesson'].includes(state.view));
  $('#checklistNav').classList.toggle('active', state.view === 'checklist');
}
function renderAreas() {
  const labels = ['Todas as áreas', ...areaOrder];
  $('#areaFilters').innerHTML = labels.map((area) => `<button type="button" class="area-chip ${state.area === area ? 'active' : ''}" data-area="${esc(area)}">${area === 'Todas as áreas' ? 'Tudo' : area === 'Matemática e suas tecnologias' ? 'Matemática' : area === 'Ciências da natureza e suas tecnologias' ? 'Natureza' : area === 'Ciências humanas e suas tecnologias' ? 'Humanas' : area === 'Linguagens, códigos e suas tecnologias' ? 'Linguagens' : 'Redação'}</button>`).join('');
  $('#areaFilters').querySelectorAll('[data-area]').forEach((button) => button.addEventListener('click', () => {
    state.area = button.dataset.area;
    if (state.subjectId && state.area !== 'Todas as áreas' && currentSubject()?.area !== state.area) state.subjectId = null;
    render();
  }));
}
function subjectCard(subject) {
  const total = countSubjectTopics(subject), done = countSubjectDone(subject);
  return `<button class="subject-card" type="button" data-open-subject="${subject.id}" aria-label="Acessar ${esc(subject.name)}">
    <span class="subject-index">${String(subjects.indexOf(subject) + 1).padStart(2, '0')}</span>
    <span class="subject-card-copy"><strong>${esc(subject.name)}</strong></span>
    <span class="subject-card-meta">${subject.modules.length} temas / ${total} conteúdos</span>
    <span class="subject-card-progress">${done}/${total}</span>
    <span class="subject-card-arrow">ACESSAR &gt;</span>
  </button>`;
}
function renderOverview(subject = null) {
  const overview = $('#subjectOverview');
  if (!subject) {
    const matches = subjectsInArea();
    overview.className = 'subject-overview subject-grid-overview';
    overview.innerHTML = `<div class="overview-title"><span>${matches.length} ${matches.length === 1 ? 'matéria' : 'matérias'} disponíveis</span><small>${state.view === 'checklist' ? 'Selecione para ver o checklist.' : 'ÍNDICE DE MATÉRIAS · SELECIONE UMA LINHA PARA ACESSAR'}</small></div><div class="subject-card-grid">${matches.map(subjectCard).join('')}</div>`;
    overview.querySelectorAll('[data-open-subject]').forEach((button) => button.addEventListener('click', () => {
      const view = state.view === 'checklist' ? 'checklist' : 'studies';
      selectSubject(button.dataset.openSubject, view);
    }));
    return;
  }
  const done = countSubjectDone(subject), total = countSubjectTopics(subject);
  overview.className = 'subject-overview selected-overview';
  overview.innerHTML = `<img class="selected-subject-cover" src="/covers/${subject.id}.jpg" alt="Capa ilustrada da matéria ${esc(subject.name)}" /><div class="selected-subject-copy"><span class="subject-area">${esc(subject.area)}</span><h3>${esc(subject.name)}</h3><p>${esc(subject.description)}</p></div><div class="selected-subject-progress"><strong>${percent(done, total)}<small>%</small></strong><span>${done} de ${total} conteúdos</span><div class="mini-progress"><i style="width:${percent(done, total)}%"></i></div></div><button class="guide-mode-button" type="button" data-open-guide="${subject.id}">Ver temas ↗</button>`;
  overview.querySelector('[data-open-guide]')?.addEventListener('click', () => selectSubject(subject.id, 'studies'));
}
function filterModules(subject, query) {
  const normalized = normalize(query.trim());
  const subjectHit = normalize(`${subject.name} ${subject.area}`).includes(normalized);
  return subject.modules.map((item) => {
    const moduleHit = normalize(item.title).includes(normalized);
    const topics = !normalized || subjectHit || moduleHit ? item.topics : item.topics.filter((topic) => normalize(topic).includes(normalized));
    return { ...item, visibleTopics: topics };
  }).filter((item) => item.visibleTopics.length);
}
function selectedVideo(subject, moduleName, topic) {
  const list = VIDEO_LIBRARY[subject.id] || [];
  const combined = `${moduleName} ${topic}`;
  return list.find((video) => video.match?.test(combined)) || list.find((video) => !video.match) || list[0];
}
function topicMarkup(subject, item, topic) {
  const key = topicKey(subject, item.title, topic), checked = completed.has(key);
  return `<div class="topic-row ${checked ? 'completed' : ''}"><label class="topic-check"><input type="checkbox" data-topic-key="${esc(key)}" ${checked ? 'checked' : ''} /><span class="custom-check" aria-hidden="true">✓</span><span class="topic-name">${esc(topic)}</span></label><button class="video-link" type="button" data-open-lesson="${esc(topic)}" data-lesson-subject="${esc(subject.id)}" data-lesson-module="${esc(item.title)}">${lessons[key] ? 'Abrir aula →' : 'Em preparação →'}</button></div>`;
}
function moduleMarkup(subject, item, index, forceOpen) {
  const keys = item.visibleTopics.map((topic) => topicKey(subject, item.title, topic));
  const done = keys.filter((key) => completed.has(key)).length, total = keys.length;
  const id = `${subject.id}-${index}`;
  const open = forceOpen || state.expanded.has(`${subject.id}::${item.title}`);
  return `<article class="module-card ${open ? 'is-open' : ''}" data-module="${esc(item.title)}"><button class="module-head" type="button" aria-expanded="${open}" aria-controls="${id}"><span class="module-chevron">⌄</span><span class="module-title-wrap"><strong>${esc(item.title)}</strong><small>${total} ${total === 1 ? 'conteúdo' : 'conteúdos'}</small></span><span class="module-completion">${done}/${total}</span><span class="module-progress"><i style="width:${percent(done, total)}%"></i></span></button><div class="module-body" id="${id}" ${open ? '' : 'hidden'}><button class="module-study-link" type="button" data-open-theme="${subject.id}" data-theme-module="${esc(item.title)}">Abrir página completa deste tema ↗</button>${item.visibleTopics.map((topic) => topicMarkup(subject, item, topic)).join('')}</div></article>`;
}
function modelMarkup(kind) {
  const model = {
    cube: '<div class="cube-faces"><span class="cube-face face-front"></span><span class="cube-face face-back"></span><span class="cube-face face-right"></span><span class="cube-face face-left"></span><span class="cube-face face-top"></span><span class="cube-face face-bottom"></span></div>',
    wave: '<div class="wave-model"><span class="wave-axis axis-x">distância</span><span class="wave-axis axis-y">amplitude</span><svg viewBox="0 0 320 150" aria-hidden="true"><path class="wave-back" d="M10 80 C35 20 60 20 85 80 S135 140 160 80 210 20 235 80 285 140 310 80"/><path class="wave-front" d="M10 76 C35 16 60 16 85 76 S135 136 160 76 210 16 235 76 285 136 310 76"/></svg></div>',
    molecule: '<div class="molecule-model"><i class="bond bond-a"></i><i class="bond bond-b"></i><i class="bond bond-c"></i><i class="atom atom-center"></i><i class="atom atom-top"></i><i class="atom atom-left"></i><i class="atom atom-right"></i><i class="atom atom-lower"></i></div>',
    cell: '<div class="cell-model"><i class="cell-membrane"></i><i class="cell-nucleus"></i><i class="cell-organelle organelle-one"></i><i class="cell-organelle organelle-two"></i><i class="cell-organelle organelle-three"></i><i class="cell-organelle organelle-four"></i></div>',
    timeline: '<div class="timeline-model"><i class="timeline-axis"></i><i class="timeline-node node-one"></i><i class="timeline-node node-two"></i><i class="timeline-node node-three"></i><i class="timeline-node node-four"></i><span class="timeline-tag tag-one">processo</span><span class="timeline-tag tag-two">contexto</span></div>',
    globe: '<div class="globe-model"><i class="globe-line longitude-one"></i><i class="globe-line longitude-two"></i><i class="globe-line latitude-one"></i><i class="globe-line latitude-two"></i><i class="globe-marker"></i></div>',
    cave: '<div class="cave-model"><i class="cave-wall"></i><i class="cave-opening"></i><i class="cave-light"></i><i class="cave-person"></i><i class="cave-shadow"></i></div>',
    network: '<div class="network-model"><i class="network-edge edge-one"></i><i class="network-edge edge-two"></i><i class="network-edge edge-three"></i><i class="network-edge edge-four"></i><i class="network-edge edge-five"></i><i class="network-node net-one"></i><i class="network-node net-two"></i><i class="network-node net-three"></i><i class="network-node net-four"></i><i class="network-node net-five"></i></div>',
    book: '<div class="book-model"><i class="book-page page-back"></i><i class="book-page page-mid"></i><i class="book-page page-front"></i><span class="book-spine"></span></div>',
    essay: '<div class="essay-model"><i class="essay-block block-one"></i><i class="essay-block block-two"></i><i class="essay-block block-three"></i><i class="essay-block block-four"></i><span class="essay-label label-one">TESE</span><span class="essay-label label-two">ARGUMENTO</span><span class="essay-label label-three">SÍNTESE</span></div>'
  };
  return `<div class="model-object model-${kind}" aria-hidden="true">${model[kind] || model.cube}</div>`;
}
function setGuideTab(tab) {
  const tabs = [...document.querySelectorAll('[data-guide-tab]')];
  const panels = { review: '#guidePanelReview', deep: '#guidePanelDeep', questions: '#guidePanelQuestions', simulate: '#guidePanelSimulate' };
  if (!panels[tab]) return;
  tabs.forEach((button) => {
    const selected = button.dataset.guideTab === tab;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  Object.entries(panels).forEach(([key, selector]) => { $(selector).hidden = key !== tab; });
}
function renderStudyGuide(subject) {
  const guide = studyGuides[subject.id];
  if (!guide) return;
  const topicCount = countSubjectTopics(subject);
  $('#guideHero').innerHTML = `<img class="guide-cover" src="/covers/${subject.id}.jpg" alt="" /><div class="guide-hero-copy"><span class="subject-area">${esc(subject.area)}</span><h1>${esc(subject.name)}</h1><p>${esc(subject.description)}</p><div class="guide-facts"><span>${subject.modules.length} módulos</span><span>${topicCount} conteúdos</span><span>Material de estudo</span></div></div>`;
  $('#guideOverviewText').textContent = guide.overview;
  $('#guideConcepts').innerHTML = guide.concepts.map((concept, index) => `<article class="concept-card"><span class="concept-index">0${index + 1}</span><h3>${esc(concept.title)}</h3><p>${esc(concept.text)}</p></article>`).join('');
  $('#guideExample').innerHTML = `<strong>Aplicação</strong><p>${esc(guide.example)}</p>`;
  $('#modelTitle').textContent = guide.model.title;
  $('#modelStage').innerHTML = modelMarkup(guide.model.kind);
  $('#modelCaption').textContent = `${guide.model.text} Arraste o controle para girar a representação.`;
  $('#modelRotation').value = '-20';
  $('#modelRotation').oninput = (event) => $('#modelStage').style.setProperty('--spin', `${event.target.value}deg`);
  $('#guideModuleCount').textContent = String(topicCount).padStart(3, '0');
  $('#guideOutlineSubtitle').textContent = `${subject.modules.length} módulos · ${topicCount} conteúdos do checklist. Abra um módulo para consultar os subtópicos e as aulas.`;
  const moduleList = $('#guideModuleList');
  moduleList.innerHTML = subject.modules.map((item, index) => moduleMarkup(subject, { ...item, visibleTopics: item.topics }, index, false)).join('');
  bindModuleInteractions(moduleList, subject);
  renderDeepDive(subject);
  renderQuestionBank(subject);
  renderAssessmentOptions(subject);
  setGuideTab('review');
}
function renderDeepDive(subject) {
  const lessons = deepDives[subject.id] || [];
  $('#deepDiveContent').innerHTML = lessons.map((lesson, index) => `<article class="deep-dive-card"><span class="concept-index">AULA 0${index + 1}</span><h3>${esc(lesson.title)}</h3><p>${esc(lesson.body)}</p><ol>${lesson.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol></article>`).join('');
}
function renderQuestionBank(subject) {
  const questions = assessmentBank[subject.id] || [];
  const filterNames = [['all','Todas'],['enem','Contextualizadas'],['advanced','Avançadas']];
  $('#questionBankSummary').textContent = questions.length ? `${questions.length} questões autorais com feedback e resolução.` : 'Ainda não há questões cadastradas para esta matéria.';
  $('#questionFilters').innerHTML = questions.length ? filterNames.map(([id,label]) => `<button type="button" class="question-filter ${questionFilter===id?'active':''}" data-question-filter="${id}">${label}</button>`).join('') : '';
  $('#questionBankEmpty').hidden = Boolean(questions.length);
  $('#questionList').innerHTML = questions.map((question,index) => `<article class="bank-question" data-bank-question="${question.kind}" ${questionFilter!=='all'&&questionFilter!==question.kind?'hidden':''}><div class="bank-question-meta"><span>${question.label}</span><span>${esc(question.topic)}</span></div><h3>${index+1}. ${esc(question.question)}</h3><fieldset><legend>Selecione uma alternativa</legend>${question.options.map((option,opt) => `<label class="bank-option"><input type="radio" name="bank-${question.id}" value="${opt}" /><span class="option-letter">${String.fromCharCode(65+opt)}</span><span>${esc(option)}</span></label>`).join('')}</fieldset><button class="bank-check-button" type="button" data-bank-check="${question.id}">Conferir resposta</button><div class="bank-feedback" id="feedback-${question.id}" hidden></div></article>`).join('');
  $('#questionFilters').querySelectorAll('[data-question-filter]').forEach((button) => button.addEventListener('click', () => {
    questionFilter = button.dataset.questionFilter;
    $('#questionFilters').querySelectorAll('[data-question-filter]').forEach((item) => item.classList.toggle('active', item === button));
    $('#questionList').querySelectorAll('[data-bank-question]').forEach((card) => { card.hidden = questionFilter !== 'all' && card.dataset.bankQuestion !== questionFilter; });
  }));
  $('#questionList').querySelectorAll('[data-bank-check]').forEach((button) => button.addEventListener('click', () => {
    const question = questions.find((item) => item.id === button.dataset.bankCheck);
    const selected = $('#questionList').querySelector(`input[name="bank-${question.id}"]:checked`);
    const feedback = $(`#feedback-${question.id}`);
    if (!selected) { feedback.hidden = false; feedback.className = 'bank-feedback unanswered'; feedback.textContent = 'Selecione uma alternativa antes de conferir.'; return; }
    const correct = Number(selected.value) === question.answer;
    feedback.hidden = false; feedback.className = `bank-feedback ${correct ? 'correct' : 'incorrect'}`;
    feedback.innerHTML = `<strong>${correct ? 'Resposta correta.' : `Resposta incorreta. Alternativa correta: ${String.fromCharCode(65+question.answer)}.`}</strong><p>${esc(question.explanation)}</p><ol>${question.solution.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>`;
    button.disabled = true; button.textContent = 'Resposta conferida';
    $('#questionList').querySelectorAll(`input[name="bank-${question.id}"]`).forEach((input) => { input.disabled = true; });
  }));
}
function readQuizHistory() {
  try { return JSON.parse(localStorage.getItem('trilha-assessment-history-v1') || '[]'); } catch { return []; }
}
function renderAssessmentOptions(subject) {
  const questions = assessmentBank[subject.id] || [];
  const start = $('#assessmentStart');
  start.hidden = false; $('#quizRun').hidden = true; $('#quizResult').hidden = true;
  $('#quizMode').disabled = questions.length === 0; $('#startQuiz').disabled = questions.length === 0;
  $('#assessmentAvailability').textContent = questions.length ? `${questions.length} questões disponíveis: ${questions.filter(q=>q.kind==='enem').length} contextualizadas e ${questions.filter(q=>q.kind==='advanced').length} avançadas.` : 'Simulado desta matéria em preparação. O banco atual cobre Matemática, Física, Química, Biologia, História e Geografia.';
  const history = readQuizHistory().filter((item) => item.subjectId === subject.id).slice(0,5);
  $('#quizHistory').innerHTML = history.length ? `<h3>Últimas avaliações</h3>${history.map((item) => `<div class="history-row"><span>${esc(item.modeLabel)} · ${new Date(item.date).toLocaleDateString('pt-BR')}</span><strong>${item.correct}/${item.total} · ${item.score}%</strong></div>`).join('')}` : '';
}
function beginAssessment(subjectId, mode) {
  const source = assessmentBank[subjectId] || [];
  const questions = source.filter((question) => mode === 'mixed' || question.kind === mode);
  if (!questions.length) return;
  const labels = { mixed:'Simulado completo', enem:'Questões contextualizadas', advanced:'Vestibular avançado' };
  quizSession = { subjectId, mode, modeLabel:labels[mode], questions, answers:Array(questions.length).fill(null), index:0, startedAt:Date.now() };
  $('#assessmentStart').hidden = true; $('#quizResult').hidden = true; $('#quizRun').hidden = false;
  renderQuizQuestion();
}
function renderQuizQuestion() {
  if (!quizSession) return;
  const { questions, answers, index } = quizSession, question = questions[index];
  $('#quizPosition').textContent = `Questão ${index+1} de ${questions.length} · ${question.label}`;
  const answered = answers.filter((answer) => answer !== null).length;
  $('#quizAnswered').textContent = `${answered} respondidas`;
  $('#quizProgress').style.width = `${Math.round((index+1)/questions.length*100)}%`;
  $('#quizQuestion').innerHTML = `<div class="bank-question-meta"><span>${question.label}</span><span>${esc(question.topic)}</span></div><h2>${esc(question.question)}</h2><fieldset><legend>Selecione uma alternativa</legend>${question.options.map((option,opt)=>`<label class="bank-option"><input type="radio" name="quiz-answer" value="${opt}" ${answers[index]===opt?'checked':''}/><span class="option-letter">${String.fromCharCode(65+opt)}</span><span>${esc(option)}</span></label>`).join('')}</fieldset>`;
  $('#quizQuestion').querySelectorAll('input[name="quiz-answer"]').forEach((input) => input.addEventListener('change', () => {
    quizSession.answers[index] = Number(input.value);
    const count = quizSession.answers.filter((answer) => answer !== null).length;
    $('#quizAnswered').textContent = `${count} respondidas`;
  }));
  $('#quizPrevious').hidden = index === 0;
  $('#quizNext').hidden = index === questions.length-1;
  $('#quizFinish').hidden = index !== questions.length-1;
}
function finishAssessment() {
  if (!quizSession) return;
  const session = quizSession;
  const correct = session.questions.reduce((n,question,index) => n + (session.answers[index]===question.answer?1:0),0);
  const score = Math.round(correct/session.questions.length*100);
  const seconds = Math.max(0,Math.round((Date.now()-session.startedAt)/1000));
  const result = {subjectId:session.subjectId,modeLabel:session.modeLabel,correct,total:session.questions.length,score,date:new Date().toISOString(),seconds};
  const history = readQuizHistory(); history.unshift(result);
  try { localStorage.setItem('trilha-assessment-history-v1',JSON.stringify(history.slice(0,50))); } catch { /* a avaliação atual segue visível */ }
  const breakdown = new Map();
  session.questions.forEach((question,index)=>{const entry=breakdown.get(question.topic)||{correct:0,total:0};entry.total++;if(session.answers[index]===question.answer)entry.correct++;breakdown.set(question.topic,entry);});
  const review = session.questions.map((question,index)=>{
    const selected=session.answers[index],isCorrect=selected===question.answer;
    const response=selected===null?'Sem resposta':`${String.fromCharCode(65+selected)} · ${question.options[selected]}`;
    return `<article class="result-question ${isCorrect?'answer-correct':'answer-incorrect'}"><div class="bank-question-meta"><span>Questão ${index+1} · ${question.label}</span><span>${esc(question.topic)}</span></div><h3>${esc(question.question)}</h3><p><strong>Sua resposta:</strong> ${esc(response)}</p><p><strong>Gabarito:</strong> ${String.fromCharCode(65+question.answer)} · ${esc(question.options[question.answer])}</p><p>${esc(question.explanation)}</p><ol>${question.solution.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></article>`;
  }).join('');
  $('#quizRun').hidden=true;$('#assessmentStart').hidden=true;$('#quizResult').hidden=false;
  $('#quizResult').innerHTML=`<header class="result-summary"><div><span class="guide-section-label">RESULTADO · ${esc(session.modeLabel.toUpperCase())}</span><h2>${correct} de ${session.questions.length} corretas</h2><p>${score}% · ${Math.floor(seconds/60)} min ${seconds%60} s</p></div><div class="result-score">${score}<small>%</small></div></header><section class="result-breakdown"><h3>Desempenho por tema</h3>${[...breakdown].map(([topic,item])=>`<div class="breakdown-row"><span>${esc(topic)}</span><strong>${item.correct}/${item.total}</strong><i><b style="width:${percent(item.correct,item.total)}%"></b></i></div>`).join('')}</section><div class="result-review"><h3>Correção comentada</h3>${review}</div><div class="result-actions"><button type="button" class="primary-button" id="repeatQuiz">Refazer avaliação</button><button type="button" class="guide-toolbar-button" id="resultToBank">Abrir banco de questões</button></div>`;
  $('#repeatQuiz').addEventListener('click',()=>beginAssessment(session.subjectId,session.mode));
  $('#resultToBank').addEventListener('click',()=>setGuideTab('questions'));
}
function bindModuleInteractions(moduleList, active = currentSubject()) {
  moduleList.querySelectorAll('.module-head').forEach((button) => button.addEventListener('click', () => {
    const article = button.closest('.module-card'), body = article.querySelector('.module-body'), nowOpen = body.hidden;
    body.hidden = !nowOpen; article.classList.toggle('is-open', nowOpen); button.setAttribute('aria-expanded', String(nowOpen));
    const subject = active || subjects.find((item) => article.querySelector(`[data-topic-key^="${item.id}::"]`));
    if (subject) { const key = `${subject.id}::${article.dataset.module}`; nowOpen ? state.expanded.add(key) : state.expanded.delete(key); }
  }));
  moduleList.querySelectorAll('[data-topic-key]').forEach((input) => input.addEventListener('change', () => {
    if (input.checked) completed.add(input.dataset.topicKey); else completed.delete(input.dataset.topicKey);
    save();
    const subject = subjects.find((item) => input.dataset.topicKey.startsWith(`${item.id}::`));
    const article = input.closest('.module-card'), boxes = [...article.querySelectorAll('[data-topic-key]')], done = boxes.filter((box) => box.checked).length;
    article.querySelector('.module-completion').textContent = `${done}/${boxes.length}`;
    article.querySelector('.module-progress i').style.width = `${percent(done, boxes.length)}%`;
    renderOverview(currentSubject());
    if (!state.query && $('#resultsBar')) $('#resultsBar').innerHTML = `<span>${subject.modules.length} temas nesta matéria</span><span class="results-hint">${countSubjectDone(subject)} conteúdos concluídos</span>`;
    input.closest('.topic-row').classList.toggle('completed', input.checked);
  }));
  moduleList.querySelectorAll('[data-open-lesson]').forEach((button) => button.addEventListener('click', () => openLesson(button.dataset.lessonSubject, button.dataset.lessonModule, button.dataset.openLesson)));
  moduleList.querySelectorAll('[data-watch-subject]').forEach((button) => button.addEventListener('click', () => openVideo(button.dataset.watchSubject, button.dataset.watchModule, button.dataset.watchTopic)));
  moduleList.querySelectorAll('[data-open-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.openSubject, 'studies')));
}
function openVideo(subjectId, moduleName, topic) {
  const subject = subjects.find((item) => item.id === subjectId);
  const video = selectedVideo(subject, moduleName, topic);
  if (!video) return;
  $('#videoTitle').textContent = video.title;
  $('#videoContext').textContent = `Conteúdo: ${topic} · ${subject.name}`;
  $('#videoSource').textContent = `Vídeo do YouTube · ${video.creator}`;
  $('#videoFrame').src = `https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1`;
  $('#youtubeFallback').href = video.url;
  $('#videoDialog').showModal();
}
function themeCardMarkup(subject, item, matchingTopics = item.topics.length) {
  const index = subject.modules.indexOf(item) + 1;
  const done = item.topics.filter((topic) => completed.has(topicKey(subject, item.title, topic))).length;
  return `<article class="theme-index-card"><div class="theme-index-card-top"><span>${esc(subject.name)}</span><span>${String(index).padStart(2,'0')}</span></div><h3>${esc(item.title)}</h3><div class="theme-index-meta"><span>${item.topics.length} subtópicos</span><span>${done} estudados</span>${matchingTopics<item.topics.length?`<span>${matchingTopics} correspondências</span>`:''}</div><button type="button" data-open-theme="${subject.id}" data-theme-module="${esc(item.title)}">Ver subtópicos <span aria-hidden="true">→</span></button></article>`;
}
function openTheme(subjectId, moduleTitle, push = true) {
  const subject = subjects.find((item) => item.id === subjectId);
  if (!subject || !subject.modules.some((item) => item.title === moduleTitle)) { if (!push) { state.view = 'home'; state.subjectId = null; render(); } return; }
  state.subjectId = subject.id; state.moduleTitle = moduleTitle; state.view = 'theme'; state.area = 'Todas as áreas'; state.query = '';
  $('#searchInput').value = '';
  if (push) history.pushState({ theme: true }, '', `#tema/${subject.id}/${encodeURIComponent(moduleTitle)}`);
  render();
  $('#themePage').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function renderThemeQuizQuestion() {
  if (!themeQuizSession) return;
  const session=themeQuizSession,question=session.questions[session.index];
  $('#themeQuizPosition').textContent=`Questão ${session.index+1} de ${session.questions.length} · ${question.label}`;
  $('#themeQuizAnswered').textContent=`${session.answers.filter((answer)=>answer!==null).length} respondidas`;
  $('#themeQuizProgress').style.width=`${Math.round((session.index+1)/session.questions.length*100)}%`;
  $('#themeQuizQuestion').innerHTML=`<h3>${esc(question.question)}</h3><fieldset><legend>Escolha uma alternativa</legend>${question.options.map((option,i)=>`<label class="bank-option"><input type="radio" name="theme-assessment-answer" value="${i}" ${session.answers[session.index]===i?'checked':''}/><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${esc(option)}</span></label>`).join('')}</fieldset>`;
  $('#themeQuizQuestion').querySelectorAll('input[name="theme-assessment-answer"]').forEach((input)=>input.addEventListener('change',()=>{
    session.answers[session.index]=Number(input.value);
    $('#themeQuizAnswered').textContent=`${session.answers.filter((answer)=>answer!==null).length} respondidas`;
  }));
  $('#themeQuizPrevious').hidden=session.index===0;
  $('#themeQuizNext').hidden=session.index===session.questions.length-1;
  $('#themeQuizFinish').hidden=session.index!==session.questions.length-1;
}
function finishThemeQuiz() {
  if(!themeQuizSession)return;
  const session=themeQuizSession,correct=session.questions.reduce((sum,question,i)=>sum+(session.answers[i]===question.answer?1:0),0),score=Math.round(correct/session.questions.length*100),seconds=Math.max(0,Math.round((Date.now()-session.startedAt)/1000));
  const result={subjectId:session.subjectId,themeTitle:session.themeTitle,modeLabel:session.modeLabel,correct,total:session.questions.length,score,date:new Date().toISOString(),seconds};
  const history=readQuizHistory();history.unshift(result);try{localStorage.setItem('trilha-assessment-history-v1',JSON.stringify(history.slice(0,50)));}catch{}
  $('#themeAssessmentRun').hidden=true;$('#themeAssessmentResult').hidden=false;
  $('#themeAssessmentResult').innerHTML=`<div class="theme-assessment-score"><span>${score}%</span><div><strong>${correct} de ${session.questions.length} corretas</strong><small>${Math.floor(seconds/60)} min ${seconds%60} s · ${esc(session.modeLabel)}</small></div></div><h3>Correção comentada</h3>${session.questions.map((question,i)=>{const selected=session.answers[i],ok=selected===question.answer;return `<article class="theme-result-question ${ok?'correct':'incorrect'}"><strong>Questão ${i+1} · ${ok?'correta':selected===null?'sem resposta':'incorreta'}</strong><p>${esc(question.question)}</p><small>Sua resposta: ${selected===null?'sem resposta':`${String.fromCharCode(65+selected)} · ${esc(question.options[selected])}`}</small><small>Gabarito: ${String.fromCharCode(65+question.answer)} · ${esc(question.options[question.answer])}</small><p>${esc(question.explanation)}</p></article>`;}).join('')}<button class="theme-assessment-start" id="themeQuizAgain" type="button">Refazer avaliação</button>`;
  $('#themeQuizAgain').onclick=()=>startThemeQuiz(session);
}
function startThemeQuiz(session) {
  themeQuizSession={...session,answers:Array(session.questions.length).fill(null),index:0,startedAt:Date.now()};
  $('#themeAssessmentStart').hidden=true;$('#themeAssessmentResult').hidden=true;$('#themeAssessmentRun').hidden=false;
  renderThemeQuizQuestion();
}
function renderPublishedLessons() {
  const available = subjects.flatMap(subject => subject.modules.flatMap(module => module.topics.filter(topic => lessons[topicKey(subject, module.title, topic)]).map(topic => ({subject, module, topic}))));
  $('#publishedLessons').innerHTML = available.map(({subject, module, topic}) => `<button type="button" class="published-lesson" data-published-subject="${esc(subject.id)}" data-published-module="${esc(module.title)}" data-published-topic="${esc(topic)}"><span><small>${esc(subject.name)} · ${esc(module.title)}</small><strong>${esc(topic)}</strong></span><span aria-hidden="true">↗</span></button>`).join('');
  $('#publishedLessons').querySelectorAll('[data-published-topic]').forEach(button => button.addEventListener('click', () => openLesson(button.dataset.publishedSubject, button.dataset.publishedModule, button.dataset.publishedTopic)));
}

function renderThemePage(subject, module) {
  const done = module.topics.filter(topic => completed.has(topicKey(subject, module.title, topic))).length;
  const available = module.topics.filter(topic => lessons[topicKey(subject, module.title, topic)]).length;
  $('#themeContent').innerHTML = `<header class="topic-header"><p class="path-label">${esc(subject.name)} / Tema</p><h1>${esc(module.title)}</h1><p>${module.topics.length} subtópicos · ${done} marcados como estudados</p></header>
    <div class="topic-layout"><section><div class="section-line"><div><span class="eyebrow">ROTEIRO DO TEMA</span><h2>Subtópicos</h2></div><span>${available} aula${available === 1 ? '' : 's'} publicada${available === 1 ? '' : 's'}</span></div>
    <div class="topic-list">${module.topics.map((topic, index) => { const key=topicKey(subject,module.title,topic); return `<div class="topic-list-row"><span class="topic-number">${String(index+1).padStart(2,'0')}</span><div class="topic-list-copy"><strong>${esc(topic)}</strong><small>${lessons[key] ? 'Aula, exercícios e revisão disponíveis' : 'Aula em preparação'}</small></div><button type="button" data-topic-open="${esc(topic)}">${lessons[key] ? 'Estudar' : 'Ver detalhes'} <span aria-hidden="true">→</span></button></div>`; }).join('')}</div></section>
    <aside class="theme-aside"><span class="eyebrow">AVALIAÇÃO</span><h2>Simulado do tema</h2><p>Em preparação. O simulado reunirá questões dos subtópicos deste tema e mostrará uma nota de 0 a 10.</p><button type="button" disabled>Indisponível por enquanto</button><p class="small-note">O progresso é salvo neste navegador.</p></aside></div>`;
  $('#themeContent').querySelectorAll('[data-topic-open]').forEach(button => button.addEventListener('click', () => openLesson(subject.id, module.title, button.dataset.topicOpen)));
}

function openLesson(subjectId, moduleTitle, topicTitle, push = true) {
  const subject = subjects.find(item => item.id === subjectId);
  const module = subject?.modules.find(item => item.title === moduleTitle);
  if (!module?.topics.includes(topicTitle)) { if (!push) { state.view = 'home'; state.subjectId = null; render(); } return; }
  state.subjectId = subjectId; state.moduleTitle = moduleTitle; state.topicTitle = topicTitle; state.view = 'lesson'; state.query = '';
  if (push) history.pushState({lesson:true}, '', `#subtopico/${subjectId}/${encodeURIComponent(moduleTitle)}/${encodeURIComponent(topicTitle)}`);
  render();
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderLesson(subject, module, topic) {
  const key = topicKey(subject, module.title, topic), lesson = lessons[key], index = module.topics.indexOf(topic);
  const page = $('#lessonPage');
  const tabs = lesson ? `<nav class="lesson-tabs" aria-label="Conteúdo do subtópico"><button type="button" data-lesson-tab="article" aria-current="page">Aula</button><button type="button" data-lesson-tab="questions">Exercícios <span>${lesson.questions.length}</span></button><button type="button" data-lesson-tab="review">Revisão</button></nav>` : '';
  page.innerHTML = `<button class="back-link" type="button" id="lessonBack">← Voltar para ${esc(module.title)}</button><header class="lesson-header"><p class="path-label">${esc(subject.name)} / ${esc(module.title)}</p><h1>${esc(topic)}</h1><p>${lesson ? esc(lesson.intro) : 'Este subtópico ainda não tem aula publicada.'}</p></header>${tabs}<div id="lessonBody"></div><div class="lesson-bottom"><label><input type="checkbox" id="lessonComplete" ${completed.has(key)?'checked':''}/> Marcar como estudado</label><div>${index>0?`<button type="button" data-neighbor="${esc(module.topics[index-1])}">← Anterior</button>`:''}${index<module.topics.length-1?`<button type="button" data-neighbor="${esc(module.topics[index+1])}">Próximo →</button>`:''}</div></div>`;
  $('#lessonBack').onclick = () => openTheme(subject.id, module.title);
  page.querySelectorAll('[data-neighbor]').forEach(button => button.onclick=()=>openLesson(subject.id,module.title,button.dataset.neighbor));
  $('#lessonComplete').onchange = event => { if(event.target.checked)completed.add(key);else completed.delete(key);save(); };
  if(!lesson) { $('#lessonBody').innerHTML='<div class="pending-lesson"><h2>Conteúdo em preparação</h2><p>A explicação, os exercícios e a revisão deste subtópico ainda serão desenvolvidos. Esta página não usa uma aula genérica no lugar do conteúdo específico.</p></div>'; return; }
  const showTab = tab => {
    page.querySelectorAll('[data-lesson-tab]').forEach(button => { if (button.dataset.lessonTab === tab) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current'); });
    const body = $('#lessonBody');
    if(tab==='article') {
      body.innerHTML=`<div class="lesson-reading-layout"><article class="lesson-reading">${lesson.article}</article><details class="lesson-index" ${window.matchMedia('(min-width: 901px)').matches ? 'open' : ''}><summary>Nesta aula</summary><div class="lesson-index-links"></div></details></div>`;
      const indexLinks = body.querySelector('.lesson-index-links');
      body.querySelectorAll('.lesson-reading section[id]').forEach(section => { const title = section.querySelector('h2'); if (!title) return; const button = document.createElement('button'); button.type = 'button'; button.dataset.scroll = section.id; button.textContent = title.textContent; indexLinks.append(button); });
    }
    else if(tab==='review') body.innerHTML=`<article class="lesson-reading lesson-review">${lesson.review}</article>`;
    else {
      body.innerHTML=`<div class="practice-intro"><span class="eyebrow">PRÁTICA · QUESTÕES AUTORAIS</span><h2>Exercícios</h2><p>Escolha uma alternativa e confira a resolução de cada questão.</p></div>${lesson.questions.map((q,i)=>`<article class="practice-item"><span class="question-index">QUESTÃO ${String(i+1).padStart(2,'0')}</span><h3>${esc(q.question)}</h3><fieldset><legend class="sr-only">Alternativas da questão ${i+1}</legend>${q.options.map((option,j)=>`<label><input type="radio" name="lesson-q-${i}" value="${j}"><span class="answer-letter">${String.fromCharCode(65+j)}</span><span>${esc(option)}</span></label>`).join('')}</fieldset><button type="button" data-check-question="${i}">Conferir resposta</button><div class="practice-feedback" role="status" hidden></div></article>`).join('')}`;
      body.querySelectorAll('[data-check-question]').forEach(button => button.onclick = () => {const i=Number(button.dataset.checkQuestion), q=lesson.questions[i], item=button.closest('.practice-item'), chosen=item.querySelector('input:checked'), feedback=item.querySelector('.practice-feedback');feedback.hidden=false;if(!chosen){feedback.textContent='Escolha uma alternativa antes de conferir.';return;}feedback.innerHTML=`<strong>${Number(chosen.value)===q.answer?'Resposta correta.':`Resposta incorreta. Alternativa correta: ${String.fromCharCode(65+q.answer)}.`}</strong><p>${esc(q.explanation)}</p>`;});
    }
    body.querySelectorAll('[data-scroll]').forEach(button => button.onclick = () => document.getElementById(button.dataset.scroll)?.scrollIntoView({behavior:'smooth'}));
  };
  page.querySelectorAll('[data-lesson-tab]').forEach(button=>button.onclick=()=>showTab(button.dataset.lessonTab));
  showTab('article');
}
function renderLessons() {
  const indexMode = state.view === 'studies';
  const active = ['checklist','studies'].includes(state.view) ? currentSubject() : null;
  const moduleList = $('#moduleList'), resultsBar = $('#resultsBar'), empty = $('#emptyState');
  const subjectsToRender = active ? [active] : (state.query.trim() || indexMode) ? subjectsInArea() : [];
  if (!subjectsToRender.length) { moduleList.innerHTML = ''; resultsBar.innerHTML = ''; empty.hidden = true; return; }
  const searchMode = Boolean(state.query.trim());
  const sections = subjectsToRender.map((subject) => ({ subject, modules: filterModules(subject, state.query) })).filter((item) => item.modules.length);
  const themeCount = sections.reduce((n, section) => n + section.modules.length, 0);
  const contentCount = sections.reduce((n, section) => n + section.modules.reduce((total, item) => total + item.visibleTopics.length, 0), 0);
  resultsBar.innerHTML = indexMode
    ? `<span>${themeCount} ${themeCount === 1 ? 'tema' : 'temas'}${searchMode?` para <strong>“${esc(state.query)}”</strong>`:active?` em ${esc(active.name)}`:' disponíveis para estudar'}</span><span class="results-hint">Abra um tema para ver os subtópicos</span>`
    : searchMode
      ? `<span>${contentCount} ${contentCount === 1 ? 'resultado' : 'resultados'} para <strong>“${esc(state.query)}”</strong></span><span class="results-hint">em ${active ? esc(active.name) : 'todas as matérias'}</span>`
      : `<span>${active.modules.length} temas nesta matéria</span><span class="results-hint">${countSubjectDone(active)} conteúdos concluídos</span>`;
  if (!themeCount) { moduleList.innerHTML = ''; empty.hidden = false; return; }
  empty.hidden = true;
  if (indexMode) {
    moduleList.className = 'theme-index-grid';
    moduleList.innerHTML = sections.map(({subject,modules})=>modules.map((item)=>themeCardMarkup(subject,item,item.visibleTopics.length) + (searchMode ? `<div class="search-topic-matches">${item.visibleTopics.map(topic => `<button type="button" data-open-lesson="${esc(topic)}" data-lesson-subject="${esc(subject.id)}" data-lesson-module="${esc(item.title)}">${esc(topic)} <span>${lessons[topicKey(subject,item.title,topic)]?'Abrir aula':'Em preparação'} →</span></button>`).join('')}</div>` : '')).join('')).join('');
    moduleList.querySelectorAll('[data-open-lesson]').forEach(button => button.addEventListener('click', () => openLesson(button.dataset.lessonSubject, button.dataset.lessonModule, button.dataset.openLesson)));
    moduleList.querySelectorAll('[data-open-theme]').forEach((button)=>button.addEventListener('click',()=>openTheme(button.dataset.openTheme,button.dataset.themeModule)));
    return;
  }
  moduleList.className = 'module-list';
  moduleList.innerHTML = sections.map(({ subject, modules }) => {
    const label = !active && sections.length > 1 ? `<div class="search-subject-heading"><span class="subject-card-icon tone-${subject.tone}">${subject.icon}</span><h3>${esc(subject.name)}</h3><button type="button" data-open-subject="${subject.id}">Filtrar temas ↗</button></div>` : '';
    return label + modules.map((item, index) => moduleMarkup(subject, item, index, searchMode)).join('');
  }).join('');
  moduleList.querySelectorAll('.module-head').forEach((button) => button.addEventListener('click', () => {
    const article = button.closest('.module-card'), body = article.querySelector('.module-body'), nowOpen = body.hidden;
    body.hidden = !nowOpen; article.classList.toggle('is-open', nowOpen); button.setAttribute('aria-expanded', String(nowOpen));
    const subject = active || subjects.find((item) => article.querySelector(`[data-topic-key^="${item.id}::"]`));
    if (subject) { const key = `${subject.id}::${article.dataset.module}`; nowOpen ? state.expanded.add(key) : state.expanded.delete(key); }
  }));
  moduleList.querySelectorAll('[data-topic-key]').forEach((input) => input.addEventListener('change', () => {
    if (input.checked) completed.add(input.dataset.topicKey); else completed.delete(input.dataset.topicKey);
    save();
    const subject = subjects.find((item) => input.dataset.topicKey.startsWith(`${item.id}::`));
    const article = input.closest('.module-card'), boxes = [...article.querySelectorAll('[data-topic-key]')], done = boxes.filter((box) => box.checked).length;
    article.querySelector('.module-completion').textContent = `${done}/${boxes.length}`;
    article.querySelector('.module-progress i').style.width = `${percent(done, boxes.length)}%`;
    renderOverview(currentSubject());
    if (!state.query && $('#resultsBar')) $('#resultsBar').innerHTML = `<span>${subject.modules.length} temas nesta matéria</span><span class="results-hint">${countSubjectDone(subject)} conteúdos concluídos</span>`;
    input.closest('.topic-row').classList.toggle('completed', input.checked);
  }));
  moduleList.querySelectorAll('[data-open-lesson]').forEach((button) => button.addEventListener('click', () => openLesson(button.dataset.lessonSubject, button.dataset.lessonModule, button.dataset.openLesson)));
  moduleList.querySelectorAll('[data-watch-subject]').forEach((button) => button.addEventListener('click', () => openVideo(button.dataset.watchSubject, button.dataset.watchModule, button.dataset.watchTopic)));
  moduleList.querySelectorAll('[data-open-theme]').forEach((button) => button.addEventListener('click', () => openTheme(button.dataset.openTheme, button.dataset.themeModule)));
  moduleList.querySelectorAll('[data-open-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.openSubject, 'studies')));
}
function render() {
  const subject = currentSubject();
  const themePage = state.view === 'theme' && Boolean(subject);
  const lessonPage = state.view === 'lesson' && Boolean(subject);
  const selectedTheme = (themePage || lessonPage) ? subject.modules.find((item) => item.title === state.moduleTitle) : null;
  const checklistSubject = state.view === 'checklist' ? subject : null;
  renderNav(); renderAreas();
  $('#homeNav').classList.toggle('active', state.view === 'home');
  $('#studiesNav').classList.toggle('active', ['studies','study','theme','lesson'].includes(state.view));
  $('#checklistNav').classList.toggle('active', state.view === 'checklist');
  $('#crumbCurrent').textContent = themePage ? `${subject.name.toUpperCase()} / ${selectedTheme?.title.toUpperCase()||'TEMA'}` : subject ? subject.name.toUpperCase() : state.query ? 'BUSCA' : state.view === 'checklist' ? 'CHECKLIST' : state.view === 'studies' ? 'TEMAS' : 'INÍCIO';
  $('#sectionTitle').textContent = checklistSubject ? `Checklist · ${subject.name}` : state.query ? 'Resultados da busca' : state.view === 'checklist' ? 'Checklist de conteúdos' : state.view === 'studies' ? 'Temas de estudo' : 'Visão geral';
  $('#sectionSubtitle').textContent = checklistSubject ? 'Acompanhe os subtópicos e abra suas páginas de estudo.' : state.query ? 'Temas correspondentes ao termo pesquisado.' : state.view === 'checklist' ? 'Selecione uma matéria para consultar o checklist completo.' : state.view === 'studies' ? 'Escolha uma matéria e encontre o tema que deseja estudar.' : 'Selecione uma matéria para filtrar os temas ou comece pela trilha completa.';
  $('#welcomePanel').hidden = themePage || lessonPage || state.view !== 'home';
  $('#statsStrip').hidden = themePage || lessonPage || state.view !== 'home';
  $('#publishedSection').hidden = state.view !== 'home';
  if (state.view === 'home') renderPublishedLessons();
  $('#studyGuide').hidden = true;
  $('#themePage').hidden = !themePage;
  $('#lessonPage').hidden = !lessonPage;
  $('#studySection').hidden = themePage || lessonPage;
  $('#welcomePanel').classList.toggle('compact-welcome', Boolean(subject || state.query));
  $('#filterRow').hidden = themePage || Boolean(checklistSubject);
  if (themePage && selectedTheme) renderThemePage(subject, selectedTheme);
  if (lessonPage && selectedTheme) renderLesson(subject, selectedTheme, state.topicTitle);
  renderOverview(checklistSubject || (state.view === 'studies' && state.subjectId ? subject : null));
  renderLessons();
  $('#clearSearch').classList.toggle('visible', Boolean(state.query));
  $('#searchInput').value = state.query;
  renderProgress();
}
function selectSubject(id, view = 'studies') {
  clearThemeLocation?.();
  state.subjectId = id; state.moduleTitle = null; state.view = view; state.area = 'Todas as áreas'; state.query = ''; $('#searchInput').value = '';
  closeSidebar(); render();
  const target = view === 'theme' ? $('#themePage') : $('#studySection');
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function closeSidebar() { $('#sidebar').classList.remove('mobile-open'); $('#mobileBackdrop').classList.remove('visible'); $('#mobileMenu').setAttribute('aria-expanded','false'); }
function showInstallHelp() {
  const dialog = $('#installDialog');
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const android = /android/i.test(navigator.userAgent);
  $('#installInstructions').textContent = ios ? 'No iPhone ou iPad, adicione a Trilha à tela inicial pelo menu de compartilhamento do Safari.' : android ? 'A instalação coloca a Trilha na tela inicial e permite abrir o plano como um aplicativo.' : 'Instale a Trilha para abrir o conteúdo em uma janela própria. As matérias e capas ficam disponíveis offline após a primeira visita.';
  $('#installSteps').innerHTML = ios
    ? '<li>Abra esta página no Safari e toque em <strong>Compartilhar</strong>.</li><li>Escolha <strong>“Adicionar à Tela de Início”</strong>.</li>'
    : '<li>Confirme <strong>Instalar</strong> se o navegador abrir uma solicitação.</li><li>Se a solicitação não aparecer, abra o menu do navegador e escolha <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.</li>';
  if (!dialog.open) dialog.showModal();
}

document.querySelectorAll('[data-guide-tab]').forEach((button, index, buttons) => {
  button.addEventListener('click', () => setGuideTab(button.dataset.guideTab));
  button.addEventListener('keydown', (event) => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : buttons.length - 1)) % buttons.length;
    buttons[next].focus(); buttons[next].click();
  });
});
$('#startQuiz').addEventListener('click', () => { const subject = currentSubject(); if (subject) beginAssessment(subject.id, $('#quizMode').value); });
$('#quizPrevious').addEventListener('click', () => { if (quizSession && quizSession.index > 0) { quizSession.index--; renderQuizQuestion(); } });
$('#quizNext').addEventListener('click', () => { if (quizSession && quizSession.index < quizSession.questions.length - 1) { quizSession.index++; renderQuizQuestion(); } });
$('#quizFinish').addEventListener('click', finishAssessment);
const clearThemeLocation = () => { if (location.hash.startsWith('#tema/') || location.hash.startsWith('#subtopico/')) history.replaceState(null, '', `${location.pathname}${location.search}`); };
const parseThemeLocation = () => {
  const match = location.hash.match(/^#tema\/([^/]+)\/(.+)$/);
  if (!match) return null;
  try { return { subjectId:match[1], moduleTitle:decodeURIComponent(match[2]) }; } catch { return null; }
};
$('#themeBack').addEventListener('click', () => {
  clearThemeLocation(); state.view='studies'; state.moduleTitle=null; state.query=''; $('#searchInput').value=''; render();
  $('#studySection').scrollIntoView({behavior:'smooth',block:'start'});
});
const parseLessonLocation = () => {
  const match = location.hash.match(/^#subtopico\/([^/]+)\/([^/]+)\/(.+)$/);
  if (!match) return null;
  try { return { subjectId: match[1], moduleTitle: decodeURIComponent(match[2]), topicTitle: decodeURIComponent(match[3]) }; } catch { return null; }
};
window.addEventListener('popstate', () => {
  const lessonRoute = parseLessonLocation();
  if (lessonRoute) { openLesson(lessonRoute.subjectId, lessonRoute.moduleTitle, lessonRoute.topicTitle, false); return; }
  const route=parseThemeLocation();
  if(route) openTheme(route.subjectId,route.moduleTitle,false);
  else if(state.view==='theme' || state.view==='lesson') { state.view='studies'; state.moduleTitle=null; render(); }
});
$('.brand').addEventListener('click', (event) => { event.preventDefault(); $('#homeNav').click(); });
$('#homeNav').addEventListener('click', () => { clearThemeLocation(); state.view = 'home'; state.subjectId = null; state.moduleTitle=null; state.query = ''; state.area = 'Todas as áreas'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); closeSidebar(); });
$('#studiesNav').addEventListener('click', () => { clearThemeLocation(); state.view = 'studies'; state.subjectId = null; state.moduleTitle=null; state.query = ''; state.area = 'Todas as áreas'; render(); closeSidebar(); });
$('#checklistNav').addEventListener('click', () => { clearThemeLocation(); state.view = 'checklist'; state.subjectId = null; state.moduleTitle=null; state.query = ''; state.area = 'Todas as áreas'; render(); closeSidebar(); });
$('#backToStudies').addEventListener('click', () => { state.view = 'studies'; state.subjectId = null; state.query = ''; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
$('#checklistFromGuide').addEventListener('click', () => { state.view = 'checklist'; render(); $('#studySection').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
$('#searchInput').addEventListener('input', (event) => { clearThemeLocation(); state.query = event.target.value; state.view = 'studies'; state.subjectId = null; state.moduleTitle=null; render(); $('#searchInput').focus(); });
$('#clearSearch').addEventListener('click', () => { state.query = ''; $('#searchInput').value = ''; render(); $('#searchInput').focus(); });
$('#resetSearch').addEventListener('click', () => { state.query = ''; $('#searchInput').value = ''; render(); });
$('#continueButton').addEventListener('click', () => {
  state.view = 'studies';
  state.subjectId = null;
  state.query = '';
  state.area = 'Todas as áreas';
  render();
  $('#studySection').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#mobileMenu').addEventListener('click', () => { $('#sidebar').classList.add('mobile-open'); $('#mobileBackdrop').classList.add('visible'); $('#mobileMenu').setAttribute('aria-expanded','true'); });
$('#sidebarClose').addEventListener('click', closeSidebar);
$('#mobileBackdrop').addEventListener('click', closeSidebar);
$('#closeVideo').addEventListener('click', () => $('#videoDialog').close());
$('#videoDialog').addEventListener('close', () => { $('#videoFrame').src = ''; });
$('#videoDialog').addEventListener('click', (event) => { if (event.target === $('#videoDialog')) $('#videoDialog').close(); });
const installButton = $('#installButton');
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const wasInstalled = () => {
  try { return localStorage.getItem(INSTALLED_KEY) === '1'; } catch { return false; }
};
const markInstalled = () => {
  try { localStorage.setItem(INSTALLED_KEY, '1'); } catch { /* não impede o funcionamento */ }
  installButton.hidden = true;
};
installButton.hidden = isStandalone() || wasInstalled() || !isIOS;
$('#installButton').addEventListener('click', async () => {
  if (installPrompt) {
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    if (choice.outcome === 'accepted') markInstalled();
    else installButton.hidden = isStandalone() || wasInstalled();
  } else if (!isStandalone() && !wasInstalled()) showInstallHelp();
});
$('#closeInstall').addEventListener('click', () => $('#installDialog').close());
$('#confirmInstall').addEventListener('click', () => $('#installDialog').close());
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  if (!isStandalone() && !wasInstalled()) { installPrompt = event; installButton.hidden = false; }
});
window.addEventListener('appinstalled', markInstalled);
window.matchMedia('(display-mode: standalone)').addEventListener?.('change', (event) => {
  if (event.matches) installButton.hidden = true;
});
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); $('#searchInput').focus(); }
  if (event.key === 'Escape') { $('#searchInput').blur(); closeSidebar(); }
});
if ('serviceWorker' in navigator) {
  // A previously installed version may serve old assets on the first visit after an update.
  const hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !refreshing) { refreshing = true; location.reload(); } });
  window.addEventListener('load', () => navigator.serviceWorker.register('/service-worker.js').catch(() => {}));
}

const initialLessonRoute = parseLessonLocation();
const initialThemeRoute = parseThemeLocation();
if (initialLessonRoute) openLesson(initialLessonRoute.subjectId, initialLessonRoute.moduleTitle, initialLessonRoute.topicTitle, false);
else if (initialThemeRoute) openTheme(initialThemeRoute.subjectId, initialThemeRoute.moduleTitle, false);
else render();