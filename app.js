import { subjects, areaOrder } from './data.js';

const STORAGE_KEY = 'trilha-enem-progress-v1';
const state = { subjectId: null, area: 'Todas as áreas', query: '', expanded: new Set() };
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); } catch { completed = new Set(); }

const $ = (selector) => document.querySelector(selector);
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
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
  renderProgress();
}

function renderProgress() {
  const totalDone = completed.size;
  const overall = percent(totalDone, topicTotal);
  $('#heroPercent').innerHTML = `${overall}<span>%</span>`;
  $('#heroProgress').style.width = `${overall}%`;
  $('#completedStat').innerHTML = `${totalDone} <small>/ ${topicTotal}</small>`;
  $('#subjectStat').innerHTML = `${subjects.length} <small>no plano</small>`;
  const subject = currentSubject();
  if (subject) renderOverview(subject);
  document.querySelectorAll('[data-subject-progress]').forEach((el) => {
    const item = subjects.find((candidate) => candidate.id === el.dataset.subjectProgress);
    if (!item) return;
    const done = countSubjectDone(item), total = countSubjectTopics(item);
    el.textContent = `${percent(done, total)}%`;
  });
}

function renderNav() {
  const nav = $('#subjectNav');
  $('#sideSubjectCount').textContent = String(subjects.length).padStart(2, '0');
  nav.innerHTML = areaOrder.map((area) => {
    const items = subjects.filter((subject) => subject.area === area);
    if (!items.length) return '';
    const shortArea = area === 'Matemática e suas tecnologias' ? 'MATEMÁTICA' : area === 'Ciências da natureza e suas tecnologias' ? 'NATUREZA' : area === 'Ciências humanas e suas tecnologias' ? 'HUMANAS' : area === 'Linguagens, códigos e suas tecnologias' ? 'LINGUAGENS' : area.toUpperCase();
    return `<div class="nav-area-label">${shortArea}</div>${items.map((subject) => `<button class="subject-nav-item ${state.subjectId === subject.id ? 'selected' : ''}" type="button" data-select-subject="${subject.id}"><span class="nav-subject-icon tone-${subject.tone}">${subject.icon}</span><span>${esc(subject.name)}</span><span class="nav-progress" data-subject-progress="${subject.id}">0%</span></button>`).join('')}`;
  }).join('');
  nav.querySelectorAll('[data-select-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.selectSubject)));
  $('#homeNav').classList.toggle('active', !state.subjectId && !state.query);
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
  return `<button class="subject-card" type="button" data-open-subject="${subject.id}">
    <div class="subject-card-top"><span class="subject-card-icon tone-${subject.tone}">${subject.icon}</span><span class="subject-card-arrow">↗</span></div>
    <span class="subject-area">${esc(subject.area)}</span><strong>${esc(subject.name)}</strong>
    <p>${subject.modules.length} temas <span>·</span> ${total} conteúdos</p>
    <div class="mini-progress"><i style="width:${percent(done, total)}%"></i></div><small class="subject-card-progress">${done} de ${total} concluídos</small>
  </button>`;
}

function renderOverview(subject = null) {
  const overview = $('#subjectOverview');
  if (!subject) {
    const matches = subjectsInArea();
    overview.className = 'subject-overview subject-grid-overview';
    overview.innerHTML = `<div class="overview-title"><span>${matches.length} ${matches.length === 1 ? 'matéria' : 'matérias'} para explorar</span><small>Escolha uma para ver os temas e conteúdos.</small></div><div class="subject-card-grid">${matches.map(subjectCard).join('')}</div>`;
    overview.querySelectorAll('[data-open-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.openSubject)));
    return;
  }
  const done = countSubjectDone(subject), total = countSubjectTopics(subject);
  overview.className = 'subject-overview selected-overview';
  overview.innerHTML = `<div class="selected-subject-mark tone-${subject.tone}">${subject.icon}</div><div class="selected-subject-copy"><span class="subject-area">${esc(subject.area)}</span><h3>${esc(subject.name)}</h3><p>${esc(subject.description)}</p></div><div class="selected-subject-progress"><strong>${percent(done, total)}<small>%</small></strong><span>${done} de ${total} conteúdos</span><div class="mini-progress"><i style="width:${percent(done, total)}%"></i></div></div>`;
}

function youtubeUrl(subject, moduleName, topic) {
  const search = `${subject.name} ${moduleName} ${topic} ENEM videoaula professor`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(search)}`;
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

function moduleMarkup(subject, item, index, forceOpen) {
  const keys = item.visibleTopics.map((topic) => topicKey(subject, item.title, topic));
  const done = keys.filter((key) => completed.has(key)).length;
  const total = keys.length;
  const id = `${subject.id}-${index}`;
  const open = forceOpen || state.expanded.has(`${subject.id}::${item.title}`) || (index === 0 && state.expanded.size === 0);
  return `<article class="module-card ${open ? 'is-open' : ''}" data-module="${esc(item.title)}">
    <button class="module-head" type="button" aria-expanded="${open}" aria-controls="${id}">
      <span class="module-chevron">⌄</span><span class="module-title-wrap"><strong>${esc(item.title)}</strong><small>${total} ${total === 1 ? 'conteúdo' : 'conteúdos'}</small></span>
      <span class="module-completion">${done}/${total}</span><span class="module-progress"><i style="width:${percent(done, total)}%"></i></span>
    </button>
    <div class="module-body" id="${id}" ${open ? '' : 'hidden'}>${item.visibleTopics.map((topic) => {
      const key = topicKey(subject, item.title, topic), checked = completed.has(key);
      return `<div class="topic-row ${checked ? 'completed' : ''}">
        <label class="topic-check"><input type="checkbox" data-topic-key="${esc(key)}" ${checked ? 'checked' : ''} /><span class="custom-check" aria-hidden="true">✓</span><span class="topic-name">${esc(topic)}</span></label>
        <a class="video-link" href="${youtubeUrl(subject, item.title, topic)}" target="_blank" rel="noopener noreferrer" aria-label="Buscar videoaula de ${esc(topic)} no YouTube"><span class="play-icon">▶</span><span>Buscar aula</span><span class="external-mark">↗</span></a>
      </div>`;
    }).join('')}</div>
  </article>`;
}

function renderLessons() {
  const subject = currentSubject();
  const moduleList = $('#moduleList');
  const resultsBar = $('#resultsBar');
  const empty = $('#emptyState');
  let set = [];
  if (subject) set = [subject];
  else if (state.query.trim()) set = subjectsInArea();
  if (!set.length) {
    moduleList.innerHTML = '';
    resultsBar.innerHTML = '';
    empty.hidden = true;
    return;
  }
  const searchMode = Boolean(state.query.trim());
  const sections = set.map((item) => ({ subject: item, modules: filterModules(item, state.query) })).filter((section) => section.modules.length);
  const resultCount = sections.reduce((sum, section) => sum + section.modules.reduce((n, item) => n + item.visibleTopics.length, 0), 0);
  if (searchMode) {
    resultsBar.innerHTML = `<span>${resultCount} ${resultCount === 1 ? 'resultado' : 'resultados'} para <strong>“${esc(state.query)}”</strong></span><span class="results-hint">${subject ? 'nesta matéria' : 'em todas as matérias'}</span>`;
  } else {
    const allModules = subject?.modules || [];
    const doneCount = subject ? countSubjectDone(subject) : 0;
    resultsBar.innerHTML = `<span>${allModules.length} ${allModules.length === 1 ? 'tema' : 'temas'} nesta matéria</span><span class="results-hint">${doneCount} conteúdos concluídos</span>`;
  }
  if (!resultCount) {
    moduleList.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;
  moduleList.innerHTML = sections.map(({ subject: item, modules }) => {
    const showSubjectLabel = !subject && sections.length > 1;
    return `${showSubjectLabel ? `<div class="search-subject-heading"><span class="subject-card-icon tone-${item.tone}">${item.icon}</span><h3>${esc(item.name)}</h3><button type="button" data-open-subject="${item.id}">Ver matéria ↗</button></div>` : ''}${modules.map((moduleItem, i) => moduleMarkup(item, moduleItem, i, searchMode)).join('')}`;
  }).join('');
  moduleList.querySelectorAll('.module-head').forEach((button) => button.addEventListener('click', () => {
    const article = button.closest('.module-card');
    const body = article.querySelector('.module-body');
    const nowOpen = body.hidden;
    body.hidden = !nowOpen;
    article.classList.toggle('is-open', nowOpen);
    button.setAttribute('aria-expanded', String(nowOpen));
    const parentSubject = currentSubject() || subjects.find((item) => article.querySelector(`[data-topic-key^="${item.id}::"]`));
    if (parentSubject) {
      const key = `${parentSubject.id}::${article.dataset.module}`;
      nowOpen ? state.expanded.add(key) : state.expanded.delete(key);
    }
  }));
  moduleList.querySelectorAll('[data-topic-key]').forEach((input) => input.addEventListener('change', () => {
    if (input.checked) completed.add(input.dataset.topicKey); else completed.delete(input.dataset.topicKey);
    save();
    const openSubject = subjects.find((item) => input.dataset.topicKey.startsWith(`${item.id}::`));
    if (openSubject) {
      const openModule = input.dataset.topicKey.split('::')[1];
      const article = input.closest('.module-card');
      const counts = article.querySelectorAll('[data-topic-key]');
      const done = [...counts].filter((checkbox) => checkbox.checked).length;
      const completion = article.querySelector('.module-completion');
      const progress = article.querySelector('.module-progress i');
      completion.textContent = `${done}/${counts.length}`;
      progress.style.width = `${percent(done, counts.length)}%`;
      renderOverview(currentSubject());
      const results = $('#resultsBar');
      if (!state.query) results.innerHTML = `<span>${openSubject.modules.length} temas nesta matéria</span><span class="results-hint">${countSubjectDone(openSubject)} conteúdos concluídos</span>`;
    }
    input.closest('.topic-row').classList.toggle('completed', input.checked);
  }));
  moduleList.querySelectorAll('[data-open-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.openSubject)));
}

function render() {
  const subject = currentSubject();
  renderNav(); renderAreas();
  $('#homeNav').classList.toggle('active', !subject && !state.query);
  $('#crumbCurrent').textContent = subject?.name || (state.query ? 'Busca' : 'Visão geral');
  $('#sectionTitle').textContent = subject ? `Estude ${subject.name}` : state.query ? 'Resultados da busca' : 'Escolha por onde começar';
  $('#sectionSubtitle').textContent = subject ? 'Abra um tema, marque o que estudou e encontre uma videoaula para aprofundar.' : state.query ? 'Os temas correspondentes aparecem organizados por matéria.' : 'Navegue pelas matérias ou encontre um assunto específico.';
  $('#welcomePanel').classList.toggle('compact-welcome', Boolean(subject || state.query));
  $('#filterRow').hidden = Boolean(subject);
  $('#subjectSelect').innerHTML = subjects.map((item) => `<option value="${item.id}" ${state.subjectId === item.id ? 'selected' : ''}>${esc(item.name)}</option>`).join('');
  $('#subjectSelect').value = subject?.id || subjects[0].id;
  $('#subjectSelect').onchange = (event) => selectSubject(event.target.value);
  renderOverview(subject);
  renderLessons();
  $('#clearSearch').classList.toggle('visible', Boolean(state.query));
  $('#searchInput').value = state.query;
  renderProgress();
}

function selectSubject(id) {
  state.subjectId = id;
  state.area = 'Todas as áreas';
  state.query = '';
  $('#searchInput').value = '';
  closeSidebar();
  render();
  $('#studySection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeSidebar() {
  $('#sidebar').classList.remove('mobile-open');
  $('#mobileBackdrop').classList.remove('visible');
}

$('#homeNav').addEventListener('click', () => { state.subjectId = null; state.query = ''; state.area = 'Todas as áreas'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); closeSidebar(); });
$('#searchInput').addEventListener('input', (event) => { state.query = event.target.value; if (state.query) state.subjectId = null; render(); $('#searchInput').focus(); });
$('#clearSearch').addEventListener('click', () => { state.query = ''; $('#searchInput').value = ''; render(); $('#searchInput').focus(); });
$('#resetSearch').addEventListener('click', () => { state.query = ''; $('#searchInput').value = ''; render(); });
$('#continueButton').addEventListener('click', () => {
  const firstIncomplete = subjects.flatMap((subject) => subject.modules.flatMap((item) => item.topics.map((topic) => ({ subject, item, topic })))).find(({ subject, item, topic }) => !completed.has(topicKey(subject, item.title, topic)));
  if (firstIncomplete) selectSubject(firstIncomplete.subject.id);
  else { state.subjectId = null; render(); $('#studySection').scrollIntoView({ behavior: 'smooth' }); }
});
$('#profileButton').addEventListener('click', () => {
  const done = completed.size;
  $('#profileButton').title = `${done} de ${topicTotal} conteúdos concluídos. O progresso é salvo neste dispositivo.`;
});
$('#mobileMenu').addEventListener('click', () => { $('#sidebar').classList.add('mobile-open'); $('#mobileBackdrop').classList.add('visible'); });
$('#mobileBackdrop').addEventListener('click', closeSidebar);
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); $('#searchInput').focus(); }
  if (event.key === 'Escape') { $('#searchInput').blur(); closeSidebar(); }
});

render();