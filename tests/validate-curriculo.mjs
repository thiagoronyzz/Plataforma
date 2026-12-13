// Verifica se o catálogo é derivável da Matriz de Referência do Enem (Inep/MEC, 2026):
// todo tema declara habilidades da matriz, todo código existe e toda habilidade
// obrigatória tem pelo menos um tema que a desenvolve.
import assert from 'node:assert/strict';
import { subjects } from '../data.js';
import { matriz, redacao, ancoras, areaDaMateria, derivados } from '../curriculo.js';

const areas = new Map(matriz.map(area => [area.id, area]));
const habilidades = new Map();
for (const area of matriz) {
  for (const competencia of area.competencias) {
    assert.ok(competencia.codigo && competencia.texto, `${area.id}: competência sem código ou texto`);
    for (const habilidade of competencia.habilidades) {
      const codigo = `${area.id}${habilidade.codigo}`;
      assert.ok(!habilidades.has(codigo), `Habilidade duplicada: ${codigo}`);
      assert.ok(habilidade.texto && habilidade.texto.length > 20, `${codigo}: texto incompleto`);
      habilidades.set(codigo, { ...habilidade, competencia: competencia.codigo, area: area.id });
    }
    assert.ok(competencia.habilidades.length >= 3, `${area.id}/${competencia.codigo}: competência com menos de três habilidades`);
  }
  assert.equal(area.competencias.reduce((total, c) => total + c.habilidades.length, 0), 30,
    `${area.id}: a matriz prevê 30 habilidades por área`);
}

assert.equal(redacao.length, 5, 'A prova de redação tem cinco competências');
for (const competencia of redacao) {
  assert.ok(competencia.codigo && competencia.texto && competencia.nome, `${competencia.codigo}: competência de redação incompleta`);
}

const cobertas = new Set();
const usados = new Set();
for (const subject of subjects) {
  const mapa = ancoras[subject.id];
  assert.ok(mapa, `Matéria sem ancoragem na matriz: ${subject.id}`);
  const areaId = areaDaMateria[subject.id];
  assert.ok(areaId, `Área da matriz não definida para ${subject.id}`);
  for (const tema of subject.modules) {
    const codigos = mapa[tema.title];
    assert.ok(Array.isArray(codigos) && codigos.length > 0, `Tema sem ancoragem: ${subject.id}::${tema.title}`);
    for (const codigo of codigos) {
      const chave = areaId === 'RED' ? codigo : `${areaId}${codigo}`;
      assert.ok(areaId === 'RED' ? redacao.some(item => item.codigo === codigo) : habilidades.has(chave),
        `Código inexistente na matriz: ${subject.id}::${tema.title} -> ${codigo}`);
      cobertas.add(chave);
      usados.add(chave);
    }
  }
  for (const titulo of Object.keys(mapa)) {
    assert.ok(subject.modules.some(tema => tema.title === titulo), `Ancoragem órfã: ${subject.id}::${titulo}`);
  }
}

for (const [codigo] of habilidades) {
  assert.ok(usados.has(codigo), `Habilidade sem tema no catálogo: ${codigo}`);
}
for (const competencia of redacao) {
  assert.ok(usados.has(competencia.codigo), `Competência de redação sem tema: ${competencia.codigo}`);
}

// Subtópicos acrescentados por derivação: a chave precisa existir no catálogo, a
// habilidade precisa pertencer ao tema em que o subtópico foi colocado e o objeto
// de conhecimento precisa estar descrito.
const catalogo = new Set(subjects.flatMap(subject => subject.modules.flatMap(tema =>
  tema.topics.map(topico => `${subject.id}::${tema.title}::${topico}`))));
let derivadosValidos = 0;
for (const [chave, item] of Object.entries(derivados)) {
  assert.ok(catalogo.has(chave), `Subtópico derivado fora do catálogo: ${chave}`);
  const [subjectId, temaTitulo] = chave.split('::');
  const permitidas = ancoras[subjectId][temaTitulo];
  assert.ok(permitidas, `Subtópico derivado em tema sem ancoragem: ${chave}`);
  assert.ok(Array.isArray(item.habilidades) && item.habilidades.length > 0, `${chave}: sem habilidade`);
  for (const codigo of item.habilidades) {
    assert.ok(permitidas.includes(codigo), `${chave}: habilidade ${codigo} não pertence ao tema`);
  }
  assert.ok(item.objeto && item.objeto.length > 20, `${chave}: objeto de conhecimento não descrito`);
  derivadosValidos += 1;
}

const porArea = [...areas.values()].map(area => {
  const total = area.competencias.reduce((soma, c) => soma + c.habilidades.length, 0);
  const cobertasArea = [...cobertas].filter(codigo => codigo.startsWith(area.id)).length;
  return `${area.id} ${cobertasArea}/${total}`;
});
console.log(`Base curricular: ${habilidades.size} habilidades e ${redacao.length} competências de redação; cobertura ${porArea.join(', ')}; ${subjects.length} matérias ancoradas; ${derivadosValidos} subtópicos derivados auditados.`);
