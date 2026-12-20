#!/usr/bin/env python3
"""Acrescenta à base de simulados as questões da FUVEST (1ª fase).

Este script é a segunda etapa do gerador: ele lê o `simulados-data.js` já
produzido por `scripts/build-simulados.py` (ENEM e UEA) e acrescenta a parte
da FUVEST, sem tocar nas questões existentes. Rodar de novo é seguro: a fatia
da FUVEST é descartada e refeita a cada execução.

Fonte (transcrição das provas oficiais publicadas pela FUVEST):

    git clone --depth 1 https://github.com/RafaelPeixoto01/simulado-fuvest.git /tmp/simfuvest

Cada prova está em `data/provas/<edição>/prova.yaml`, com o enunciado em
blocos de texto, as cinco alternativas, o gabarito e as figuras referenciadas
como `figura: arquivo.webp`.

Regras de entrada (as mesmas da revisão das questões do ENEM/UEA):

- só entram itens completos: comando presente, cinco alternativas em texto e
  gabarito entre elas;
- itens que dependem de imagem (enunciado, texto de apoio ou alternativa com
  figura) ficam de fora, porque a plataforma não exibe as figuras da prova;
- itens cujo texto remete a uma figura/gráfico/tabela que não veio também
  ficam de fora — nada é completado ou reescrito aqui.

Uso:

    pip install pyyaml   # única dependência fora da biblioteca padrão
    python3 scripts/build-fuvest-simulados.py            # grava simulados-data.js
    python3 scripts/build-fuvest-simulados.py --dry-run  # só relata os números

Variáveis de ambiente: FUVEST_DIR (provas), OUT (arquivo de saída), SEED.
"""

from __future__ import annotations

import json
import os
import random
import re
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
FUVEST_DIR = os.environ.get('FUVEST_DIR', '/tmp/simfuvest/data/provas')
OUT = os.environ.get('OUT', str(ROOT / 'simulados-data.js'))
SEED = int(os.environ.get('SEED', '20261209'))

FUVEST_URL = 'https://www.fuvest.br/provas-e-gabaritos/'

AREA = {
    'id': 'fuvest',
    'label': 'FUVEST',
    'full': 'FUVEST · 1ª fase',
    'subjects': [
        'Português', 'Literatura', 'Inglês', 'História', 'Geografia',
        'Filosofia', 'Sociologia', 'Biologia', 'Química', 'Física', 'Matemática',
    ],
    'tone': 'sky',
    'icon': '◆',
    'description': 'Prova da Fundação Universitária para o Vestibular (USP), com questões de todas as matérias do ensino médio.',
}

SUBJECT_FOR_FUVEST = {
    'portugues': 'Português',
    'literatura': 'Literatura',
    'ingles': 'Inglês',
    'historia': 'História',
    'geografia': 'Geografia',
    'filosofia': 'Filosofia',
    'sociologia': 'Sociologia',
    'biologia': 'Biologia',
    'quimica': 'Química',
    'fisica': 'Física',
    'matematica': 'Matemática',
}

# Como cada simulado da FUVEST se distribui: as proporções seguem a prova real
# (mais Português e História, menos Física), arredondadas para 25 questões.
MIX = {
    'Português': 7,
    'História': 6,
    'Matemática': 3,
    'Inglês': 2,
    'Química': 2,
    'Biologia': 2,
    'Geografia': 2,
    'Física': 1,
}
TOTAL = sum(MIX.values())

FIGURE_WORDS = re.compile(
    r'(figura|gráfico|tabela|imagem|mapa|charge|tirinha|quadrinho|quadrinhos|'
    r'esquema|diagrama|ilustração|fotografia|obra|cartaz|anúncio)\s+'
    r'(a seguir|abaixo|ao lado|acima|anterior|seguinte|deste|desta)',
    re.I,
)


def nfd(value: str) -> str:
    return unicodedata.normalize('NFKD', value).encode('ascii', 'ignore').decode('utf-8')


def clean(value) -> str:
    if value is None:
        return ''
    text = str(value).replace('\r\n', '\n').replace('\r', '\n')
    text = unicodedata.normalize('NFC', text).replace('\u00a0', ' ')
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()


def context_key(context: str, statement: str) -> str:
    return re.sub(r'\s+', ' ', nfd((context or '') + ' ' + (statement or '')).lower())[:280]


def blocks_text(blocks) -> str:
    parts = []
    for block in blocks or []:
        if not isinstance(block, dict):
            continue
        if 'figura' in block:
            continue
        value = clean(block.get('texto'))
        if value:
            parts.append(value)
    return '\n\n'.join(parts).strip()


def has_figure(blocks) -> bool:
    return any(isinstance(block, dict) and 'figura' in block for block in (blocks or []))


def to_number(value):
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def bad_alternative(text: str) -> bool:
    if not text:
        return True
    if text.endswith(','):
        return True
    if re.search(r'\.[ ]+[A-E]$', text):
        return True
    if re.search(r'\b(\w{3,})\s+\1\b', text, re.I):
        return True
    return False


def usable(item) -> bool:
    if not item['statement'] or len(item['statement']) < 30:
        return False
    if len(item['context']) + len(item['statement']) < 80:
        return False
    if re.search(r'(\.\.\.|…)$', item['statement']):
        return False
    raw = ' '.join([item['context'], item['statement']] + [option['text'] for option in item['alternatives']])
    if re.search(r'[_^]\{', raw) or raw.count('{') != raw.count('}'):
        return False
    if FIGURE_WORDS.search(item['context'] or '') or FIGURE_WORDS.search(item['statement']):
        return False
    if any(bad_alternative(option['text']) for option in item['alternatives']):
        return False
    texts = [option['text'].strip().lower() for option in item['alternatives']]
    if len(set(texts)) != 5:
        return False
    return True


def load_fuvest():
    """Lê as provas em YAML e devolve só os itens que se sustentam sem imagem."""
    items = []
    seen = set()
    seen_contexts = set()
    rejected = Counter()
    for path in sorted(Path(FUVEST_DIR).glob('*/prova.yaml')):
        edition = path.parent.name
        with open(path, encoding='utf-8') as handle:
            exam = yaml.safe_load(handle)
        bases = {base.get('id'): base for base in exam.get('textos_base') or []}
        year_match = re.search(r'(\d{4})', edition)
        if not year_match:
            continue
        year = int(year_match.group(1))
        version = edition[len(year_match.group(0)):] or 'V'
        for question in exam.get('questoes') or []:
            if question.get('anulada') or question.get('pendencias'):
                rejected['anulada/pendência'] += 1
                continue
            number = to_number(question.get('numero'))
            if not number:
                rejected['sem número'] += 1
                continue
            subject = SUBJECT_FOR_FUVEST.get(str(question.get('disciplina') or '').lower())
            if not subject:
                rejected['disciplina fora do mapa'] += 1
                continue
            if has_figure(question.get('enunciado')):
                rejected['enunciado com figura'] += 1
                continue
            alternatives_raw = question.get('alternativas') or {}
            if any(isinstance(value, dict) and 'figura' in value for value in alternatives_raw.values()):
                rejected['alternativa com figura'] += 1
                continue
            base = bases.get(question.get('texto_base')) if question.get('texto_base') else None
            if base is not None and has_figure(base.get('conteudo')):
                rejected['texto de apoio com figura'] += 1
                continue
            context = blocks_text(base.get('conteudo')) if base else ''
            statement = blocks_text(question.get('enunciado'))
            options = []
            for letter in 'ABCDE':
                value = alternatives_raw.get(letter) or {}
                text = clean(value.get('texto')) if isinstance(value, dict) else ''
                if not text:
                    break
                options.append({'letter': letter, 'text': text})
            if len(options) != 5:
                rejected['alternativas incompletas'] += 1
                continue
            answer = str(question.get('resposta') or '').strip().upper()
            if answer not in [option['letter'] for option in options]:
                rejected['gabarito ausente'] += 1
                continue
            qid = f'fuvest-{year}-{version.lower()}-{number:03d}'
            if qid in seen:
                rejected['id repetido'] += 1
                continue
            # A FUVEST publica, além das provas, simulados oficiais com gabarito.
            # Eles entram identificados como tal, para o aluno saber a origem.
            if str(exam.get('tipo') or '').lower() == 'simulado':
                edition_label = f"Simulado {exam.get('edicao')}" if exam.get('edicao') else 'Simulado'
                source_label = f'FUVEST {year} · {edition_label} oficial'
                source_display = f'FUVEST {year} · {edition_label} · Q{number}'
            else:
                source_label = f'FUVEST {year} · 1ª fase'
                source_display = f'FUVEST {year} · 1ª fase · Q{number}'
            item = {
                'id': qid, 'exam': 'FUVEST', 'area': AREA['id'], 'subject': subject,
                'year': year, 'number': number, 'edition': edition,
                'areaLabel': AREA['full'],
                'sourceLabel': source_label,
                'sourceDisplay': source_display,
                'url': FUVEST_URL,
                'context': context, 'statement': statement,
                'alternatives': options, 'answer': answer,
                'contextKey': context_key(context, statement),
            }
            if not usable(item):
                rejected['texto insuficiente'] += 1
                continue
            if item['contextKey'] in seen_contexts:
                rejected['texto repetido'] += 1
                continue
            seen.add(qid)
            seen_contexts.add(item['contextKey'])
            items.append(item)
    return items, rejected


def load_bank(path):
    """Lê os exports do simulados-data.js sem executar o arquivo."""
    data = {}
    for line in Path(path).read_text(encoding='utf-8').splitlines():
        match = re.match(r'^export const (\w+) = (.+);$', line)
        if match:
            data[match.group(1)] = json.loads(match.group(2))
    for name in ('simuladoMeta', 'simuladoAreas', 'simulados', 'simuladoQuestions'):
        if name not in data:
            raise SystemExit(f'{path} não tem o export {name}; rode antes o build-simulados.py')
    return data


def strip_fuvest(data):
    """Remove a fatia da FUVEST para que a etapa possa rodar de novo."""
    data['simulados'] = [s for s in data['simulados'] if s['area'] != AREA['id']]
    data['simuladoAreas'] = [a for a in data['simuladoAreas'] if a['id'] != AREA['id']]
    data['simuladoMeta']['areas'] = [a for a in data['simuladoMeta']['areas'] if a['id'] != AREA['id']]
    data['simuladoMeta']['sources'] = [s for s in data['simuladoMeta']['sources'] if s['exam'] != 'FUVEST']
    data['simuladoQuestions'] = {
        qid: question for qid, question in data['simuladoQuestions'].items()
        if question['source']['exam'] != 'FUVEST'
    }
    return data


def main():
    dry_run = '--dry-run' in sys.argv
    items, rejected = load_fuvest()
    pool = defaultdict(list)
    for item in items:
        pool[item['subject']].append(item)
    print('FUVEST utilizáveis:', len(items), 'de', sum(1 for _ in items) + sum(rejected.values()))
    print('Descartados:', dict(rejected))
    print('Por matéria:', {subject: len(pool[subject]) for subject in MIX})

    simulados_count = min(
        [len(pool[subject]) // count for subject, count in MIX.items()] + [10]
    )
    print('Simulados possíveis:', simulados_count, 'de 25 questões')

    rng = random.Random(SEED)
    for subject in MIX:
        rng.shuffle(pool[subject])
    # Ordem de consumo fixa por matéria: cada simulado retira a próxima fatia,
    # alternando as provas de origem para os simulados não ficarem com um ano só.
    cursors = {subject: 0 for subject in MIX}
    picks = []
    for number in range(1, simulados_count + 1):
        questions = []
        for subject, count in MIX.items():
            chosen = []
            while len(chosen) < count:
                index = cursors[subject]
                if index >= len(pool[subject]):
                    raise SystemExit(f'Banco insuficiente de {subject}')
                chosen.append(pool[subject][index])
                cursors[subject] = index + 1
            questions.extend(chosen)
        rng.shuffle(questions)
        picks.append((number, questions))

    if dry_run:
        for number, questions in picks:
            print(f'fuvest-{number:02d}:', Counter(item['subject'] for item in questions))
        print('Total de questões:', sum(len(q) for _, q in picks))
        return

    data = strip_fuvest(load_bank(OUT))
    bank = data['simuladoQuestions']
    simulados = data['simulados']
    for number, questions in picks:
        for item in questions:
            bank[item['id']] = {
                'id': item['id'],
                'area': item['area'],
                'source': {
                    'exam': item['exam'], 'year': item['year'], 'number': item['number'],
                    'label': item['sourceLabel'], 'display': item['sourceDisplay'], 'url': item['url'],
                },
                'context': item['context'], 'statement': item['statement'],
                'alternatives': item['alternatives'], 'answer': item['answer'],
            }
        simulados.append({
            'id': f'fuvest-{number:02d}',
            'number': number,
            'area': AREA['id'],
            'title': f"{AREA['label']} · Simulado {number:02d}",
            'questionIds': [item['id'] for item in questions],
            'sources': dict(Counter(item['exam'] for item in questions)),
            'mix': dict(Counter(item['subject'] for item in questions)),
        })

    meta = data['simuladoMeta']
    # A FUVEST entra antes do grupo "geral" para a tela ficar com as áreas do
    # ENEM, o vestibular e, por último, os simulados mistos.
    def inserir(lista):
        indice = next((i for i, area in enumerate(lista) if area['id'] == 'geral'), len(lista))
        lista.insert(indice, AREA)

    inserir(meta['areas'])
    inserir(data['simuladoAreas'])
    all_questions = [bank[qid] for simulado in simulados for qid in simulado['questionIds']]
    years = sorted({item['year'] for item in items})
    meta['sources'].append({
        'exam': 'FUVEST', 'label': 'FUVEST · 1ª fase',
        'years': f'{years[0]}–{years[-1]}',
        'count': sum(1 for question in all_questions if question['source']['exam'] == 'FUVEST'),
        'url': FUVEST_URL,
    })
    meta['totalSimulados'] = len(simulados)
    meta['totalQuestions'] = len(all_questions)

    payload = {
        'simuladoMeta': meta,
        'simuladoAreas': data['simuladoAreas'],
        'simulados': simulados,
        'simuladoQuestions': bank,
    }
    lines = [
        '// Banco de simulados gerado a partir de provas oficiais (ENEM, UEA e FUVEST).',
        '// Nenhuma questão foi criada para esta plataforma; cada item mantém a fonte.',
        '// Gerado por scripts/build-simulados.py (ENEM/UEA) e scripts/build-fuvest-simulados.py (FUVEST) — não editar manualmente.',
    ]
    for name in ('simuladoMeta', 'simuladoAreas', 'simulados', 'simuladoQuestions'):
        lines.append(f'export const {name} = ' + json.dumps(payload[name], ensure_ascii=False, separators=(',', ':')) + ';')
    Path(OUT).write_text('\n'.join(lines) + '\n', encoding='utf-8')

    print('Simulados:', len(simulados), '| questões:', len(all_questions))
    print('Fontes:', Counter(question['source']['exam'] for question in all_questions))
    print('Tamanho:', os.path.getsize(OUT), 'bytes')


if __name__ == '__main__':
    main()
