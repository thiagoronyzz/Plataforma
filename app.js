import { subjects, areaOrder } from './data.js';

const STORAGE_KEY = 'trilha-enem-progress-v1';
const INSTALLED_KEY = 'trilha-enem-installed-v1';
const state = { subjectId: null, area: 'Todas as áreas', query: '', expanded: new Set() };
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); } catch { completed = new Set(); }
let installPrompt = null;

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
  $('#heroProgress').style.width = `${overall}%`;
  $('#completedStat').innerHTML = `${done} <small>/ ${topicTotal}</small>`;
  $('#subjectStat').innerHTML = `${subjects.length} <small>matérias</small>`;
  const subject = currentSubject();
  if (subject) renderOverview(subject);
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
    <span class="subject-cover"><img src="/covers/${subject.id}.jpg" alt="" loading="lazy" /><span class="cover-index">${String(subjects.indexOf(subject) + 1).padStart(2, '0')}</span><span class="subject-card-arrow" aria-hidden="true">↗</span></span>
    <span class="subject-card-copy"><span class="subject-area">${esc(subject.area)}</span><strong>${esc(subject.name)}</strong><span class="subject-card-meta">${subject.modules.length} temas <i>·</i> ${total} conteúdos</span>
    <span class="mini-progress"><i style="width:${percent(done, total)}%"></i></span><small class="subject-card-progress">${done} de ${total} concluídos</small></span>
  </button>`;
}
function renderOverview(subject = null) {
  const overview = $('#subjectOverview');
  if (!subject) {
    const matches = subjectsInArea();
    overview.className = 'subject-overview subject-grid-overview';
    overview.innerHTML = `<div class="overview-title"><span>${matches.length} ${matches.length === 1 ? 'matéria' : 'matérias'} no checklist</span><small>Selecione uma matéria para exibir os temas.</small></div><div class="subject-card-grid">${matches.map(subjectCard).join('')}</div>`;
    overview.querySelectorAll('[data-open-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.openSubject)));
    return;
  }
  const done = countSubjectDone(subject), total = countSubjectTopics(subject);
  overview.className = 'subject-overview selected-overview';
  overview.innerHTML = `<img class="selected-subject-cover" src="/covers/${subject.id}.jpg" alt="Capa ilustrada da matéria ${esc(subject.name)}" /><div class="selected-subject-copy"><span class="subject-area">${esc(subject.area)}</span><h3>${esc(subject.name)}</h3><p>${esc(subject.description)}</p></div><div class="selected-subject-progress"><strong>${percent(done, total)}<small>%</small></strong><span>${done} de ${total} conteúdos</span><div class="mini-progress"><i style="width:${percent(done, total)}%"></i></div></div>`;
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
  return `<div class="topic-row ${checked ? 'completed' : ''}"><label class="topic-check"><input type="checkbox" data-topic-key="${esc(key)}" ${checked ? 'checked' : ''} /><span class="custom-check" aria-hidden="true">✓</span><span class="topic-name">${esc(topic)}</span></label><button class="video-link" type="button" data-watch-subject="${subject.id}" data-watch-module="${esc(item.title)}" data-watch-topic="${esc(topic)}" aria-label="Assistir videoaula relacionada a ${esc(topic)}"><span class="play-icon">▶</span><span>Assistir aula</span><span class="external-mark">↗</span></button></div>`;
}
function moduleMarkup(subject, item, index, forceOpen) {
  const keys = item.visibleTopics.map((topic) => topicKey(subject, item.title, topic));
  const done = keys.filter((key) => completed.has(key)).length, total = keys.length;
  const id = `${subject.id}-${index}`;
  const open = forceOpen || state.expanded.has(`${subject.id}::${item.title}`);
  return `<article class="module-card ${open ? 'is-open' : ''}" data-module="${esc(item.title)}"><button class="module-head" type="button" aria-expanded="${open}" aria-controls="${id}"><span class="module-chevron">⌄</span><span class="module-title-wrap"><strong>${esc(item.title)}</strong><small>${total} ${total === 1 ? 'conteúdo' : 'conteúdos'}</small></span><span class="module-completion">${done}/${total}</span><span class="module-progress"><i style="width:${percent(done, total)}%"></i></span></button><div class="module-body" id="${id}" ${open ? '' : 'hidden'}>${item.visibleTopics.map((topic) => topicMarkup(subject, item, topic)).join('')}</div></article>`;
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
function renderLessons() {
  const active = currentSubject(), moduleList = $('#moduleList'), resultsBar = $('#resultsBar'), empty = $('#emptyState');
  const subjectsToRender = active ? [active] : state.query.trim() ? subjectsInArea() : [];
  if (!subjectsToRender.length) { moduleList.innerHTML = ''; resultsBar.innerHTML = ''; empty.hidden = true; return; }
  const searchMode = Boolean(state.query.trim());
  const sections = subjectsToRender.map((subject) => ({ subject, modules: filterModules(subject, state.query) })).filter((item) => item.modules.length);
  const resultCount = sections.reduce((n, section) => n + section.modules.reduce((total, item) => total + item.visibleTopics.length, 0), 0);
  resultsBar.innerHTML = searchMode
    ? `<span>${resultCount} ${resultCount === 1 ? 'resultado' : 'resultados'} para <strong>“${esc(state.query)}”</strong></span><span class="results-hint">em ${active ? 'uma matéria' : 'todas as matérias'}</span>`
    : `<span>${active.modules.length} temas nesta matéria</span><span class="results-hint">${countSubjectDone(active)} conteúdos concluídos</span>`;
  if (!resultCount) { moduleList.innerHTML = ''; empty.hidden = false; return; }
  empty.hidden = true;
  moduleList.innerHTML = sections.map(({ subject, modules }) => {
    const label = !active && sections.length > 1 ? `<div class="search-subject-heading"><span class="subject-card-icon tone-${subject.tone}">${subject.icon}</span><h3>${esc(subject.name)}</h3><button type="button" data-open-subject="${subject.id}">Abrir matéria ↗</button></div>` : '';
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
    if (!state.query) $('#resultsBar').innerHTML = `<span>${subject.modules.length} temas nesta matéria</span><span class="results-hint">${countSubjectDone(subject)} conteúdos concluídos</span>`;
    input.closest('.topic-row').classList.toggle('completed', input.checked);
  }));
  moduleList.querySelectorAll('[data-watch-subject]').forEach((button) => button.addEventListener('click', () => openVideo(button.dataset.watchSubject, button.dataset.watchModule, button.dataset.watchTopic)));
  moduleList.querySelectorAll('[data-open-subject]').forEach((button) => button.addEventListener('click', () => selectSubject(button.dataset.openSubject)));
}
function render() {
  const subject = currentSubject();
  renderNav(); renderAreas();
  $('#homeNav').classList.toggle('active', !subject && !state.query);
  $('#crumbCurrent').textContent = subject?.name?.toUpperCase() || (state.query ? 'BUSCA' : 'INÍCIO');
  $('#sectionTitle').textContent = subject ? `Conteúdos de ${subject.name}` : state.query ? 'Resultados da busca' : 'Matérias e temas';
  $('#sectionSubtitle').textContent = subject ? 'Módulos em cartões; selecione um para ver os subtópicos e as aulas.' : state.query ? 'Temas correspondentes ao termo pesquisado.' : 'Selecione uma matéria para consultar seus módulos e conteúdos.';
  $('#welcomePanel').classList.toggle('compact-welcome', Boolean(subject || state.query));
  $('#filterRow').hidden = Boolean(subject);
  renderOverview(subject); renderLessons();
  $('#clearSearch').classList.toggle('visible', Boolean(state.query));
  $('#searchInput').value = state.query;
  renderProgress();
}
function selectSubject(id) {
  state.subjectId = id; state.area = 'Todas as áreas'; state.query = ''; $('#searchInput').value = '';
  closeSidebar(); render(); $('#studySection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function closeSidebar() { $('#sidebar').classList.remove('mobile-open'); $('#mobileBackdrop').classList.remove('visible'); }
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

$('#homeNav').addEventListener('click', () => { state.subjectId = null; state.query = ''; state.area = 'Todas as áreas'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); closeSidebar(); });
$('#searchInput').addEventListener('input', (event) => { state.query = event.target.value; if (state.query) state.subjectId = null; render(); $('#searchInput').focus(); });
$('#clearSearch').addEventListener('click', () => { state.query = ''; $('#searchInput').value = ''; render(); $('#searchInput').focus(); });
$('#resetSearch').addEventListener('click', () => { state.query = ''; $('#searchInput').value = ''; render(); });
$('#continueButton').addEventListener('click', () => {
  state.subjectId = null;
  state.query = '';
  state.area = 'Todas as áreas';
  render();
  $('#studySection').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#mobileMenu').addEventListener('click', () => { $('#sidebar').classList.add('mobile-open'); $('#mobileBackdrop').classList.add('visible'); });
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
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/service-worker.js').catch(() => {}));

render();