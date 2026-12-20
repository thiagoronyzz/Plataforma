// Validação estrutural e de integridade dos 60 simulados oficiais (ENEM, UEA e FUVEST).
// Além da estrutura, garante que nenhuma questão chegue à tela sem o texto
// de apoio de que depende (comando órfão, contexto só com a fonte, etc.).
// Uso: node tests/validate-simulados.mjs
import assert from 'node:assert/strict';
import {simulados, simuladoQuestions, simuladoAreas, simuladoMeta} from '../simulados-data.js';

const areas = new Map(simuladoAreas.map(area => [area.id, area]));
const CITATION_ONLY = /^(dispon[íi]vel em|acesso em|fonte\s*:|www\.|https?:\/\/|\(?\s*adaptado|\(?\s*fragmento|\[\.\.\.\]|…|\.\.\.)/i;
// Retomadas que só fazem sentido se houver um texto de apoio antes.
const DANGLING = /(?:de acordo com (?:o|a|os|as)|com base (?:no|na|nos|nas)|segundo o texto|conforme (?:o|a)|nesse|nessa|nesses|nessas|desse|dessa|desses|dessas|esse|essa|esses|essas|cada morador|seu objetivo)\b/i;

function onlyCitation(context) {
  const paragraphs = context.split(/\n{2,}/).map(part => part.trim()).filter(Boolean);
  return paragraphs.length === 1 && context.length <= 220 && CITATION_ONLY.test(paragraphs[0]);
}
const allIds = new Set();
const fullTexts = new Map();
let enem = 0;
let uea = 0;
let fuvest = 0;

assert.equal(simulados.length, 60, 'Devem existir 60 simulados');
assert.equal(simuladoMeta.totalSimulados, 60);
assert.equal(simuladoMeta.questionsPerSimulado, 25);
assert.equal(simuladoMeta.totalQuestions, 1500);
assert.equal(Object.keys(simuladoQuestions).length, 1500, 'Devem existir 1.500 questões únicas');
assert.deepEqual(simuladoMeta.sources.map(source => source.exam), ['ENEM', 'UEA', 'FUVEST']);

for (const area of simuladoAreas) {
  assert.ok(areas.has(area.id), `Área inválida: ${area.id}`);
  assert.ok(Array.isArray(area.subjects) && area.subjects.length, `Área sem matérias: ${area.id}`);
  assert.equal(simulados.filter(simulado => simulado.area === area.id).length, 10, `A área ${area.id} deve ter 10 simulados`);
}

for (const simulado of simulados) {
  const area = areas.get(simulado.area);
  assert.ok(area, `Simulado sem área válida: ${simulado.id}`);
  assert.match(simulado.id, new RegExp(`^${simulado.area}-\\d{2}$`));
  assert.equal(simulado.title, `${area.label} · Simulado ${String(simulado.number).padStart(2, '0')}`);
  assert.equal(simulado.questionIds.length, 25, `${simulado.id} deve ter 25 questões`);
  assert.equal(new Set(simulado.questionIds).size, 25, `${simulado.id} tem questões repetidas`);
  assert.equal(Object.values(simulado.sources).reduce((total, count) => total + count, 0), 25, `${simulado.id}: fontes não somam 25`);
  if (simulado.area === 'fuvest') {
    assert.deepEqual(simulado.sources, {FUVEST: 25}, `${simulado.id}: só entram questões da FUVEST`);
  } else {
    assert.ok(simulado.sources.ENEM > 0 && simulado.sources.UEA > 0, `${simulado.id} deve misturar ENEM e UEA`);
  }
  assert.equal(Object.values(simulado.mix).reduce((total, count) => total + count, 0), 25, `${simulado.id}: mix não soma 25`);
  const expectedMix = {
    linguagens: {Linguagens:25},
    humanas: {Filosofia:5, Geografia:8, 'História':8, Sociologia:4},
    natureza: {Biologia:8, 'Física':9, 'Química':8},
    matematica: {'Matemática':25},
    fuvest: {'Português':7, 'História':6, 'Matemática':3, 'Inglês':2, 'Química':2, 'Biologia':2, 'Geografia':2, 'Física':1},
    geral: {'Linguagens':6, 'História':4, 'Geografia':3, 'Filosofia':1, 'Sociologia':2, 'Biologia':3, 'Química':2, 'Física':2, 'Matemática':2},
  }[simulado.area];
  assert.deepEqual(Object.fromEntries(Object.entries(simulado.mix).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'))), expectedMix, `${simulado.id}: mix de matérias inesperado`);

  for (const id of simulado.questionIds) {
    const question = simuladoQuestions[id];
    assert.ok(question, `${simulado.id}: questão ausente ${id}`);
    assert.ok(!allIds.has(id), `Questão repetida entre simulados: ${id}`);
    allIds.add(id);
    assert.equal(question.id, id);
    assert.equal(question.area, simulado.area, `${id}: área divergente`);
    assert.ok(['ENEM', 'UEA', 'FUVEST'].includes(question.source.exam), `${id}: exame inválido`);
    assert.ok(Number.isInteger(question.source.year) && question.source.year >= 2009, `${id}: ano inválido`);
    assert.ok(Number.isInteger(question.source.number) && question.source.number > 0, `${id}: número inválido`);
    assert.equal(typeof question.source.label, 'string');
    assert.match(question.source.label, new RegExp(`${question.source.exam} ${question.source.year}`), `${id}: rótulo sem exame/ano`);
    assert.match(question.source.display, new RegExp(`Q${question.source.number}`), `${id}: display sem número`);
    assert.match(question.source.url, /^https:\/\//, `${id}: URL de fonte inválida`);
    const context = (question.context || '').trim();
    const statement = (question.statement || '').trim();
    assert.ok(statement.length > 0, `${id}: comando vazio (só sobrou o texto de apoio)`);
    assert.ok(context.length + statement.length >= 80, `${id}: enunciado muito curto`);
    assert.ok(!/\.\.\.$|…$/.test(statement), `${id}: comando termina em reticências`);
    assert.ok(!onlyCitation(context), `${id}: contexto só com a fonte, sem o texto de apoio`);
    const rawText = [context, statement, ...question.alternatives.map(item => item.text)].join(' ');
    assert.ok(!/[_^]\{/.test(rawText), `${id}: sobra de LaTeX no texto`);
    assert.equal((rawText.match(/\{/g) || []).length, (rawText.match(/\}/g) || []).length, `${id}: chaves desbalanceadas`);
    if (question.source.exam === 'ENEM' && !context) {
      // Sem contexto, o comando precisa trazer os dados: não pode começar com
      // uma retomada ("esse morador", "com base nas informações") nem ser curto
      // demais para se sustentar sozinho.
      assert.ok(!(statement.length < 220 && DANGLING.test(statement.slice(0, 120))), `${id}: comando retoma um texto que não veio`);
      assert.ok(!(statement.length < 150 && !/\d/.test(statement)), `${id}: comando curto e sem dados`);
    }
    assert.ok(Array.isArray(question.alternatives) && question.alternatives.length === 5, `${id}: deve ter 5 alternativas`);
    assert.deepEqual(question.alternatives.map(item => item.letter), ['A', 'B', 'C', 'D', 'E'], `${id}: letras fora de ordem`);
    assert.ok(question.alternatives.some(item => item.letter === question.answer), `${id}: gabarito não está entre as alternativas`);
    assert.ok(question.alternatives.every(item => item.text.trim().length > 0), `${id}: alternativa vazia`);
    for (const alternative of question.alternatives) {
      const text = alternative.text.trim();
      assert.ok(!/\.[ ]+[A-E]$/.test(text), `${id}: alternativa ${alternative.letter} termina com letra solta`);
      assert.ok(!/,$/.test(text), `${id}: alternativa ${alternative.letter} cortada por vírgula`);
      // \b é ASCII no JavaScript: sem as fronteiras Unicode, "ruídos dos" casaria
      // como "dos dos" e reprovaria alternativa correta.
      assert.ok(!/(?<![\p{L}\p{N}])(\p{L}{3,})\s+\1(?![\p{L}\p{N}])/iu.test(text), `${id}: alternativa ${alternative.letter} repete palavra`);
    }
    assert.equal(new Set(question.alternatives.map(item => item.text.trim().toLocaleLowerCase('pt-BR'))).size, 5, `${id}: alternativas repetidas`);
    assert.ok(!/\[TODO\]|\{\{|\}\}/i.test(`${question.context} ${question.statement} ${question.alternatives.map(item => item.text).join(' ')}`), `${id}: marcador de rascunho`);
    assert.ok(!/!\[[^\]]*\]\(/.test(question.context + question.statement), `${id}: imagem markdown no enunciado`);
    assert.ok(!/<img\b|<figure\b/i.test(question.context + question.statement), `${id}: imagem HTML no enunciado`);
    const textKey = `${question.context} ${question.statement}`.replace(/\s+/g, ' ').trim();
    assert.ok(!fullTexts.has(textKey), `${id}: texto repetido com ${fullTexts.get(textKey)}`);
    fullTexts.set(textKey, id);
    if (question.source.exam === 'ENEM') enem += 1;
    else if (question.source.exam === 'UEA') uea += 1;
    else fuvest += 1;
  }
}

assert.equal(allIds.size, 1500, 'Devem existir 1.500 IDs únicos');
assert.equal(enem + uea + fuvest, 1500, 'Todas as questões devem ter fonte');
assert.equal(enem, simulados.reduce((total, simulado) => total + (simulado.sources.ENEM || 0), 0), 'Total ENEM divergente');
assert.equal(uea, simulados.reduce((total, simulado) => total + (simulado.sources.UEA || 0), 0), 'Total UEA divergente');
assert.equal(fuvest, simulados.reduce((total, simulado) => total + (simulado.sources.FUVEST || 0), 0), 'Total FUVEST divergente');
assert.ok(enem >= 800 && uea >= 150 && fuvest >= 250, 'Distribuição inesperada de fontes');
const withContext = Object.values(simuladoQuestions).filter(question => (question.context || '').trim().length > 0);
assert.ok(withContext.length >= 1100, `Poucas questões com texto de apoio: ${withContext.length}`);
console.log(`OK: ${simulados.length} simulados, ${allIds.size} questões únicas, ${enem} ENEM, ${uea} UEA, ${fuvest} FUVEST`);
