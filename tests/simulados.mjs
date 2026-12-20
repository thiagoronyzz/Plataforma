// Requer puppeteer-core e CHROME_PATH. Veja README para execução.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({executablePath:process.env.CHROME_PATH, headless:true, args:['--no-sandbox']});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
const url = process.env.TEST_URL || 'http://localhost:4173/';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const text = selector => page.$eval(selector, element => element.textContent);
const noOverflow = async label => {
  const size = await page.evaluate(() => ({width:innerWidth, scroll:document.documentElement.scrollWidth}));
  assert.ok(size.scroll <= size.width, `${label} transborda: ${JSON.stringify(size)}`);
};
const answerAll = async () => {
  for (let index = 0; index < 25; index++) {
    await page.click('.simulado-option');
    if (index < 24) {
      await page.click('#simuladoNext');
      await page.waitForSelector('.simulado-question', {visible:true});
    }
  }
};

try {
  await page.setViewport({width:1440,height:1000});
  await page.goto(url + '#simulados', {waitUntil:'networkidle0'});
  await page.waitForSelector('.simulado-card', {visible:true});
  assert.equal(await page.$$eval('.simulado-card', cards => cards.length), 50);
  assert.equal(await page.$$eval('.simulado-group', groups => groups.length), 5);
  assert.equal(await page.$$eval('.simulado-filter button', buttons => buttons.length), 6);
  assert.match(await text('.simulado-overview'), /1\.250/);
  await noOverflow('lista');

  await page.click('[data-area="natureza"]');
  await wait(50);
  assert.equal(await page.$$eval('.simulado-card', cards => cards.length), 10);
  assert.equal(await page.$$eval('.simulado-group', groups => groups.length), 1);
  await page.click('[data-area="todas"]');
  await wait(50);
  assert.equal(await page.$$eval('.simulado-card', cards => cards.length), 50);

  await page.click('.simulado-card a.button');
  await page.waitForSelector('.simulado-question', {visible:true});
  assert.equal(await page.$$eval('.simulado-option', options => options.length), 5);
  assert.equal(await page.$$eval('[data-question]', buttons => buttons.length), 25);
  assert.match(await text('.source-pill'), /Q\d+/);
  assert.match(await page.$eval('.question-source a', link => link.href), /^https:\/\//);
  assert.ok((await text('.question-context, .question-command')).trim().length > 20);
  await noOverflow('simulado');

  // Cronômetro opcional: liga, conta, pausa e vai para o resultado.
  assert.equal(await page.$eval('#timerToggle', button => button.getAttribute('aria-pressed')), 'false');
  assert.equal(await page.$eval('[data-timer-clock]', clock => clock.hidden), true);
  await page.click('#timerToggle');
  await wait(1200);
  assert.match(await text('[data-timer-clock]'), /^00:0[1-9]$/);
  await page.click('#timerToggle');
  const paused = await text('[data-timer-clock]');
  await wait(1100);
  assert.equal(await text('[data-timer-clock]'), paused);
  assert.match(await text('#simuladoMessage'), /pausado/i);
  await page.click('#timerToggle');
  await wait(1100);
  assert.notEqual(await text('[data-timer-clock]'), paused);

  await answerAll();
  page.once('dialog', dialog => dialog.accept());
  await page.click('#simuladoFinish');
  await page.waitForSelector('.simulado-result-head', {visible:true});
  assert.equal(await page.$$eval('.result-question', items => items.length), 25);
  const stats = await page.$$eval('.result-stat strong', values => values.map(value => Number(value.textContent)));
  assert.equal(stats.reduce((total, value) => total + value, 0), 25);
  assert.match(await text('.simulado-result-head h1'), /\/ 25/);
  assert.match(await text('.result-stat.is-time'), /tempo/);
  assert.match(await text('.result-summary'), /Desempenho por fonte/);
  await page.click('.result-question summary');
  await wait(50);
  assert.ok(await page.$('.gabarito-list'));
  await noOverflow('resultado');

  await page.goto(url + '#simulados', {waitUntil:'networkidle0'});
  await page.waitForSelector('.simulado-history-list', {visible:true});
  assert.match(await text('.simulado-history-list'), /acertos/);
  assert.match(await text('.simulado-history-list'), /Refazer/);
  assert.match(await text('.simulado-history-list'), /\d+ (s|min)/);

  for (const width of [320, 390, 768, 1024]) {
    await page.setViewport({width, height:900});
    await page.goto(url + '#simulados', {waitUntil:'networkidle0'});
    await page.waitForSelector('.simulado-card', {visible:true});
    await noOverflow(`lista ${width}px`);
    await page.goto(url + '#simulado/linguagens-01', {waitUntil:'networkidle0'});
    await page.waitForSelector('.simulado-question', {visible:true});
    await noOverflow(`simulado ${width}px`);
  }
  assert.deepEqual(errors, []);
  console.log('Lista, filtros, 25 questões, fontes, cronômetro opcional, resultado, histórico e responsividade dos simulados: OK.');
} finally { await browser.close(); }
