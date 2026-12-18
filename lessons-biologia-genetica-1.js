// Conteúdo autoral por subtópico, escrito para quem está começando do zero.
export const biologiaGenetica1 = {
  'biologia::Genética e Biotecnologia::Conceitos Fundamentais': {
    intro: 'O vocabulário mínimo para não se perder em nenhum exercício de genética.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Genética é o estudo da hereditariedade: como características passam de pais para filhos.</p>
      <p>Ela começou com Gregor Mendel e suas ervilhas, no século XIX.</p>
      <p>Antes de resolver qualquer cruzamento, é preciso dominar seis palavras.</p>
      <p>Sem esse vocabulário, todo exercício vira adivinhação.</p></section>

      <section id="gene"><h2>Gene</h2>
      <p>É um trecho de DNA que codifica uma informação.</p>
      <p>Genes ocupam posições específicas nos cromossomos, chamadas loci.</p>
      <p>Um gene pode ter versões diferentes, os alelos.</p>
      <p>Exemplo: o gene da cor dos olhos tem alelos para olho castanho e para olho azul.</p></section>

      <section id="alelo"><h2>Alelo</h2>
      <p>Alelo é cada versão de um gene.</p>
      <p>Em organismos diploides, há dois alelos para cada gene, um de cada progenitor.</p>
      <p>Podem ser iguais (homozigoto) ou diferentes (heterozigoto).</p>
      <p>Alelos ocupam o mesmo locus em cromossomos homólogos.</p></section>

      <section id="genotipo"><h2>Genótipo e fenótipo</h2>
      <p>Genótipo é a constituição genética, representada por letras: AA, Aa, aa.</p>
      <p>Fenótipo é a característica observável: cor, forma, presença de uma doença.</p>
      <p>Fenótipo = genótipo + ambiente.</p>
      <p>Por isso gêmeos idênticos podem ter fenótipos diferentes com o tempo.</p></section>

      <section id="dominancia"><h2>Dominante e recessivo</h2>
      <p>Alelo dominante se manifesta mesmo em dose única: Aa mostra a característica.</p>
      <p>Alelo recessivo só se manifesta em dose dupla: aa.</p>
      <p>Dominância não significa "mais forte" nem "melhor".</p>
      <p>É apenas uma relação de expressão.</p></section>

      <section id="homologos"><h2>Cromossomos homólogos</h2>
      <p>São pares com a mesma sequência de loci.</p>
      <p>Um vem do pai, outro da mãe.</p>
      <p>Durante a meiose, eles se separam, e cada gameta recebe um de cada par.</p>
      <p>Esse é o princípio que sustenta a primeira lei de Mendel.</p></section>

      <section id="notacao"><h2>Como escrever</h2>
      <p>Use letras maiúsculas para o dominante e minúsculas para o recessivo.</p>
      <p>AA: homozigoto dominante. Aa: heterozigoto. aa: homozigoto recessivo.</p>
      <p>Quando há mais de dois alelos, usa-se sobrescrito: IA, IB, i.</p>
      <p>Padronize a notação na resolução inteira; trocar no meio gera erro.</p></section>

      <section id="probabilidade"><h2>Probabilidade já aparece aqui</h2>
      <p>Cada gameta recebe um alelo de cada par, com 50% de chance.</p>
      <p>Em um cruzamento Aa × Aa, a probabilidade de aa é 1/4.</p>
      <p>Probabilidades se multiplicam quando os eventos são independentes.</p>
      <p>Esse raciocínio será usado em todos os exercícios.</p></section>

      <section id="exemplo"><h2>Um exemplo resolvido</h2>
      <p>Dois pais heterozigotos (Aa) para uma característica recessiva têm filhos.</p>
      <p>Cruzamento: A × a e A × a, formando AA, Aa, Aa, aa.</p>
      <p>Proporção genotípica: 1 AA : 2 Aa : 1 aa.</p>
      <p>Proporção fenotípica: 3 com a característica dominante para 1 com a recessiva.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Identificar genótipo e fenótipo a partir de uma situação é o ponto de partida.</p>
      <p>Reconhecer homozigoto e heterozigoto é básico e cobrado sempre.</p>
      <p>A interpretação de heredogramas começa por esses conceitos.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Dominante é o alelo mais comum na população."</strong> Nem sempre; são coisas diferentes.</p>
      <p><strong>"Fenótipo é só o que se vê a olho nu."</strong> Inclui exames e medidas.</p>
      <p><strong>"Homozigoto é sempre dominante."</strong> Existe homozigoto recessivo (aa).</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Locus:</strong> posição do gene no cromossomo.</p>
      <p><strong>Genótipo:</strong> constituição genética.</p>
      <p><strong>Fenótipo:</strong> característica manifestada.</p>
      <p><strong>Homólogo:</strong> cromossomo par, de mesma estrutura.</p>
      <p>Em uma frase: gene é a instrução; alelo é a versão; fenótipo é o resultado.</p></section>`,
    review: `<h2>Revisão · Conceitos</h2><ul><li>Gene, alelo e locus.</li><li>Genótipo × fenótipo.</li><li>Dominante e recessivo.</li><li>AA, Aa, aa.</li><li>Probabilidade básica.</li></ul><p><strong>Teste rápido:</strong> Aa × Aa → 3:1.</p>`,
    questions: [
      {question:'A constituição genética de um indivíduo é o:',options:['genótipo','fenótipo','locus','cariótipo','alelo'],answer:0,explanation:'O fenótipo é a manifestação.'},
      {question:'Um indivíduo com dois alelos iguais é:',options:['homozigoto','heterozigoto','hemizigoto','híbrido','diploide'],answer:0,explanation:'AA ou aa.'},
      {question:'O local ocupado por um gene no cromossomo é o:',options:['locus','alelo','fenótipo','códon','centrômero'],answer:0,explanation:'Loci é o plural.'},
      {question:'No cruzamento Aa × Aa, a proporção fenotípica é:',options:['3:1','1:1','1:2:1','9:3:3:1','2:1'],answer:0,explanation:'Sendo A dominante sobre a.'},
      {question:'Alelo recessivo se manifesta quando:',options:['em dose dupla','em dose única','junto de um dominante','apenas em homens','apenas em heterozigotos'],answer:0,explanation:'Genótipo aa.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Primeira Lei de Mendel': {
    intro: 'Uma característica por vez: a lei da segregação dos fatores.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Mendel cruzou ervilhas e percebeu padrões matemáticos na herança.</p>
      <p>A primeira lei diz: cada característica é determinada por um par de fatores que se separam na formação dos gametas.</p>
      <p>Hoje chamamos esses fatores de alelos.</p>
      <p>É a base de todos os cruzamentos de uma única característica.</p></section>

      <section id="experimento"><h2>O experimento</h2>
      <p>Ele cruzou plantas de semente lisa com sementes rugosas, ambas de linhagem pura.</p>
      <p>A geração F1 foi 100% lisa.</p>
      <p>Na F2, surgiram lisas e rugosas na proporção de 3:1.</p>
      <p>Conclusão: o fator rugoso não desapareceu, apenas ficou encoberto na F1.</p></section>

      <section id="segregacao"><h2>A segregação</h2>
      <p>Um indivíduo Aa forma gametas A e a, em partes iguais.</p>
      <p>Na fecundação, as combinações se dão ao acaso.</p>
      <p>O resultado é o famoso 1:2:1 genotípico e 3:1 fenotípico.</p>
      <p>A meiose é a explicação citológica dessa segregação.</p></section>

      <section id="punnett"><h2>O quadro de Punnett</h2>
      <p>Coloque os gametas de um genitor nas colunas e do outro nas linhas.</p>
      <p>Cada célula é o cruzamento de um gameta com outro.</p>
      <p>Com um par de alelos, o quadro tem quatro células.</p>
      <p>Com dois pares, terá dezesseis.</p></section>

      <section id="teste"><h2>Cruzamento-teste</h2>
      <p>Serve para descobrir se um indivíduo dominante é AA ou Aa.</p>
      <p>Cruza-se com um recessivo (aa).</p>
      <p>Se aparecerem descendentes recessivos, o testado é Aa.</p>
      <p>Se todos forem dominantes, é AA.</p></section>

      <section id="retro"><h2>Retrocruzamento</h2>
      <p>É o cruzamento com um dos genitores ou com indivíduo de mesmo genótipo.</p>
      <p>Usado em melhoramento genético de plantas e animais.</p>
      <p>Não confunda com cruzamento-teste, que usa sempre o recessivo.</p>
      <p>A distinção aparece em provas mais detalhadas.</p></section>

      <section id="exemplos"><h2>Exemplos humanos</h2>
      <p>Albinismo: herança autossômica recessiva.</p>
      <p>Polidactilia: autossômica dominante.</p>
      <p>Miopia tem herança complexa, mas costuma ser tratada como dominante em exercícios.</p>
      <p>Nesses casos, o padrão de transmissão ajuda a levantar hipóteses.</p></section>

      <section id="heredograma"><h2>Lendo um heredograma</h2>
      <p>Quadrado é homem; círculo é mulher; losango é sexo desconhecido.</p>
      <p>Preenchido significa afetado; vazio, não afetado.</p>
      <p>Traços horizontais unem casais; verticais ligam pais a filhos.</p>
      <p>Comece pelos afetados e verifique se os pais deles também são afetados.</p>
      <p>Se dois pais não afetados têm filho afetado, a herança é recessiva.</p>
      <p>Se todo afetado tem pelo menos um pai afetado, a herança é dominante.</p>
      <p>Essas duas regras rápidas resolvem a maioria dos heredogramas de prova.</p></section>

      <section id="probabilidades"><h2>Probabilidade aplicada</h2>
      <p>Aa × aa gera 1/2 Aa e 1/2 aa.</p>
      <p>Aa × Aa gera 1/4 AA, 1/2 Aa e 1/4 aa.</p>
      <p>Para dois filhos independentes, multiplique as probabilidades.</p>
      <p>Dois filhos aa em Aa × Aa têm probabilidade 1/4 × 1/4 = 1/16.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Resolver cruzamentos e calcular proporções é o núcleo da cobrança.</p>
      <p>Identificar herança dominante ou recessiva em heredograma é comum.</p>
      <p>Cruzamento-teste aparece em questões de genética aplicada.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"3:1 significa três lisas e uma rugosa sempre."</strong> É proporção estatística, não garantia em ninhadas pequenas.</p>
      <p><strong>"F1 mostra a proporção 3:1."</strong> A F1 é uniforme; a proporção aparece na F2.</p>
      <p><strong>"Cruzamento-teste usa um dominante."</strong> Usa o recessivo.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Linhagem pura:</strong> homozigota.</p>
      <p><strong>F1 e F2:</strong> primeira e segunda gerações filiais.</p>
      <p><strong>Segregação:</strong> separação dos alelos na meiose.</p>
      <p><strong>Cruzamento-teste:</strong> com recessivo, para revelar o genótipo.</p>
      <p>Em uma frase: um par de alelos, duas possibilidades por gameta.</p></section>`,
    review: `<h2>Revisão · 1ª Lei</h2><ul><li>Segregação dos alelos.</li><li>F1 uniforme, F2 3:1.</li><li>Quadro de Punnett.</li><li>Cruzamento-teste.</li><li>Heredograma.</li></ul><p><strong>Teste rápido:</strong> Aa × aa → 1:1.</p>`,
    questions: [
      {question:'A primeira lei de Mendel trata da:',options:['segregação dos alelos de um par','segregação independente de dois pares','herança ligada ao sexo','codominância','mutação gênica'],answer:0,explanation:'Cada gameta recebe um alelo do par.'},
      {question:'Na F2 de um monoibridismo, a proporção fenotípica é:',options:['3:1','1:1','9:3:3:1','1:2:1','2:1'],answer:0,explanation:'Com dominância completa.'},
      {question:'O cruzamento-teste é feito com indivíduo:',options:['recessivo','dominante homozigoto','dominante heterozigoto','mutante','hemizigoto'],answer:0,explanation:'Revela se o testado é AA ou Aa.'},
      {question:'Aa × Aa gera proporção genotípica:',options:['1:2:1','3:1','1:1','9:3:3:1','4:0'],answer:0,explanation:'1 AA : 2 Aa : 1 aa.'},
      {question:'No heredograma, círculo preenchido representa:',options:['mulher afetada','homem afetado','mulher não afetada','casamento','gêmeos'],answer:0,explanation:'Quadrado é homem.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Segunda Lei de Mendel': {
    intro: 'Duas características ao mesmo tempo: os pares se separam de forma independente.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>A segunda lei trata de duas ou mais características simultaneamente.</p>
      <p>Ela diz: alelos de genes diferentes se segregam de forma independente.</p>
      <p>Isso vale quando os genes estão em cromossomos diferentes ou muito distantes.</p>
      <p>A proporção clássica da F2 é 9:3:3:1.</p></section>

      <section id="experimento"><h2>O experimento</h2>
      <p>Mendel cruzou ervilhas lisas e amarelas com rugosas e verdes.</p>
      <p>A F1 foi toda lisa e amarela (duplo-heterozigota).</p>
      <p>Na F2, surgiram quatro fenótipos, incluindo combinações novas.</p>
      <p>Isso mostrou que as características não estavam presas umas às outras.</p></section>

      <section id="diibridismo"><h2>O diibridismo</h2>
      <p>Genitores: RRYY × rryy.</p>
      <p>F1: RrYy, formando quatro tipos de gametas: RY, Ry, rY, ry.</p>
      <p>O cruzamento entre dois F1 gera 16 combinações.</p>
      <p>Proporção fenotípica: 9 lisas amarelas, 3 lisas verdes, 3 rugosas amarelas, 1 rugosa verde.</p></section>

      <section id="porque"><h2>Por que 16</h2>
      <p>Cada genitor forma quatro tipos de gametas com igual probabilidade.</p>
      <p>4 × 4 = 16 combinações possíveis.</p>
      <p>Cada uma tem probabilidade 1/16.</p>
      <p>Somar as combinações equivalentes produz as classes 9, 3, 3 e 1.</p></section>

      <section id="meiose"><h2>Explicação na meiose</h2>
      <p>Na metáfase I, os pares de homólogos se alinham de forma independente.</p>
      <p>Um par pode ir para um polo junto com qualquer um dos outros pares.</p>
      <p>Com dois pares, há quatro arranjos possíveis.</p>
      <p>Isso é a base citológica da segunda lei.</p></section>

      <section id="gametas"><h2>Calculando gametas</h2>
      <p>O número de tipos de gametas é 2 elevado ao número de pares heterozigotos.</p>
      <p>AaBb forma 4 tipos; AaBbCc forma 8.</p>
      <p>Um homozigoto para um par não gera variedade naquele locus.</p>
      <p>Esse cálculo economiza tempo em prova.</p></section>

      <section id=\"probabilidade\"><h2>Probabilidade sem quadro</h2>
      <p>Resolva cada característica separadamente e depois multiplique.</p>
      <p>Em AaBb × AaBb, a chance de aa é 1/4 e de bb é 1/4.</p>
      <p>Logo, a chance de aabb é 1/16.</p>
      <p>Esse método é mais rápido que desenhar as 16 células.</p></section>

      <section id=\"linkage\"><h2>A exceção: linkage</h2>
      <p>Genes no mesmo cromossomo tendem a ser herdados juntos.</p>
      <p>Isso é chamado ligação gênica ou linkage.</p>
      <p>O crossing-over pode separá-los, com frequência proporcional à distância.</p>
      <p>Quando os resultados fogem do 9:3:3:1, suspeite de linkage.</p></section>

      <section id=\"aplicacao\"><h2>Aplicação</h2>
      <p>Melhoramento de plantas usa a segunda lei para combinar características.</p>
      <p>Um produtor pode buscar variedade resistente e produtiva ao mesmo tempo.</p>
      <p>Em humanos, ajuda a estimar o risco de duas doenças independentes na mesma família.</p>
      <p>O raciocínio é sempre o mesmo: separar e multiplicar.</p>
      <p>No melhoramento animal, a segunda lei ajuda a prever a frequência de combinações desejadas.</p>
      <p>Em plantas, permite planejar cruzamentos para reunir resistência a pragas e produtividade.</p>
      <p>Os cálculos são os mesmos usados em qualquer questão de diibridismo.</p></section>

      <section id=\"prova\"><h2>Na prova</h2>
      <p>A proporção 9:3:3:1 é a cobrança mais frequente.</p>
      <p>Também pedem o número de gametas possíveis.</p>
      <p>Questões que fogem da proporção esperada introduzem linkage.</p></section>

      <section id=\"equivocos\"><h2>Equívocos frequentes</h2>
      <p><strong>\"9:3:3:1 vale sempre.\"</strong> Só com genes independentes e dominância completa.</p>
      <p><strong>\"AaBb forma dois gametas.\"</strong> Forma quatro.</p>
      <p><strong>\"Segunda lei substitui a primeira.\"</strong> Elas se complementam.</p></section>

      <section id=\"glossario\"><h2>Glossário e síntese</h2>
      <p><strong>Diibridismo:</strong> estudo de duas características.</p>
      <p><strong>Gameta:</strong> célula reprodutiva haploide.</p>
      <p><strong>Linkage:</strong> genes ligados no mesmo cromossomo.</p>
      <p><strong>9:3:3:1:</strong> proporção clássica da F2.</p>
      <p>Em uma frase: pares diferentes sorteiam separado.</p></section>`,
    review: `<h2>Revisão · 2ª Lei</h2><ul><li>Segregação independente.</li><li>F2 com 16 combinações.</li><li>9:3:3:1.</li><li>2^n tipos de gametas.</li><li>Linkage como exceção.</li></ul><p><strong>Teste rápido:</strong> AaBb × AaBb → aabb = 1/16.</p>`,
    questions: [
      {question:'A segunda lei de Mendel trata de:',options:['segregação independente de pares diferentes','segregação de um par','herança ligada ao X','codominância','pleiotropia'],answer:0,explanation:'Vale para genes independentes.'},
      {question:'A proporção fenotípica clássica da F2 é:',options:['9:3:3:1','3:1','1:2:1','1:1','27:9:9:9:3:3:3:1'],answer:0,explanation:'Com dois pares e dominância completa.'},
      {question:'Um indivíduo AaBb forma quantos tipos de gametas?',options:['4','2','8','16','1'],answer:0,explanation:'2 elevado a 2.'},
      {question:'Genes no mesmo cromossomo, herdados juntos, caracterizam:',options:['linkage','segregação independente','codominância','epistasia','mutação'],answer:0,explanation:'Podem se separar por crossing-over.'},
      {question:'Em AaBb × AaBb, a probabilidade de aabb é:',options:['1/16','1/4','1/8','9/16','1/2'],answer:0,explanation:'1/4 × 1/4.'}
    ]
  }
};
