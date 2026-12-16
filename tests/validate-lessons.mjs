import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { subjects } from '../data.js';
import { lessons } from '../lessons.js';

const catalog = new Set(subjects.flatMap(subject => subject.modules.flatMap(module =>
  module.topics.map(topic => `${subject.id}::${module.title}::${topic}`))));
assert.equal(catalog.size, 1042, 'O catálogo deve manter os 1042 subtópicos derivados da matriz do Enem');
for (const [key, lesson] of Object.entries(lessons)) {
  assert.ok(catalog.has(key), `A aula ${key} deve corresponder a um subtópico`);
  assert.ok(lesson.intro && lesson.article && lesson.review, `A aula ${key} precisa de introdução, conteúdo e revisão`);
  const sections = [...lesson.article.matchAll(/<section id="([^"]+)"/g)].map(match => match[1]);
  assert.ok(sections.length >= 3, `${key}: conteúdo deve ter seções identificadas`);
  assert.equal(new Set(sections).size, sections.length, `${key}: identificadores de seção repetidos`);
  assert.ok(lesson.questions.length >= 5, `${key}: mínimo de cinco questões`);
  for (const question of lesson.questions) {
    assert.equal(question.options.length, 5, `${key}: questão sem cinco alternativas`);
    assert.equal(new Set(question.options).size, 5, `${key}: alternativas repetidas`);
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 5, `${key}: gabarito inválido`);
    assert.ok(question.question && question.explanation, `${key}: questão sem enunciado ou resolução`);
  }
}
const swSource = readFileSync(new URL('../service-worker.js', import.meta.url), 'utf8');
const appFiles = [...swSource.match(/const APP_FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(match => match[1]);
const missingFiles = appFiles.filter(file => !existsSync(new URL(`../${file === '/' ? 'index.html' : file.slice(1)}`, import.meta.url)));
assert.deepEqual(missingFiles, [], `service-worker.js lista arquivos inexistentes: ${missingFiles.join(', ')}`);
console.log(`${catalog.size} subtópicos no catálogo; ${Object.keys(lessons).length} aulas estruturadas e validadas; ${appFiles.length} arquivos do cache conferidos.`);
