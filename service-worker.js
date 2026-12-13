const CACHE_NAME = 'trilha-enem-2027-v50';
const APP_FILES = [
  '/',
  '/index.html',
  '/experience.css',
  '/lessons.js',
  '/lessons-fundamentos.js',
  '/lessons-fundamentos-2.js',
  '/lessons-razao-proporcao.js',
  '/lessons-regra-tres-divisao.js',
  '/lessons-porcentagem.js',
  '/lessons-grandezas-medidas.js',
  '/lessons-matematica-funcao-1-grau.js',
  '/lessons-matematica-funcao-2-grau.js',
  '/lessons-matematica-geometria-plana.js',
  '/lessons-matematica-trigonometria.js',
  '/lessons-matematica-geometria-espacial.js',
  '/lessons-matematica-geometria-analitica.js',
  '/lessons-matematica-algebra.js',
  '/lessons-matematica-combinatoria.js',
  '/lessons-matematica-probabilidade.js',
  '/lessons-matematica-financeira-basica.js',
  '/lessons-matematica-estatistica.js',
  '/lessons-matematica-conjuntos.js',
  '/lessons-matematica-sistemas.js',
  '/lessons-matematica-sequencias.js',
  '/lessons-matematica-exponencial.js',
  '/lessons-matematica-logaritmica.js',
  '/lessons-matematica-financeira-avancada.js',
  '/lessons-matematica-trigonometrica.js',
  '/lessons-matematica-matrizes.js',
  '/lessons-quimica-propriedades.js',
  '/lessons-quimica-separacao.js',
  '/lessons-quimica-atomistica.js',
  '/lessons-quimica-tabela.js',
  '/lessons-quimica-ligacoes.js',
  '/lessons-quimica-reacoes.js',
  '/lessons-quimica-inorganica.js',
  '/lessons-quimica-estequiometria.js',
  '/lessons-quimica-radioatividade.js',
  '/lessons-quimica-solucoes.js',
  '/lessons-quimica-termoquimica.js',
  '/lessons-quimica-gases.js',
  '/lessons-quimica-coligativas.js',
  '/lessons-quimica-cinetica.js',
  '/lessons-quimica-equilibrio.js',
  '/lessons-quimica-eletroquimica.js',
  '/lessons-quimica-organica-1.js',
  '/lessons-quimica-organica-2.js',
  '/lessons-quimica-ambiental.js',
  '/lessons-quimica-polimeros.js',
  '/lessons-biologia-fundamentos.js',
  '/lessons-biologia-citologia.js',
  '/lessons-biologia-metabolismo.js',
  '/lessons-biologia-molecular.js',
  '/lessons-biologia-biotecnologia.js',
  '/lessons-biologia-evolucao.js',
  '/lessons-biologia-ecologia.js',
  '/lessons-biologia-impactos.js',
  '/lessons-biologia-genetica.js',
  '/lessons-biologia-fisiologia.js',
  '/lessons-biologia-saude.js',
  '/lessons-biologia-taxonomia.js',
  '/lessons-biologia-botanica.js',
  '/lessons-biologia-zoologia.js',
  '/lessons-biologia-reproducao.js',
  '/lessons-historia-antiguidade.js',
  '/lessons-historia-medieval.js',
  '/lessons-historia-moderna.js',
  '/lessons-historia-expansao.js',
  '/lessons-historia-brasil-colonia.js',
  '/lessons-historia-imperio.js',
  '/lessons-historia-republica-velha.js',
  '/lessons-fisica-energia.js',
  '/lessons-fisica-termologia-1.js',
  '/lessons-fisica-cinematica-1.js',
  '/lessons-fisica-ondulatoria-1.js',
  '/lessons-fisica-vetores.js',
  '/lessons-fisica-dinamica-1.js',
  '/lessons-fisica-eletrostatica.js',
  '/lessons-fisica-eletrodinamica-1.js',
  '/lessons-fisica-potencia-eficiencia.js',
  '/lessons-fisica-cinematica-2.js',
  '/lessons-fisica-termologia-2.js',
  '/lessons-fisica-dinamica-2.js',
  '/lessons-fisica-dinamica-3.js',
  '/lessons-fisica-estatica.js',
  '/lessons-fisica-hidrostatica.js',
  '/lessons-fisica-eletrodinamica-2.js',
  '/lessons-fisica-magnetismo.js',
  '/lessons-fisica-optica.js',
  '/lessons-fisica-ondulatoria-2.js',
  '/lessons-fisica-gravitacao.js',
  '/lessons-fisica-moderna.js',
  '/lessons-divisibilidade.js',
  '/app.js',
  '/data.js',
  '/simulados-data.js',
  '/study-guides.js',
  '/deep-dive.js',
  '/assessment-bank.js',
  '/theme-learning.js',
  '/tiger-line.svg',
  '/tigre-logo.png',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/covers/matematica.jpg',
  '/covers/fisica.jpg',
  '/covers/quimica.jpg',
  '/covers/biologia.jpg',
  '/covers/historia.jpg',
  '/covers/geografia.jpg',
  '/covers/filosofia.jpg',
  '/covers/sociologia.jpg',
  '/covers/linguagens.jpg',
  '/covers/redacao.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('trilha-enem-') && key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
      return response;
    }).catch(() => caches.match('/index.html')));
    return;
  }
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(event.request, response.clone()));
    return response;
  })));
});