import assert from 'node:assert/strict';
import { subjects } from '../data.js';
import { lessons } from '../lessons.js';

const catalog = new Set(subjects.flatMap(subject => subject.modules.flatMap(module =>
  module.topics.map(topic => `${subject.id}::${module.title}::${topic}`))));
assert.equal(catalog.size, 992, 'O catálogo deve manter os 992 subtópicos da base curricular (matriz do Enem)');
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
console.log(`${catalog.size} subtópicos no catálogo; ${Object.keys(lessons).length} aulas estruturadas e validadas.`);
