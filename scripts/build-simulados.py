#!/usr/bin/env python3
"""Gera simulados-data.js a partir de provas oficiais já transcritas.

Fontes usadas (nenhuma questão é criada por este script):

1. ENEM 2009-2023 — base "desafio_enem", que transcreve as provas e os
   gabaritos oficiais do INEP e separa contexto, comando e alternativas:
   https://github.com/Alexsantossp71/desafio_enem
2. ENEM 2009-2023 — base normalizada do projeto plataforma-enem-uerj,
   usada como complemento para itens que não estão na base acima:
   https://github.com/leandroab07/plataforma-enem-uerj
3. UEA 2013-2026 (Prova Geral) — banco de questões do projeto
   vestibulares-banco-de-questoes, com gabaritos dos cadernos oficiais:
   https://github.com/codespearhead/vestibulares-banco-de-questoes

Como preparar os dados (uma vez):

    git clone --depth 1 https://github.com/Alexsantossp71/desafio_enem.git /tmp/desafio_enem
    git clone --depth 1 https://github.com/leandroab07/plataforma-enem-uerj.git /tmp/plataforma-enem-uerj
    git clone --depth 1 https://github.com/codespearhead/vestibulares-banco-de-questoes.git /tmp/codespear

Depois:

    ENEM_JSON=/tmp/plataforma-enem-uerj/content/questoes_normalizadas/enem.json \
    ENEM_MAP_GLOB='/tmp/plataforma-enem-uerj/docs/mapeamentos/enem_*.csv' \
    ENEM_DETAILS_DIR=/tmp/desafio_enem/public \
    UEA_DIR=/tmp/codespear/banco-de-questoes/UEA \
    UEA_INDEX=/tmp/codespear/banco-de-questoes/indice_tematico_questoes.json \
    python3 scripts/build-simulados.py

O resultado é determinístico para a mesma semente e as mesmas bases.

Esta é a primeira etapa: o arquivo gerado aqui traz ENEM e UEA. A FUVEST entra
depois, por `scripts/build-fuvest-simulados.py`, que lê este mesmo arquivo e
acrescenta a fatia dela (rodar esta etapa de novo apaga a FUVEST).
"""

from __future__ import annotations

import csv
import glob
import html
import json
import os
import random
import re
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

ENEM_JSON = os.environ.get('ENEM_JSON', '/tmp/plataforma-enem-uerj/content/questoes_normalizadas/enem.json')
ENEM_MAP_GLOB = os.environ.get('ENEM_MAP_GLOB', '/tmp/plataforma-enem-uerj/docs/mapeamentos/enem_*.csv')
ENEM_DETAILS_DIR = os.environ.get('ENEM_DETAILS_DIR', '/tmp/desafio_enem/public')
UEA_DIR = os.environ.get('UEA_DIR', '/tmp/codespear/banco-de-questoes/UEA')
UEA_INDEX = os.environ.get('UEA_INDEX', '/tmp/codespear/banco-de-questoes/indice_tematico_questoes.json')
OUT = os.environ.get('OUT', str(ROOT / 'simulados-data.js'))
SEED = 20261209

INEP_URL = 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos'
UEA_URL = 'https://www.uea.edu.br/'

# Erros pontuais de transcrição nas bases, conferidos nas provas oficiais.
ALTERNATIVE_FIXES = {
    'enem-2018-073': {'C': 'Emprego de armamentos sofisticados.'},
    'uea-2014-069': {'E': 'F/3'},
    # A base colou o início da alternativa seguinte ("D") no fim desta.
    'enem-2011-037': {'C': 'Ampliação da oferta de empregos nesse tipo de ambiente produtivo.'},
    # Alternativas da mesma questão terminam com ponto; esta veio sem.
    'enem-2023-039': {'E': 'Divulgação de plataformas para a criação de petição.'},
    # A base colou o LaTeX e a versão convertida do mesmo expoente.
    'enem-2019-137': {
        'A': 'Qualquer valor acima de 10⁻⁸.',
        'B': 'Qualquer valor positivo inferior a 10⁻⁷.',
        'E': 'Valores maiores que 10⁻⁸ e menores que 10⁻⁷.',
    },
    # A base trocou o ponto final da alternativa por vírgula.
    'enem-2010-025': {'A': 'A decadência do império britânico, em razão do contrabando de produtos ingleses através dos portos brasileiros.'},
}

# Itens que as bases guardam sem o texto de apoio (só o comando sobrou), o que
# deixa a questão insolúvel na tela. Foram conferidos um a um: em todos o
# enunciado começa com uma retomada ("esse morador", "desses corpos") ou pede um
# valor sem apresentar dado nenhum. Eles saem do banco e são substituídos por
# outra questão oficial completa da mesma área.
INCOMPLETE_IDS = {
    'enem-2011-030',  # comando repetiu o início do texto e a pergunta se perdeu
    'enem-2012-138',  # "um deles levou 50 laranjas..." — sem o texto inicial
    'enem-2013-139',  # comando órfão: água desperdiçada
    'enem-2014-152',  # "essa campanha" sem campanha
    'enem-2014-171',  # "no caso de carga máxima" sem a carga
    'enem-2014-175',  # intervalo de P sem definir P
    'enem-2014-180',  # "o executivo" sem o enunciado
    'enem-2015-137',  # tampo/raio sem a figura e as medidas
    'enem-2015-141',  # volume da mistura sem a embalagem
    'enem-2015-146',  # cisterna sem os dados
    'enem-2015-149',  # troféu sem a planificação
    'enem-2015-152',  # P(t) sem a tabela de produção
    'enem-2015-156',  # prestação sem o contrato
    'enem-2015-168',  # entrevistador sem o contexto
    'enem-2015-173',  # lentes sem a tabela da loja
    'enem-2015-178',  # reservatório sem o consumo da família
    'enem-2016-084',  # bandejas de alumínio/plástico sem o experimento
    'enem-2016-137',  # desenho impresso sem as medidas
    'enem-2016-146',  # picolés sem o texto de apoio
    'enem-2016-156',  # policiais sem o evento
    'enem-2016-159',  # vacinas sem as condições
    'enem-2016-160',  # liga metálica sem a tabela
    'enem-2016-163',  # densidades sem os corpos
    'enem-2016-175',  # polígonos sem a figura do artista
    'enem-2017-179',  # probabilidade de atraso sem a tabela
    'enem-2017-180',  # piscina sem o escoamento
    'enem-2023-142',  # reservatório sem o consumo de cada morador
    'enem-2023-005',  # cartum sem a imagem (só a fonte sobrou)
    'enem-2021-008',  # alternativa A com "vida vida" (transcrição repetiu a palavra)
}

ROMAN_ONLY = re.compile(r'^[IVX]{1,4}\.?$')

# Retomadas que só fazem sentido com um texto de apoio antes.
DANGLING_RE = re.compile(
    r'(de acordo com (o|a|os|as)\b|com base (no|na|nos|nas)\b|segundo o texto|conforme (o|a)\b|'
    r'nesse\b|nessa\b|nesses\b|nessas\b|desse\b|dessa\b|desses\b|dessas\b|esse\b|essa\b|'
    r'esses\b|essas\b|dessa forma|essas condições|cada morador|seu objetivo)',
    re.I,
)

AREAS = {
    'linguagens': {
        'id': 'linguagens', 'label': 'Linguagens', 'full': 'Linguagens, Códigos e suas Tecnologias',
        'subjects': ['Português', 'Literatura', 'Inglês', 'Artes'], 'tone': 'lilac', 'icon': '¶',
        'description': 'Leitura, interpretação e produção de sentido em textos, obras e línguas estrangeiras.',
    },
    'humanas': {
        'id': 'humanas', 'label': 'Humanas', 'full': 'Ciências Humanas e suas Tecnologias',
        'subjects': ['História', 'Geografia', 'Filosofia', 'Sociologia'], 'tone': 'peach', 'icon': '◷',
        'description': 'Sociedade, tempo, espaço e ideias em contextos históricos e contemporâneos.',
    },
    'natureza': {
        'id': 'natureza', 'label': 'Natureza', 'full': 'Ciências da Natureza e suas Tecnologias',
        'subjects': ['Biologia', 'Química', 'Física'], 'tone': 'mint', 'icon': '❋',
        'description': 'Vida, matéria e fenômenos naturais explicados por modelos e evidências.',
    },
    'matematica': {
        'id': 'matematica', 'label': 'Matemática', 'full': 'Matemática e suas Tecnologias',
        'subjects': ['Matemática'], 'tone': 'navy', 'icon': '∑',
        'description': 'Raciocínio quantitativo, álgebra, geometria, estatística e resolução de problemas.',
    },
    'geral': {
        'id': 'geral', 'label': 'Geral', 'full': 'Simulado geral · todas as matérias',
        'subjects': [
            'Português', 'Literatura', 'Inglês', 'Artes', 'História', 'Geografia',
            'Filosofia', 'Sociologia', 'Biologia', 'Química', 'Física', 'Matemática',
        ],
        'tone': 'sand', 'icon': '◇',
        'description': 'Questões de todas as matérias e das três bancas misturadas, no formato de uma prova completa.',
    },
}

# Como o simulado geral se distribui: uma prova inteira, de todas as matérias.
GERAL_MIX = {
    'Linguagens': 6, 'História': 4, 'Geografia': 3, 'Filosofia': 1, 'Sociologia': 2,
    'Biologia': 3, 'Química': 2, 'Física': 2, 'Matemática': 2,
}
GERAL_COUNT = 10

AREA_FOR_ENEM = {
    'linguagens': 'linguagens',
    'ciencias-humanas': 'humanas',
    'ciencias-natureza': 'natureza',
    'matematica': 'matematica',
}

SUBJECT_PREFIX = {
    'mat': 'Matemática', 'fis': 'Física', 'qui': 'Química', 'bio': 'Biologia',
    'his': 'História', 'geo': 'Geografia', 'fil': 'Filosofia', 'soc': 'Sociologia',
    'por': 'Português', 'lit': 'Literatura', 'ing': 'Inglês', 'esp': 'Espanhol', 'art': 'Artes',
}

SUBJECT_FOR_UEA = {
    'matematica': 'Matemática', 'fisica': 'Física', 'quimica': 'Química', 'biologia': 'Biologia',
    'historia': 'História', 'geografia': 'Geografia', 'filosofia': 'Filosofia', 'sociologia': 'Sociologia',
    'lingua_portuguesa': 'Português', 'literatura': 'Literatura', 'lingua_inglesa': 'Inglês', 'artes': 'Artes',
}

COMMAND_RE = re.compile(
    r'^(qual|quais|que\b|assinale|considerando|de acordo|com base|o texto|a alternativa|'
    r'analise|avalie|explique|identifique|infira|conclui|verifica|é correto|são corretas|'
    r'pode-se|um exemplo|uma explicação|o\(a\)|no texto|na tirinha|na charge|no gráfico|'
    r'na tabela|a partir|segundo o|segundo a|para o autor|para a autora|o autor|a autora|'
    r'os dados|a figura|a imagem|com o texto|sobre o|sobre a|em relação|'
    r'nesse contexto|nesse texto|nessa tirinha|uma consequência|uma causa|'
    r'o objetivo|a finalidade|o efeito|a função)',
    re.I,
)
CITATION_RE = re.compile(
    r'^(dispon[íi]vel em|acesso em|fonte\s*:|adaptado|\(adaptado\)|'
    r'[A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ .,;:&/()-]{8,})',
)


def nfd(value: str) -> str:
    return unicodedata.normalize('NFKD', value).encode('ascii', 'ignore').decode('utf-8')


def norm(value: str) -> str:
    return re.sub(r'\s+', ' ', nfd(value).lower()).strip()


def clean_text(value) -> str:
    if value is None:
        return ''
    value = str(value).replace('\r\n', '\n').replace('\r', '\n')
    value = re.sub(r'<br\s*/?>', '\n', value, flags=re.I)
    value = re.sub(r'</p\s*>', '\n\n', value, flags=re.I)
    value = re.sub(r'<p\b[^>]*>', '', value, flags=re.I)
    value = re.sub(
        r'</?(?:div|span|strong|b|em|i|sup|sub|a|ul|ol|li|table|thead|tbody|tr|td|th|h[1-6])\b[^>]*>',
        '', value, flags=re.I,
    )
    value = re.sub(r'<img\b[^>]*>', '', value, flags=re.I)
    value = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', value)
    value = re.sub(r'\[TODO[^\]]*\]', '', value, flags=re.I)
    value = html.unescape(value)
    value = unicodedata.normalize('NFC', value)
    value = value.replace('\u00a0', ' ').replace('\u200b', '').replace('\ufeff', '')
    value = value.replace('\\[', '[').replace('\\]', ']')
    value = re.sub(r'\^(?=[.,;:!?\'"”’])', '', value)
    value = re.sub(r'[ \t]+\n', '\n', value)
    value = re.sub(r'\n{3,}', '\n\n', value)
    value = re.sub(r'[ \t]{2,}', ' ', value)
    return value.strip()


def has_image_marker(value) -> bool:
    return bool(re.search(r'!\[|<img|data:image|\[TODO', value or '', re.I))


def context_key(context: str, statement: str) -> str:
    return norm((context or '') + ' ' + (statement or ''))[:280]


def split_enem_text(text: str):
    """Separa contexto e comando quando a base normalizada junta os dois."""
    paragraphs = [p.strip() for p in re.split(r'\n\s*\n', text) if p.strip()]
    if len(paragraphs) >= 2:
        last = paragraphs[-1]
        if len(last) <= 900 and not CITATION_RE.match(last):
            if COMMAND_RE.match(last):
                return '\n\n'.join(paragraphs[:-1]), last
            # Estrutura comum: contexto -> referência -> comando.
            if len(paragraphs) >= 3:
                previous = paragraphs[-2]
                if CITATION_RE.match(previous) or re.search(
                    r'(adaptado|fragmento|dispon[íi]vel em|acesso em)', previous, re.I
                ):
                    return '\n\n'.join(paragraphs[:-1]), last
            # Muitos comandos do ENEM são frases incompletas que continuam nas
            # alternativas ("... é", "... porque", "... de"). Nesses casos, o
            # último parágrafo é o comando mesmo sem palavra interrogativa.
            if last.endswith('?') or not re.search(r'[.!?]$', last):
                return '\n\n'.join(paragraphs[:-1]), last
    # Muitos itens vêm com contexto e comando separados por quebra simples.
    lines = [line.strip() for line in text.split('\n')]
    nonempty = [i for i, line in enumerate(lines) if line]
    if len(nonempty) >= 2:
        for position in nonempty[-3:]:
            line = lines[position]
            if position == 0 or len(line) < 30 or len(line) > 900:
                continue
            if CITATION_RE.match(line):
                continue
            if COMMAND_RE.match(line):
                before = '\n'.join(lines[:position]).strip()
                after = '\n'.join(lines[position:]).strip()
                if len(before) >= 40:
                    return before, after
    return text, ''


CITATION_START_RE = re.compile(
    r'^(dispon[íi]vel em|acesso em|fonte\s*:|www\.|https?://|\(?\s*adaptado|\(?\s*fragmento|'
    r'\[\.\.\.\]|…|\.\.\.)',
    re.I,
)


def is_citation_only(context: str) -> bool:
    """Contexto que sobrou só com a fonte (a imagem/texto de apoio não veio)."""
    paragraphs = [p.strip() for p in re.split(r'\n{2,}', context or '') if p.strip()]
    if not paragraphs:
        return False
    if len(paragraphs) > 1:
        return False
    only = paragraphs[0]
    if len(only) > 220:
        return False
    return bool(CITATION_START_RE.match(only))


def is_complete(item) -> bool:
    """Questão com tudo o que o aluno precisa para responder na tela."""
    if item['id'] in INCOMPLETE_IDS:
        return False
    context = (item.get('context') or '').strip()
    statement = (item.get('statement') or '').strip()
    if not statement:
        return False
    if '![' in context + statement or 'broken-image' in context + statement:
        return False
    if context and is_citation_only(context):
        return False
    if all(ROMAN_ONLY.match(option['text'].strip()) for option in item['alternatives']):
        # Alternativas do tipo I a V só funcionam se o texto de apoio listar as
        # opções; sem a lista, a questão fica sem como ser resolvida.
        if 'II' not in context + statement:
            return False
    raw = ' '.join([context, statement] + [option['text'] for option in item['alternatives']])
    # Sobra de LaTeX/transcrição quebrada (ex.: "b_{ij} = {1, se i ≠ j; 3, se i = j]").
    if re.search(r'[_^]\{', raw) or raw.count('{') != raw.count('}'):
        return False
    if item.get('exam') == 'ENEM' and not context:
        # ENEM sem texto de apoio só funciona quando o comando se sustenta
        # sozinho (traz os dados). Caso contrário falta o enunciado.
        if len(statement) < 220 and DANGLING_RE.search(statement[:120]):
            return False
        if len(statement) < 150 and not re.search(r'\d', statement):
            return False
    return True


def repair_incomplete(selections, pools, log):
    """Troca questões sem texto de apoio por outra oficial completa da área."""
    used = {item['id'] for items in selections.values() for item in items}
    used_contexts = {item['contextKey'] for items in selections.values() for item in items}
    for key in sorted(selections):
        items = selections[key]
        for index, item in enumerate(items):
            if is_complete(item):
                continue
            candidates = [
                candidate for candidate in pools.get(item['area'], [])
                if candidate['id'] not in used
                and candidate['contextKey'] not in used_contexts
                and is_complete(candidate)
            ]
            candidates.sort(key=lambda c: (
                c['exam'] != item['exam'],
                c.get('subject') != item.get('subject'),
                abs(c['year'] - item['year']),
                c['id'],
            ))
            if not candidates:
                raise RuntimeError(f'Sem substituta completa para {item["id"]} em {key}')
            replacement = candidates[0]
            items[index] = replacement
            used.add(replacement['id'])
            used_contexts.add(replacement['contextKey'])
            log.append((key, item['id'], replacement['id']))
    return log


def apply_alternative_fixes(items):
    for item in items:
        fixes = ALTERNATIVE_FIXES.get(item['id'], {})
        for option in item['alternatives']:
            if option['letter'] in fixes:
                option['text'] = fixes[option['letter']]
    return items


def enem_alternatives(raw):
    if not isinstance(raw, dict):
        return []
    options = []
    for letter in 'ABCDE':
        value = raw.get(letter)
        if value is None:
            continue
        text = clean_text(value)
        if text:
            options.append({'letter': letter, 'text': text})
    return options


def load_enem_mapping():
    mapping = {}
    for path in glob.glob(ENEM_MAP_GLOB):
        with open(path, newline='', encoding='utf-8') as handle:
            for row in csv.DictReader(handle):
                topic = row.get('topico_corrigido') or row.get('topico_sugerido') or ''
                mapping[row['id_origem']] = {
                    'topic': topic,
                    'prefix': topic.split('.')[0] if topic else '',
                    'confidence': (row.get('confianca') or '').lower(),
                }
    return mapping


def load_enem(mapping):
    """Carrega ENEM das duas bases, preferindo a que separa contexto e comando."""
    out = {}

    if os.path.isdir(ENEM_DETAILS_DIR):
        for year_dir in sorted(glob.glob(os.path.join(ENEM_DETAILS_DIR, '[0-9][0-9][0-9][0-9]'))):
            year = int(os.path.basename(year_dir))
            qdir = os.path.join(year_dir, 'questions')
            if not os.path.isdir(qdir):
                continue
            for qname in sorted(os.listdir(qdir)):
                path = os.path.join(qdir, qname, 'details.json')
                if not os.path.isfile(path):
                    continue
                with open(path, encoding='utf-8') as handle:
                    row = json.load(handle)
                if row.get('files'):
                    continue
                raw_options = row.get('alternatives') or []
                if len(raw_options) != 5 or any(option.get('file') for option in raw_options):
                    continue
                context = clean_text(row.get('context'))
                statement = clean_text(row.get('alternativesIntroduction'))
                if has_image_marker(context) or has_image_marker(statement):
                    continue
                if len(context) + len(statement) < 80:
                    continue
                options = []
                for option in raw_options:
                    text = clean_text(option.get('text'))
                    if not text:
                        break
                    options.append({'letter': option.get('letter'), 'text': text})
                if len(options) != 5 or any(option['letter'] not in 'ABCDE' for option in options):
                    continue
                answer = (row.get('correctAlternative') or '').strip().upper()
                if answer not in [option['letter'] for option in options]:
                    continue
                area = AREA_FOR_ENEM.get(row.get('discipline'))
                if not area:
                    continue
                number = int(row['index'])
                qid = f'enem-{year}-{number:03d}'
                meta = mapping.get(f'ENEM-{year}-{number:03d}', {})
                subject = SUBJECT_PREFIX.get(meta.get('prefix')) if meta.get('confidence') in ('alta', 'media') else None
                if area == 'matematica':
                    subject = 'Matemática'
                elif area == 'linguagens':
                    subject = 'Linguagens'
                out[qid] = {
                    'id': qid, 'exam': 'ENEM', 'area': area, 'subject': subject,
                    'year': year, 'number': number,
                    'areaLabel': AREAS[area]['full'],
                    'sourceLabel': f'ENEM {year} · {AREAS[area]["full"]}',
                    'sourceDisplay': f'ENEM {year} · {AREAS[area]["label"]} · Q{number}',
                    'url': INEP_URL,
                    'context': context, 'statement': statement,
                    'alternatives': options, 'answer': answer,
                    'contextKey': context_key(context, statement), 'base': 'details',
                }

    if os.path.isfile(ENEM_JSON):
        with open(ENEM_JSON, encoding='utf-8') as handle:
            rows = json.load(handle)
        seen_normalized = set()
        for row in rows:
            if row.get('qualidade') != 'ok':
                continue
            raw_text = row.get('enunciado') or ''
            if has_image_marker(raw_text) or row.get('imagens_locais'):
                continue
            if len(raw_text) < 80:
                continue
            options = enem_alternatives(row.get('alternativas'))
            if len(options) != 5:
                continue
            answer = (row.get('gabarito') or '').strip().upper()
            if answer not in [option['letter'] for option in options]:
                continue
            area = AREA_FOR_ENEM.get(row.get('area_origem'))
            if not area:
                continue
            year = int(row['ano'])
            number = int(row['numero_original'])
            qid = f'enem-{year}-{number:03d}'
            if qid in out:
                continue
            text = clean_text(raw_text)
            if len(text) < 80 or has_image_marker(text):
                continue
            context, statement = split_enem_text(text)
            key = context_key(context, statement)
            if key in seen_normalized:
                continue
            seen_normalized.add(key)
            meta = mapping.get(row['id_origem'], {})
            subject = SUBJECT_PREFIX.get(meta.get('prefix')) if meta.get('confidence') in ('alta', 'media') else None
            if area == 'matematica':
                subject = 'Matemática'
            elif area == 'linguagens':
                subject = 'Linguagens'
            out[qid] = {
                'id': qid, 'exam': 'ENEM', 'area': area, 'subject': subject,
                'year': year, 'number': number,
                'areaLabel': AREAS[area]['full'],
                'sourceLabel': f'ENEM {year} · {AREAS[area]["full"]}',
                'sourceDisplay': f'ENEM {year} · {AREAS[area]["label"]} · Q{number}',
                'url': INEP_URL,
                'context': context, 'statement': statement,
                'alternatives': options, 'answer': answer,
                'contextKey': key, 'base': 'normalized',
            }

    unique = {}
    for item in sorted(out.values(), key=lambda item: (item['base'] != 'details', item['id'])):
        if item['contextKey'] not in unique:
            unique[item['contextKey']] = item
    return list(unique.values())


def uea_question_text(question):
    contexts = []
    for block in question.get('contexto') or []:
        if block.get('mimeType') != 'text/plain':
            continue
        value = clean_text(block.get('conteudo'))
        if value:
            contexts.append(value)
    return '\n\n'.join(contexts), clean_text(question.get('comando'))


def uea_alternatives(raw):
    if not isinstance(raw, dict):
        return []
    options = []
    for letter in 'ABCDE':
        value = raw.get(letter)
        if isinstance(value, dict):
            if value.get('mimeType') != 'text/plain':
                continue
            value = value.get('conteudo')
        value = clean_text(value)
        if value:
            options.append({'letter': letter, 'text': value})
    return options


def uea_has_image(question):
    for block in question.get('contexto') or []:
        if str(block.get('mimeType', '')).startswith('image'):
            return True
    for value in (question.get('alternativas') or {}).values():
        if isinstance(value, dict) and str(value.get('mimeType', '')).startswith('image'):
            return True
    return False


def load_uea(index, variant='Geral'):
    """Carrega a Prova Geral ou as Provas Específicas (ex.: Biológicas) da UEA."""
    out = []
    seen = set()
    pattern = '*Geral*.json' if variant == 'Geral' else '*Específicas*.json'
    for path in sorted(glob.glob(os.path.join(UEA_DIR, pattern))):
        name = os.path.basename(path)[:-5]
        match = re.search(r'UEA-Macro-(\d{4})-Geral', name)
        if variant != 'Geral':
            match = re.search(r'UEA-Macro-(\d{4})-(Específicas-[A-Za-zÀ-ÿ]+)', name)
        if not match:
            continue
        year = int(match.group(1))
        if variant == 'Geral':
            source_label = f'UEA {year} · Prova Geral'
            source_display = f'UEA {year} · Geral · Q{{number}}'
            id_prefix = f'uea-{year}'
        else:
            specific = match.group(2).split('-')[-1]
            source_label = f'UEA {year} · Prova Específica ({specific})'
            source_display = f'UEA {year} · Específica · Q{{number}}'
            id_prefix = f'uea-{year}-esp'
        with open(path, encoding='utf-8') as handle:
            exam = json.load(handle)
        source_url = exam.get('fonte') or UEA_URL
        for number_raw, question in (exam.get('questoes') or {}).items():
            if uea_has_image(question):
                continue
            context, statement = uea_question_text(question)
            if has_image_marker(context) or has_image_marker(statement):
                continue
            if len(context) + len(statement) < 80:
                continue
            if not context and re.search(r'texto|tirinha|charge|quadrinho|figura|gráfico|tabela|imagem', statement, re.I):
                continue
            options = uea_alternatives(question.get('alternativas'))
            if len(options) != 5:
                continue
            answer = str((exam.get('gabarito') or {}).get(number_raw, '')).strip().upper()
            if answer not in [option['letter'] for option in options]:
                continue
            subject_info = index.get(f'{name}:{number_raw}', {})
            classifications = subject_info.get('classificacoes') or []
            if not classifications:
                continue
            subject_key = classifications[0]['caminho'][0]
            subject = SUBJECT_FOR_UEA.get(subject_key)
            if not subject:
                continue
            area = next((a for a in AREAS.values() if subject in a['subjects']), None)
            if not area:
                continue
            if area['id'] == 'linguagens':
                subject = 'Linguagens'
            key = context_key(context, statement)
            if key in seen:
                continue
            seen.add(key)
            number = int(number_raw)
            out.append({
                'id': f'{id_prefix}-{number:03d}', 'exam': 'UEA', 'area': area['id'],
                'subject': subject, 'year': year, 'number': number,
                'areaLabel': area['full'],
                'sourceLabel': source_label,
                'sourceDisplay': source_display.format(number=number),
                'url': source_url,
                'context': context, 'statement': statement,
                'alternatives': options, 'answer': answer,
                'contextKey': key, 'base': 'uea',
            })
    return out


class Picker:
    """Retira questões sem repetir e evita dois itens com o mesmo contexto."""

    def __init__(self, items, rng):
        details = [item for item in items if item.get('base') == 'details']
        others = [item for item in items if item.get('base') != 'details']
        rng.shuffle(details)
        rng.shuffle(others)
        self.items = details + others
        self.used = set()

    def take(self, n, contexts):
        if n <= 0:
            return []
        picked = []
        leftovers = []
        for item in self.items:
            if item['id'] in self.used:
                continue
            if len(picked) < n and item['contextKey'] not in contexts:
                picked.append(item)
                self.used.add(item['id'])
                contexts.add(item['contextKey'])
            else:
                leftovers.append(item)
            if len(picked) == n:
                break
        if len(picked) < n:
            for item in leftovers:
                if item['id'] in self.used:
                    continue
                if len(picked) < n:
                    picked.append(item)
                    self.used.add(item['id'])
                    contexts.add(item['contextKey'])
                if len(picked) == n:
                    break
        if len(picked) < n:
            raise RuntimeError(f'Banco insuficiente: pedi {n}, consegui {len(picked)}')
        return picked


def main():
    rng = random.Random(SEED)
    mapping = load_enem_mapping()
    enem = apply_alternative_fixes(load_enem(mapping))
    with open(UEA_INDEX, encoding='utf-8') as handle:
        index = json.load(handle)['questoes']
    uea = apply_alternative_fixes(load_uea(index))
    uea_esp = apply_alternative_fixes(load_uea(index, 'Específicas'))

    print('ENEM utilizáveis:', len(enem), Counter(item['area'] for item in enem))
    print('UEA utilizáveis:', len(uea), Counter(item['area'] for item in uea))
    print('UEA específicas utilizáveis:', len(uea_esp), Counter(item['area'] for item in uea_esp))
    print('ENEM por matéria:', Counter(item['subject'] for item in enem if item['subject']))
    print('UEA por matéria:', Counter(item['subject'] for item in uea))

    enem_pool = defaultdict(list)
    uea_pool = defaultdict(list)
    for item in enem:
        enem_pool[item['area']].append(item)
        if item['subject']:
            enem_pool[f"{item['area']}:{item['subject']}"].append(item)
    for item in uea:
        uea_pool[item['area']].append(item)
        if item['subject']:
            uea_pool[f"{item['area']}:{item['subject']}"].append(item)

    global_contexts = set()
    selections = {
        f'{area}-{number:02d}': []
        for area in ('linguagens', 'humanas', 'natureza', 'matematica')
        for number in range(1, 11)
    }
    enem_pickers = {}
    uea_pickers = {}

    def e_picker(key):
        if key not in enem_pickers:
            enem_pickers[key] = Picker(enem_pool[key], rng)
        return enem_pickers[key]

    def u_picker(key):
        if key not in uea_pickers:
            uea_pickers[key] = Picker(uea_pool[key], rng)
        return uea_pickers[key]

    # Linguagens: 23 ENEM + 2 UEA por simulado.
    for i in range(1, 11):
        key = f'linguagens-{i:02d}'
        contexts = global_contexts
        selections[key] += e_picker('linguagens').take(23, contexts)
        selections[key] += u_picker('linguagens').take(2, contexts)

    # Humanas: 8 História, 8 Geografia, 5 Filosofia e 4 Sociologia.
    # UEA: 1 His (1-8), 1 Geo (1-10), 1 Fil (1-10) e 1 Soc (9-10).
    humanas_counts = {'História': 8, 'Geografia': 8, 'Filosofia': 5, 'Sociologia': 4}
    for i in range(1, 11):
        key = f'humanas-{i:02d}'
        contexts = global_contexts
        for subject, total in humanas_counts.items():
            uea_quota = 0
            if subject == 'História' and i <= 8:
                uea_quota = 1
            elif subject in ('Geografia', 'Filosofia'):
                uea_quota = 1
            elif subject == 'Sociologia' and i >= 9:
                uea_quota = 1
            if uea_quota:
                selections[key] += u_picker(f'humanas:{subject}').take(uea_quota, contexts)
            selections[key] += e_picker(f'humanas:{subject}').take(total - uea_quota, contexts)

    # Natureza: 8 Biologia, 8 Química e 9 Física; 6 UEA por simulado.
    natureza_counts = {'Biologia': 8, 'Química': 8, 'Física': 9}
    for i in range(1, 11):
        key = f'natureza-{i:02d}'
        contexts = global_contexts
        uea_quota = {'Biologia': 1, 'Química': 3 if i % 2 else 2, 'Física': 2 if i % 2 else 3}
        for subject in ('Biologia', 'Química', 'Física'):
            selections[key] += u_picker(f'natureza:{subject}').take(uea_quota[subject], contexts)
            selections[key] += e_picker(f'natureza:{subject}').take(natureza_counts[subject] - uea_quota[subject], contexts)

    # Matemática: 19 ENEM + 6 UEA por simulado.
    for i in range(1, 11):
        key = f'matematica-{i:02d}'
        contexts = global_contexts
        selections[key] += e_picker('matematica').take(19, contexts)
        selections[key] += u_picker('matematica').take(6, contexts)

    # Questões cujo texto de apoio não veio nas bases não entram na prova:
    # são trocadas por outra questão oficial completa da mesma área.
    all_pools = defaultdict(list)
    for item in enem + uea:
        all_pools[item['area']].append(item)
    replacements = repair_incomplete(selections, all_pools, [])
    if replacements:
        print('Questões substituídas por falta de texto de apoio:', len(replacements))
        for key, old, new in replacements:
            print(f'  {key}: {old} -> {new}')

    bank = {}
    simulados = []
    for area in ('linguagens', 'humanas', 'natureza', 'matematica'):
        for number in range(1, 11):
            key = f'{area}-{number:02d}'
            questions = selections[key]
            if len(questions) != 25:
                raise RuntimeError(f'{key}: {len(questions)} questões')
            broken = [item['id'] for item in questions if not is_complete(item)]
            if broken:
                raise RuntimeError(f'{key}: questões sem texto de apoio: {broken}')
            rng.shuffle(questions)
            sources = Counter(item['exam'] for item in questions)
            mix = Counter(item['subject'] for item in questions if item['subject'])
            for item in questions:
                bank[item['id']] = {
                    'id': item['id'],
                    'area': item['area'],
                    'source': {
                        'exam': item['exam'],
                        'year': item['year'],
                        'number': item['number'],
                        'label': item['sourceLabel'],
                        'display': item['sourceDisplay'],
                        'url': item['url'],
                    },
                    'context': item['context'],
                    'statement': item['statement'],
                    'alternatives': item['alternatives'],
                    'answer': item['answer'],
                }
            simulados.append({
                'id': key,
                'number': number,
                'area': area,
                'title': f"{AREAS[area]['label']} · Simulado {number:02d}",
                'questionIds': [item['id'] for item in questions],
                'sources': dict(sources),
                'mix': dict(mix),
            })

    # Simulados gerais: 25 questões de todas as matérias, misturando as bancas.
    # A seleção usa a sobra do banco (ENEM + UEA Geral + UEA Específicas) e nunca
    # repete uma questão já usada acima.
    used_ids = {item['id'] for items in selections.values() for item in items}
    geral_pool = defaultdict(list)
    for item in enem + uea + uea_esp:
        if item['subject'] and item['id'] not in used_ids and is_complete(item):
            geral_pool[item['subject']].append(item)
    geral_rng = random.Random(SEED + 1)
    geral_pickers = {}

    def g_picker(subject):
        if subject not in geral_pickers:
            geral_pickers[subject] = Picker(geral_pool[subject], geral_rng)
        return geral_pickers[subject]

    for number in range(1, GERAL_COUNT + 1):
        key = f'geral-{number:02d}'
        questions = []
        for subject, count in GERAL_MIX.items():
            questions += g_picker(subject).take(count, global_contexts)
        if len(questions) != 25:
            raise RuntimeError(f'{key}: {len(questions)} questões')
        rng.shuffle(questions)
        for item in questions:
            bank[item['id']] = {
                'id': item['id'],
                'area': 'geral',
                'source': {
                    'exam': item['exam'],
                    'year': item['year'],
                    'number': item['number'],
                    'label': item['sourceLabel'],
                    'display': item['sourceDisplay'],
                    'url': item['url'],
                },
                'context': item['context'],
                'statement': item['statement'],
                'alternatives': item['alternatives'],
                'answer': item['answer'],
            }
        simulados.append({
            'id': key,
            'number': number,
            'area': 'geral',
            'title': f"Geral · Simulado {number:02d}",
            'questionIds': [item['id'] for item in questions],
            'sources': dict(Counter(item['exam'] for item in questions)),
            'mix': dict(Counter(item['subject'] for item in questions)),
        })

    all_questions = [bank[qid] for simulado in simulados for qid in simulado['questionIds']]
    if len(all_questions) != 1250 or len({q['id'] for q in all_questions}) != 1250:
        raise RuntimeError(f'Esperava 1.250 questões únicas, achei {len(all_questions)}.')
    if len(simulados) != 50:
        raise RuntimeError(f'Esperava 50 simulados, achei {len(simulados)}.')

    enem_years = sorted({q['source']['year'] for q in all_questions if q['source']['exam'] == 'ENEM'})
    uea_years = sorted({q['source']['year'] for q in all_questions if q['source']['exam'] == 'UEA'})
    meta = {
        'generatedAt': '2026-12-09',
        'totalSimulados': len(simulados),
        'questionsPerSimulado': 25,
        'totalQuestions': len(all_questions),
        'sources': [
            {
                'exam': 'ENEM', 'label': 'ENEM',
                'years': f'{enem_years[0]}–{enem_years[-1]}',
                'count': sum(1 for q in all_questions if q['source']['exam'] == 'ENEM'),
                'url': INEP_URL,
            },
            {
                'exam': 'UEA', 'label': 'UEA',
                'years': f'{uea_years[0]}–{uea_years[-1]}',
                'count': sum(1 for q in all_questions if q['source']['exam'] == 'UEA'),
                'url': UEA_URL,
            },
        ],
        'areas': [AREAS[a] for a in ('linguagens', 'humanas', 'natureza', 'matematica', 'geral')],
    }

    payload = {
        'simuladoMeta': meta,
        'simuladoAreas': meta['areas'],
        'simulados': simulados,
        'simuladoQuestions': bank,
    }
    lines = [
        '// Banco de simulados gerado a partir de provas oficiais (ENEM e UEA).',
        '// Nenhuma questão foi criada para esta plataforma; cada item mantém a fonte.',
        '// Gerado por scripts/build-simulados.py — não editar manualmente.',
    ]
    for name in ('simuladoMeta', 'simuladoAreas', 'simulados', 'simuladoQuestions'):
        lines.append(f'export const {name} = ' + json.dumps(payload[name], ensure_ascii=False, separators=(',', ':')) + ';')
    Path(OUT).write_text('\n'.join(lines) + '\n', encoding='utf-8')

    print('Simulados:', len(simulados))
    print('Questões únicas:', len(bank))
    print('Fontes:', Counter(q['source']['exam'] for q in all_questions))
    print('Anos ENEM:', enem_years)
    print('Anos UEA:', uea_years)
    print('Tamanho:', os.path.getsize(OUT), 'bytes')
    print('Agora rode scripts/build-fuvest-simulados.py para acrescentar a FUVEST.')
    for area in ('linguagens', 'humanas', 'natureza', 'matematica', 'geral'):
        area_sims = [s for s in simulados if s['area'] == area]
        print(area, len(area_sims), Counter(tuple(sorted(s['sources'].items())) for s in area_sims))


if __name__ == '__main__':
    main()
