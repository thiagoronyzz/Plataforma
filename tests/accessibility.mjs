import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import AxeBuilder from '@axe-core/puppeteer';
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
try {
  const page=await browser.newPage();
  const base=process.env.TEST_URL || 'http://localhost:4173/';
  const routes=['#inicio','#materias','#materia/matematica','#tema/matematica/Fundamentos%20da%20Matem%C3%A1tica','#subtopico/matematica/Fundamentos%20da%20Matem%C3%A1tica/Sistema%20de%20Numera%C3%A7%C3%A3o%20Decimal','#subtopico/matematica/Fundamentos%20da%20Matem%C3%A1tica/Fra%C3%A7%C3%B5es','#subtopico/matematica/Fundamentos%20da%20Matem%C3%A1tica/Potencia%C3%A7%C3%A3o','#subtopico/matematica/Fundamentos%20da%20Matem%C3%A1tica/Radicia%C3%A7%C3%A3o','#subtopico/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs/Raz%C3%A3o','#subtopico/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs/Propor%C3%A7%C3%A3o','#subtopico/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs/Grandezas%20Diretamente%20e%20Inversamente%20Proporcionais','#subtopico/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs/Regra%20de%20Tr%C3%AAs%20Simples','#subtopico/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs/Regra%20de%20Tr%C3%AAs%20Composta','#subtopico/matematica/Raz%C3%A3o%2C%20Propor%C3%A7%C3%A3o%20e%20Regra%20de%20Tr%C3%AAs/Divis%C3%A3o%20Proporcional','#subtopico/matematica/Porcentagem/Conceito%20de%20Porcentagem','#subtopico/matematica/Porcentagem/C%C3%A1lculo%20de%20Porcentagem','#subtopico/matematica/Porcentagem/Aumentos%20e%20Redu%C3%A7%C3%B5es%20Sucessivas','#subtopico/matematica/Porcentagem/Porcentagem%20Reversa','#subtopico/matematica/Grandezas%20e%20Medidas/Unidades%20de%20Medida%20e%20Convers%C3%B5es','#subtopico/matematica/Grandezas%20e%20Medidas/Nota%C3%A7%C3%A3o%20Cient%C3%ADfica','#subtopico/matematica/Grandezas%20e%20Medidas/Escalas','#subtopico/matematica/Grandezas%20e%20Medidas/Vaz%C3%A3o'];
  for (const route of routes) {
    await page.goto(base+route,{waitUntil:'networkidle0'});
    await page.waitForSelector('h1');
    const result=await new AxeBuilder(page).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    assert.deepEqual(result.violations.map(v=>({id:v.id,impact:v.impact,html:v.nodes.map(n=>n.html)})),[],route);
  }
  await page.click('[data-tab=questions]');
  for (const view of ['exercícios','simulado']) {
    if (view === 'simulado') { await page.goto(base+'#tema/matematica/Fundamentos%20da%20Matem%C3%A1tica',{waitUntil:'networkidle0'}); await page.click('#startQuiz'); await page.waitForSelector('.quiz-question'); }
    const result=await new AxeBuilder(page).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    assert.deepEqual(result.violations.map(v=>({id:v.id,impact:v.impact,html:v.nodes.map(n=>n.html)})),[],view);
  }
  console.log('Verificações automáticas WCAG nas telas e fluxos de estudo: OK.');
} finally {await browser.close();}
