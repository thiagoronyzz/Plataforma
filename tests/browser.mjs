// Requer puppeteer-core e CHROME_PATH. Veja README para execução.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({executablePath:process.env.CHROME_PATH, headless:true, args:['--no-sandbox']});
const page = await browser.newPage();
const errors=[];
page.on('pageerror', error=>errors.push(error.message));
const url=process.env.TEST_URL || 'http://localhost:4173/';
const waitView=async selector=>page.waitForSelector(selector,{visible:true});
const text=async selector=>page.$eval(selector,el=>el.textContent);
const clickLink=async selector=>{await page.click(selector);await new Promise(resolve=>setTimeout(resolve,50));};
try {
  await page.setViewport({width:1440,height:900});
  await page.goto(url,{waitUntil:'networkidle0'});
  assert.match(await text('h1'),/ENEM/);
  assert.equal(await page.$$eval('.available-list a',items=>items.length),58);
  assert.equal(await page.$eval('.brand img', image=>new URL(image.src).pathname), '/tigre-logo.png');
  const covers = await page.$$eval('.subject-thumbnail', images=>images.map(image=>({src:new URL(image.src).pathname, alt:image.alt})));
  assert.equal(covers.length,10);
  assert.equal(new Set(covers.map(image=>image.src)).size,10);
  assert.ok(covers.every(image=>image.alt === ''), 'As miniaturas decorativas não devem repetir o nome da matéria');
  // Cover images are intentionally lazy; force-load to validate all ten.
  await page.$$eval('.subject-thumbnail', images=>images.forEach(image=>{image.loading='eager';}));
  await page.waitForFunction(()=>[...document.querySelectorAll('.subject-thumbnail')].every(image=>image.complete && image.naturalWidth>0));
  for (const cover of covers) {
    const id=cover.src.split('/').pop().replace('.jpg','');
    await page.goto(url+'#materia/'+id,{waitUntil:'networkidle0'});
    await waitView('.subject-cover-image');
    assert.equal(await page.$eval('.subject-cover-image',image=>new URL(image.src).pathname),cover.src);
    await page.waitForFunction(()=>{const image=document.querySelector('.subject-cover-image');return image.complete && image.naturalWidth>0;});
  }

  // A previously saved progress entry must survive, and old direct links must still work.
  const oldKey='matematica::Fundamentos da Matemática::Sistema de Numeração Decimal';
  await page.evaluate(key=>localStorage.setItem('trilha-enem-progress-v1',JSON.stringify([key,'unknown-legacy-key'])),oldKey);
  await page.goto(url+'#subtopico/matematica/Fundamentos%20da%20Matem%C3%A1tica/Sistema%20de%20Numera%C3%A7%C3%A3o%20Decimal',{waitUntil:'networkidle0'});
  await page.reload({waitUntil:'networkidle0'});
  assert.equal(await page.$eval('#lessonComplete',element=>element.checked),true);
  await page.click('[data-tab=questions]');
  await page.click('input[name=q-0][value="2"]');
  await page.click('[data-check="0"]');
  assert.match(await text('.practice-feedback'),/Resposta correta/);
  await page.click('[data-tab=review]');await page.click('[data-tab=questions]');
  assert.equal(await page.$eval('input[name=q-0][value="2"]',element=>element.checked),true);
  assert.match(await text('.practice-feedback'),/Resposta correta/);
  await page.click('input[name=q-0][value="1"]');
  assert.equal(await page.$eval('.practice-feedback',element=>element.hidden),true);
  await page.click('[data-check="0"]');assert.match(await text('.practice-feedback'),/Resposta incorreta/);
  await page.click('#lessonComplete');
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('trilha-enem-progress-v1'))),['unknown-legacy-key']);
  await clickLink('.breadcrumbs a:nth-of-type(3)');await waitView('.topic-row');
  assert.equal(await page.$$('.topic-row').then(x=>x.length),11);
  assert.match(await text('.assessment-info'),/Uma questão dos exercícios de cada subtópico deste tema/);
  await page.click('#startQuiz');await waitView('.quiz-question');
  const correctAnswers=[2,1,2,2,3,1,1,3,1,3,0];
  for(let i=0;i<11;i++){
    await page.click(`input[name=quiz-answer][value="${correctAnswers[i]}"]`);
    if(i<10)await page.click('#quizNext');
  }
  await page.click('#quizFinish');await waitView('.result-header');
  assert.match(await text('.result-header'),/11 de 11 subtópicos avaliados/);
  assert.match(await text('.result-header h1'),/10,0/);
  assert.equal(await page.$$('.result-item').then(x=>x.length),11);
  await clickLink('.result-header a');await waitView('.history-list');
  assert.match(await text('.history-list'),/11\/11/);
  await page.click('#startQuiz');await waitView('#quizNext');for(let i=0;i<10;i++)await page.click('#quizNext');await page.click('#quizFinish');
  assert.match(await text('#quizMessage'),/Faltam 11 respostas/);
  page.once('dialog',dialog=>dialog.accept());await clickLink('.breadcrumbs a:nth-of-type(2)');await waitView('.topic-row');
  await clickLink('a[href="#inicio"]');await page.type('#homeSearchInput','Números Decimais e Operações');await page.click('#homeSearch button');await waitView('.search-results');
  assert.match(await text('.search-results'),/Números Decimais e Operações/);
  await page.evaluate(()=>[...document.querySelectorAll('.search-results li a')].find(a=>a.textContent.includes('Números Decimais e Operações')).click());await waitView('.lesson-tabs');
  assert.match(await text('h1'),/Números Decimais e Operações/);
  await page.goBack();await waitView('.search-results');assert.equal(await page.$eval('#catalog-search',el=>el.value),'Números Decimais e Operações');
  await page.goto(url+'#subtopico/matematica/Fundamentos%20da%20Matem%C3%A1tica/Fra%C3%A7%C3%B5es',{waitUntil:'networkidle0'});
  assert.match(await text('h1'),/Frações/);
  await waitView('.lesson-tabs');
  assert.equal(await page.$$('.lesson-tabs [data-tab]').then(x=>x.length),3);
  await page.click('[data-tab=questions]');
  await page.click('input[name=q-0][value="1"]');
  await page.click('[data-check="0"]');
  assert.match(await text('.practice-feedback'),/Resposta correta/);
  const razaoTheme='#tema/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs';
  await page.goto(url+razaoTheme,{waitUntil:'networkidle0'});
  await waitView('.topic-row');
  assert.equal(await page.$$('.topic-row').then(x=>x.length),6);
  assert.match(await text('.assessment-info'),/Uma questão dos exercícios de cada subtópico deste tema/);
  await page.click('#startQuiz');await waitView('.quiz-question');
  assert.match(await text('.quiz-header'),/SIMULADO DO TEMA/);
  assert.match(await text('.quiz-header'),/6 de 6 subtópicos incluídos/);
  await page.goto(url+'#subtopico/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs/Raz%C3%A3o',{waitUntil:'networkidle0'});
  await waitView('.lesson-tabs');
  assert.match(await text('h1'),/^Razão$/);
  await page.goto(url+'#tema/matematica/Porcentagem',{waitUntil:'networkidle0'});
  await waitView('.topic-row');
  assert.equal(await page.$$('.topic-row').then(x=>x.length),4);
  assert.match(await text('.assessment-info'),/Uma questão dos exercícios de cada subtópico deste tema/);
  await page.click('#startQuiz');await waitView('.quiz-question');
  assert.match(await text('.quiz-header'),/SIMULADO DO TEMA/);
  assert.match(await text('.quiz-header'),/4 de 4 subtópicos incluídos/);
  await page.goto(url+'#tema/matematica/Grandezas%20e%20Medidas',{waitUntil:'networkidle0'});
  await waitView('.topic-row');
  assert.equal(await page.$$('.topic-row').then(x=>x.length),4);
  assert.match(await text('.assessment-info'),/Uma questão dos exercícios de cada subtópico deste tema/);
  await page.click('#startQuiz');await waitView('.quiz-question');
  assert.match(await text('.quiz-header'),/SIMULADO DO TEMA/);
  assert.match(await text('.quiz-header'),/4 de 4 subtópicos incluídos/);
  await page.goto(url+'#tema/fisica/Energia%20e%20suas%20Transforma%C3%A7%C3%B5es',{waitUntil:'networkidle0'});
  await waitView('.topic-row');
  assert.equal(await page.$$('.topic-row').then(x=>x.length),5);
  assert.match(await text('.assessment-info'),/Uma questão dos exercícios de cada subtópico deste tema/);
  await page.click('#startQuiz');await waitView('.quiz-question');
  assert.match(await text('.quiz-header'),/SIMULADO DO TEMA/);
  assert.match(await text('.quiz-header'),/5 de 5 subtópicos incluídos/);
  await page.goto(url+'#tema/fisica/Vetores',{waitUntil:'networkidle0'});
  await waitView('.topic-row');
  assert.equal(await page.$$('.topic-row').then(x=>x.length),5);
  assert.match(await text('.assessment-info'),/Uma questão dos exercícios de cada subtópico deste tema/);
  await page.click('#startQuiz');await waitView('.quiz-question');
  assert.match(await text('.quiz-header'),/SIMULADO DO TEMA/);
  assert.match(await text('.quiz-header'),/5 de 5 subtópicos incluídos/);
  await page.goto(url+'#tema/fisica/Din%C3%A2mica%20I',{waitUntil:'networkidle0'});
  await waitView('.topic-row');
  assert.equal(await page.$$('.topic-row').then(x=>x.length),8);
  assert.match(await text('.assessment-info'),/Uma questão dos exercícios de cada subtópico deste tema/);
  await page.click('#startQuiz');await waitView('.quiz-question');
  assert.match(await text('.quiz-header'),/SIMULADO DO TEMA/);
  assert.match(await text('.quiz-header'),/8 de 8 subtópicos incluídos/);
  await page.goto(url+'#tema/id-inexistente/tema',{waitUntil:'networkidle0'});assert.match(await text('h1'),/não encontrada/);
  for(const width of [320,390,768,1024,1440]){
    await page.setViewport({width,height:850});
    for(const hash of ['#inicio','#materias','#materia/matematica','#tema/matematica/Fundamentos%20da%20Matem%C3%A1tica','#subtopico/matematica/Fundamentos%20da%20Matem%C3%A1tica/Sistema%20de%20Numera%C3%A7%C3%A3o%20Decimal']){
      await page.goto(url+hash,{waitUntil:'networkidle0'});
      const sizes=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
      assert.ok(sizes.scroll<=sizes.width,`${hash} em ${width}px transborda: ${JSON.stringify(sizes)}`);
    }
  }
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.setOfflineMode(true);await page.reload({waitUntil:'networkidle0'});
  assert.match(await text('h1'),/Sistema de Numeração Decimal/);
  await page.goto(url+'#materia/matematica',{waitUntil:'networkidle0'});
  await page.waitForFunction(()=>{const image=document.querySelector('.subject-cover-image');return image && image.complete && image.naturalWidth>0;});
  assert.ok(await page.$eval('.brand img',image=>image.complete && image.naturalWidth>0));
  await page.setOfflineMode(false);
  assert.deepEqual(errors,[]);
  console.log('Navegação, progresso legado, exercícios, simulado, busca, responsividade e offline: OK.');
} finally { await browser.close(); }
