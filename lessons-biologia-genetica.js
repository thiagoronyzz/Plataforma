// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaGenetica = {
  'biologia::Genética e Biotecnologia::Conceitos Fundamentais': {
    intro: 'Genética começa com um vocabulário preciso. Sem distinguir gene, alelo e genótipo, qualquer cálculo de probabilidade vira chute.',
    article: `
      <section id="vocabulario"><h2>Gene, alelo, genótipo</h2>
      <p>Gene é o trecho de DNA que codifica uma característica. Alelos são versões alternativas do mesmo gene.</p>
      <p>Genótipo é a constituição alélica do indivíduo; fenótipo é a característica observável, resultado da interação entre genótipo e ambiente.</p>
      <p>Homozigoto tem dois alelos iguais; heterozigoto tem alelos diferentes para o mesmo loco.</p>
      <figure class="visual-block"><figcaption>Vocabulário essencial</figcaption><p>Gene: trecho de DNA</p><p>Alelo: versão do gene</p><p>Genótipo: combinação de alelos</p><p>Fenótipo: característica expressa</p></figure></section>
      <section id="dominancia"><h2>Dominância e segregação</h2>
      <p>No caso clássico, o alelo dominante se expressa mesmo em heterozigose; o recessivo só aparece em homozigose.</p>
      <p>A segregação dos alelos ocorre na meiose: cada gameta recebe apenas um alelo de cada par.</p>
      <p>Isso tornou possível prever proporções em cruzamentos, com base no quadrado de Punnett.</p>
      <div class="lesson-note"><strong>Ambiente e fenótipo</strong><p>O fenótipo não é só genética. Cor de pele, altura e muitas doenças resultam da interação entre genes e ambiente, incluindo alimentação e exposição a fatores.</p></div></section>
      <section id="notacao"><h2>Notação e probabilidade</h2>
      <p>Alelos dominantes são escritos em maiúscula (A) e recessivos em minúscula (a). O genótipo Aa é heterozigoto.</p>
      <p>Em cruzamentos independentes, as probabilidades se multiplicam. Em eventos mutuamente exclusivos, se somam.</p>
      <p>Um cruzamento Aa × Aa gera 1 AA : 2 Aa : 1 aa, ou 3 dominantes para 1 recessivo no fenótipo.</p></section>
      <section id="resolucao"><h2>Primeiro cálculo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dois heterozigotos Aa são cruzados. Qual a chance de um filho com fenótipo recessivo?</h3><ol><li>Gametas de cada parental: A e a, em partes iguais.</li><li>Combine: AA, Aa, Aa, aa.</li><li>Só aa expressa o recessivo.</li><li>A probabilidade é 1/4, ou 25%.</li></ol><p>A chance de fenótipo dominante é 3/4. Mas dois terços dos dominantes são heterozigotos, o que importa em cruzamentos-teste.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Gene, alelo, genótipo e fenótipo. Homozigoto e heterozigoto. Aa × Aa gera 3:1 no fenótipo.</p></section>`,
    review: `<h2>Revisão · conceitos de genética</h2><ul><li>Gene é trecho de DNA; alelo é versão.</li><li>Genótipo é a combinação; fenótipo, a expressão.</li><li>Homozigoto tem alelos iguais.</li><li>Segregação ocorre na meiose.</li><li>Aa × Aa gera 3 dominantes para 1 recessivo.</li></ul><p><strong>Teste rápido:</strong> a chance de aa em Aa × Aa é 25%.</p>`,
    questions: [
      {question:'Alelos são:',options:['trechos de RNA','versões alternativas de um mesmo gene','proteínas','cromossomos inteiros','células'],answer:1,explanation:'Ocupam o mesmo loco em cromossomos homólogos.'},
      {question:'Um indivíduo heterozigoto apresenta:',options:['dois alelos iguais','dois alelos diferentes para o mesmo gene','nenhum alelo','três alelos','apenas genes dominantes'],answer:1,explanation:'Cada homólogo traz uma versão diferente.'},
      {question:'O fenótipo resulta de:',options:['apenas do genótipo','genótipo e ambiente','apenas do ambiente','apenas do cariótipo','mutação exclusivamente'],answer:1,explanation:'A expressão gênica depende das condições ambientais.'},
      {question:'No cruzamento Aa × Aa, a proporção fenotípica é:',options:['1:1','3:1','1:2:1','9:3:3:1','2:1'],answer:1,explanation:'Três dominantes para um recessivo.'},
      {question:'A segregação dos alelos ocorre:',options:['na mitose','na meiose, com a separação dos homólogos','na tradução','na transcrição','na fecundação'],answer:1,explanation:'Cada gameta recebe um alelo de cada par.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Primeira Lei de Mendel': {
    intro: 'Mendel cruzou ervilhas e descobriu que os caracteres são herdados por unidades que se separam na formação dos gametas.',
    article: `
      <section id="experimento"><h2>O experimento</h2>
      <p>Mendel cruzou linhagens puras de sementes lisas e rugosas. A primeira geração foi toda lisa.</p>
      <p>Ao cruzar essa geração entre si, reapareceram sementes rugosas na proporção de três lisas para uma rugosa.</p>
      <p>Isso mostrou que o caráter não se perde: ele fica oculto na heterozigose e reaparece em homozigose.</p>
      <figure class="visual-block"><figcaption>Primeira lei</figcaption><p>P: AA × aa</p><p>F1: 100% Aa</p><p>F2: 1 AA : 2 Aa : 1 aa</p><p>Fenótipo 3:1</p></figure></section>
      <section id="lei"><h2>Enunciado</h2>
      <p>Cada caráter é determinado por um par de fatores que se separam na formação dos gametas, que recebem apenas um fator de cada par.</p>
      <p>É a lei da segregação dos fatores, válida para genes localizados em cromossomos diferentes ou distantes no mesmo cromossomo.</p>
      <p>O retrocruzamento com o recessivo, chamado cruzamento-teste, revela se um dominante é homozigoto ou heterozigoto.</p>
      <div class="lesson-note"><strong>Cruzamento-teste</strong><p>Cruzar com aa: se todos os descendentes forem dominantes, o parental é AA; se aparecer recessivo na proporção 1:1, o parental é Aa.</p></div></section>
      <section id="probabilidade"><h2>Probabilidade em famílias</h2>
      <p>As proporções valem para muitos descendentes. Em uma família pequena, o resultado real pode se afastar do previsto.</p>
      <p>Para calcular dois filhos com determinada característica, multiplicam-se as probabilidades de cada evento.</p>
      <p>Dizer que a chance do próximo filho ser afetado é 25% não depende do que aconteceu nos anteriores.</p></section>
      <section id="resolucao"><h2>Determinando genótipos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um casal de visão normal tem um filho com uma condição recessiva. Quais os genótipos?</h3><ol><li>O filho afetado é aa.</li><li>Cada parental doou um a, então ambos têm o alelo.</li><li>Como os dois enxergam normalmente, ambos são Aa.</li><li>O próximo filho tem 25% de chance de ser afetado.</li></ol><p>É o padrão clássico de herança recessiva: os pais são portadores assintomáticos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Fatores se separam na meiose. F2 tem 3:1. Cruzamento-teste revela o genótipo. Probabilidades se multiplicam.</p></section>`,
    review: `<h2>Revisão · primeira lei</h2><ul><li>P: AA × aa gera F1 toda Aa.</li><li>F2: 1:2:1 no genótipo e 3:1 no fenótipo.</li><li>Fatores se separam na meiose.</li><li>Cruzamento-teste usa o recessivo.</li><li>Pais Aa e Aa têm 25% de filho aa.</li></ul><p><strong>Teste rápido:</strong> dois pais normais com filho afetado são heterozigotos.</p>`,
    questions: [
      {question:'A primeira lei de Mendel trata da:',options:['segregação dos fatores','distribuição independente de dois genes','herança ligada ao sexo','mutação','pleiotropia'],answer:0,explanation:'Cada par se separa na formação dos gametas.'},
      {question:'No cruzamento de linhagens puras AA × aa, a F1 é:',options:['toda aa','toda Aa','metade Aa','3:1','9:3:3:1'],answer:1,explanation:'Todos recebem A de um parental e a do outro.'},
      {question:'A proporção fenotípica na F2 de um cruzamento monoíbrido é:',options:['1:1','3:1','1:2:1','9:3:3:1','2:2'],answer:1,explanation:'Três dominantes para um recessivo.'},
      {question:'O cruzamento-teste serve para:',options:['aumentar a variabilidade','identificar se um dominante é homo ou heterozigoto','produzir mutações','contar cromossomos','alterar o fenótipo'],answer:1,explanation:'O resultado com o recessivo revela o genótipo.'},
      {question:'Se um casal Aa × Aa já teve um filho aa, a chance de outro filho aa é:',options:['0%','25%','50%','75%','100%'],answer:1,explanation:'Cada fecundação é um evento independente.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Segunda Lei de Mendel': {
    intro: 'Mendel acompanhou dois caracteres ao mesmo tempo e descobriu que eles se combinam de forma independente.',
    article: `
      <section id="experimento"><h2>Dois caracteres juntos</h2>
      <p>Mendel cruzou ervilhas lisas e amarelas com rugosas e verdes. A primeira geração foi toda lisa e amarela.</p>
      <p>Na segunda geração apareceram quatro fenótipos na proporção 9:3:3:1, incluindo combinações novas.</p>
      <p>Isso indicou que os pares se separam e se combinam independentemente na formação dos gametas.</p>
      <figure class="visual-block"><figcaption>Segunda lei</figcaption><p>F1: AaBb</p><p>Gametas: AB, Ab, aB, ab</p><p>F2: 9:3:3:1</p><p>Vale para genes independentes</p></figure></section>
      <section id="lei"><h2>Enunciado e limite</h2>
      <p>Genes localizados em cromossomos diferentes segregam de forma independente.</p>
      <p>Se estiverem no mesmo cromossomo, muito próximos, tendem a ser herdados juntos, o que é chamado de linkage.</p>
      <p>A recombinação por crossing-over pode separar alelos ligados, com frequência proporcional à distância entre eles.</p>
      <div class="lesson-note"><strong>Linkage</strong><p>Quanto mais próximos dois genes estão no cromossomo, menor a chance de crossing-over entre eles. Essa distância é usada para montar mapas genéticos.</p></div></section>
      <section id="calculos"><h2>Cálculo de probabilidades</h2>
      <p>Para dois genes independentes, multiplicam-se as probabilidades de cada caráter separadamente.</p>
      <p>Em AaBb × AaBb, a chance de aabb é 1/4 × 1/4 = 1/16.</p>
      <p>A chance de fenótipo dominante para os dois caracteres é 3/4 × 3/4 = 9/16.</p></section>
      <section id="resolucao"><h2>Combinando dois caracteres</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>De AaBb × AaBb, qual a fração com fenótipo dominante em A e recessivo em B?</h3><ol><li>Dominante em A: 3/4.</li><li>Recessivo em B: 1/4.</li><li>Multiplique: 3/4 × 1/4 = 3/16.</li><li>É uma das classes do 9:3:3:1.</li></ol><p>Tratar cada gene isoladamente é mais seguro do que tentar montar o quadro de 16 células inteiro.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Genes independentes combinam aleatoriamente. F2 de diíbrido é 9:3:3:1. Genes próximos ficam ligados.</p></section>`,
    review: `<h2>Revisão · segunda lei</h2><ul><li>Dois genes independentes segregam separadamente.</li><li>F1 duplo-heterozigota produz 4 tipos de gameta.</li><li>F2: 9:3:3:1.</li><li>Linkage ocorre com genes próximos no mesmo cromossomo.</li><li>Probabilidades de cada gene se multiplicam.</li></ul><p><strong>Teste rápido:</strong> aabb em AaBb × AaBb é 1/16.</p>`,
    questions: [
      {question:'A segunda lei de Mendel vale para genes:',options:['no mesmo loco','em cromossomos diferentes','ligados e próximos','mitocondriais','que não segregam'],answer:1,explanation:'A distribuição independente exige que não estejam ligados.'},
      {question:'Um duplo-heterozigoto AaBb produz quantos tipos de gameta?',options:['2','4','8','16','1'],answer:1,explanation:'AB, Ab, aB e ab em proporções iguais.'},
      {question:'A proporção fenotípica 9:3:3:1 aparece em:',options:['monoibridismo','cruzamento diíbrido com genes independentes','herança ligada ao X','codominância','linkage total'],answer:1,explanation:'É o resultado clássico da distribuição independente.'},
      {question:'Linkage significa que genes:',options:['estão em cromossomos diferentes','estão próximos no mesmo cromossomo e tendem a ser herdados juntos','não se expressam','são letais','separam-se sempre'],answer:1,explanation:'A proximidade reduz a recombinação entre eles.'},
      {question:'A distância entre genes em um mapa genético é estimada por:',options:['tamanho do cromossomo','frequência de recombinação','número de alelos','cor do fenótipo','número de células'],answer:1,explanation:'Crossing-over mais frequente indica maior distância.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Alelos Múltiplos e Codominância': {
    intro: 'Um gene pode ter mais de duas versões na população. O sistema ABO é o exemplo clássico, com três alelos e quatro fenótipos.',
    article: `
      <section id="multiplos"><h2>Alelos múltiplos</h2>
      <p>Um loco pode apresentar mais de dois alelos na população, embora cada indivíduo tenha apenas dois.</p>
      <p>No sistema ABO, os alelos Iᴬ, Iᴮ e i determinam os tipos A, B, AB e O.</p>
      <p>Iᴬ e Iᴮ são codominantes entre si, e ambos são dominantes sobre i.</p>
      <figure class="visual-block"><figcaption>Quatro fenótipos</figcaption><p>A: IᴬIᴬ ou Iᴬi</p><p>B: IᴮIᴮ ou Iᴮi</p><p>AB: IᴬIᴮ</p><p>O: ii</p></figure></section>
      <section id="codominancia"><h2>Codominância e dominância incompleta</h2>
      <p>Na codominância, os dois alelos se expressam simultaneamente, como em AB, com antígenos A e B nas hemácias.</p>
      <p>Na dominância incompleta, o heterozigoto tem fenótipo intermediário, como flores rosas a partir de vermelhas e brancas.</p>
      <p>São situações distintas: uma mostra os dois traços, a outra mostra uma mistura.</p>
      <div class="lesson-note"><strong>Transfusões</strong><p>O tipo O não tem antígenos A nem B, mas produz anticorpos contra ambos. O AB não produz anticorpos e é receptor universal; o O é doador universal. O fator Rh também precisa ser considerado.</p></div></section>
      <section id="eritroblastose"><h2>Rh e doença hemolítica</h2>
      <p>O fator Rh é determinado por outro gene. Mãe Rh negativa com feto Rh positivo pode ser sensibilizada.</p>
      <p>Em gestações seguintes, os anticorpos maternos podem atacar as hemácias do feto, causando doença hemolítica do recém-nascido.</p>
      <p>A prevenção é feita com imunoglobulina anti-Rh após o parto ou situações de risco.</p></section>
      <section id="resolucao"><h2>Prevendo tipos sanguíneos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um casal A (Iᴬi) e B (Iᴮi) pode ter filho O?</h3><ol><li>O pai pode doar Iᴬ ou i.</li><li>A mãe pode doar Iᴮ ou i.</li><li>Combinando i com i, o genótipo é ii.</li><li>Sim: a chance é 1/4.</li></ol><p>As outras combinações geram AB, A e B. Por isso o casal pode ter os quatro tipos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Três alelos no ABO. AB é codominante; heterozigoto intermediário é dominância incompleta. Rh exige atenção na gestação.</p></section>`,
    review: `<h2>Revisão · alelos múltiplos</h2><ul><li>ABO tem três alelos e quatro fenótipos.</li><li>Iᴬ e Iᴮ são codominantes.</li><li>O é ii e doador universal.</li><li>AB é receptor universal.</li><li>Rh negativo exige profilaxia.</li></ul><p><strong>Teste rápido:</strong> A (Iᴬi) × B (Iᴮi) pode gerar filho O com 25% de chance.</p>`,
    questions: [
      {question:'O tipo sanguíneo O corresponde ao genótipo:',options:['IᴬIᴬ','Iᴮi','ii','IᴬIᴮ','Iᴬi'],answer:2,explanation:'Só o genótipo ii não produz antígenos A nem B.'},
      {question:'O genótipo IᴬIᴮ expressa:',options:['apenas A','apenas B','os dois antígenos','nenhum antígeno','apenas Rh'],answer:2,explanation:'É o caso de codominância entre os dois alelos.'},
      {question:'Na dominância incompleta, o heterozigoto apresenta:',options:['o fenótipo do dominante','fenótipo intermediário','os dois fenótipos separados','nenhum fenótipo','o recessivo'],answer:1,explanation:'O resultado é uma mistura, como flores rosas.'},
      {question:'O receptor universal é o tipo:',options:['O','A','B','AB','Rh negativo'],answer:3,explanation:'O AB não possui anticorpos contra A nem B.'},
      {question:'A doença hemolítica do recém-nascido é prevenida com:',options:['antibióticos','imunoglobulina anti-Rh','transfusão de plaquetas','vacina','dieta'],answer:1,explanation:'A imunoglobulina impede a sensibilização materna.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Herança Ligada ao Sexo': {
    intro: 'O cromossomo X carrega centenas de genes que não têm par no Y. Isso muda as proporções de doenças entre homens e mulheres.',
    article: `
      <section id="cromossomos"><h2>Cromossomos sexuais</h2>
      <p>Mulheres têm dois cromossomos X (XX) e homens têm um X e um Y (XY). O gameta masculino define o sexo do bebê.</p>
      <p>O X tem muitos genes; o Y é pequeno e tem poucos. Por isso, nos homens, um gene recessivo no X se manifesta mesmo sem par.</p>
      <p>Esse fenômeno é a herança ligada ao X, também chamada de herança ligada ao sexo.</p>
      <figure class="visual-block"><figcaption>Padrões de herança</figcaption><p>Ligada ao X recessiva</p><p>Ligada ao X dominante</p><p>Ligada ao Y</p><p>Influenciada pelo sexo</p></figure></section>
      <section id="daltonismo"><h2>Daltonismo e hemofilia</h2>
      <p>No daltonismo, o gene recessivo no X impede distinguir vermelho e verde. Homens XᵈY são afetados; mulheres só se XᵈXᵈ.</p>
      <p>Mulheres heterozigotas são portadoras e podem transmitir o alelo sem manifestar a característica.</p>
      <p>A hemofilia segue o mesmo padrão: homens afetados, mulheres portadoras na maioria dos casos.</p>
      <div class="lesson-note"><strong>Regra de ouro</strong><p>Em doenças recessivas ligadas ao X, pais afetados transmitem o alelo a todas as filhas, que serão portadoras, mas nunca aos filhos homens, que recebem o Y.</p></div></section>
      <section id="outros"><h2>Outros padrões</h2>
      <p>Na herança ligada ao Y, apenas homens são afetados e todos os filhos de um homem afetado herdam o traço.</p>
      <p>Na herança influenciada pelo sexo, o gene está em autossomo, mas a expressão depende de hormônios, como na calvície.</p>
      <p>Já a herança mitocondrial passa apenas pela mãe e afeta filhos de ambos os sexos.</p></section>
      <section id="resolucao"><h2>Calculando um cruzamento</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Mãe portadora (XᴰXᵈ) e pai normal (XᴰY): quais os filhos afetados?</h3><ol><li>Filhas recebem Xᴰ do pai e Xᴰ ou Xᵈ da mãe: nenhuma afetada.</li><li>Filhos recebem Y do pai e Xᴰ ou Xᵈ da mãe.</li><li>Metade dos filhos homens recebe Xᵈ e é afetada.</li><li>Resultado: 50% dos meninos afetados, nenhuma menina afetada.</li></ol><p>Metade das filhas é portadora, sem manifestar a doença.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ligada ao X: homens afetados com mais frequência. Pai afetado passa o alelo a todas as filhas. Mitocondrial: só pela mãe.</p></section>`,
    review: `<h2>Revisão · herança ligada ao sexo</h2><ul><li>Mulheres XX; homens XY.</li><li>Homens expressam genes recessivos do X.</li><li>Daltonismo e hemofilia são ligadas ao X.</li><li>Pai afetado transmite a todas as filhas.</li><li>Herança mitocondrial vem da mãe.</li></ul><p><strong>Teste rápido:</strong> mãe portadora e pai normal têm 50% dos filhos homens afetados.</p>`,
    questions: [
      {question:'Na espécie humana, o sexo do bebê é determinado:',options:['pelo óvulo','pelo espermatozoide','pelo ambiente','pela mãe apenas','aleatoriamente sem cromossomos'],answer:1,explanation:'O óvulo sempre tem X; o espermatozoide pode ter X ou Y.'},
      {question:'Homens manifestam mais doenças recessivas ligadas ao X porque:',options:['têm dois X','têm apenas um X, sem alelo normal para compensar','têm mais mutações','o Y é maior','não têm cromossomos sexuais'],answer:1,explanation:'Não há segundo X com alelo dominante.'},
      {question:'Um homem afetado por doença recessiva ligada ao X transmite o alelo:',options:['a todos os filhos','a todas as filhas','a metade dos filhos','a ninguém','só aos netos'],answer:1,explanation:'As filhas recebem seu único X; os filhos recebem o Y.'},
      {question:'A calvície é um exemplo de herança:',options:['ligada ao Y','influenciada pelo sexo','mitocondrial','dominância incompleta','codominância'],answer:1,explanation:'O gene é autossômico, mas a expressão depende de hormônios.'},
      {question:'Genes mitocondriais são herdados:',options:['do pai','da mãe','de ambos igualmente','aleatoriamente','não são herdados'],answer:1,explanation:'As mitocôndrias do zigoto vêm do óvulo.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Interação Gênica e Pleiotropia': {
    intro: 'Nem todo caráter depende de um único gene. Muitos resultam de vários genes agindo juntos, ou de um gene com vários efeitos.',
    article: `
      <section id="interacao"><h2>Interação gênica</h2>
      <p>Na interação gênica, dois ou mais genes atuam sobre a mesma característica, alterando as proporções esperadas.</p>
      <p>Na epistasia, um gene inibe a expressão de outro. O exemplo clássico é a cor da pelagem em camundongos e a crista de galinhas.</p>
      <p>Na herança quantitativa ou poligênica, muitos genes somam efeitos pequenos, gerando variação contínua, como altura e cor de pele.</p>
      <figure class="visual-block"><figcaption>Tipos de interação</figcaption><p>Epistasia: um gene inibe outro</p><p>Poligenia: muitos genes somam efeitos</p><p>Pleiotropia: um gene, vários efeitos</p><p>Herança quantitativa: variação contínua</p></figure></section>
      <section id="pleiotropia"><h2>Pleiotropia</h2>
      <p>Um único gene pode afetar várias características, porque sua proteína atua em diversos tecidos ou etapas do desenvolvimento.</p>
      <p>A síndrome de Marfan, causada por alteração em um gene do tecido conjuntivo, afeta esqueleto, olhos e vasos sanguíneos.</p>
      <p>Isso explica por que uma única mutação pode produzir um conjunto de sintomas aparentemente desconexos.</p>
      <div class="lesson-note"><strong>Gene e ambiente</strong><p>Caracteres poligênicos são fortemente influenciados pelo ambiente. Altura depende de muitos genes, mas também de nutrição e saúde na infância.</p></div></section>
      <section id="proporcoes"><h2>Proporções alteradas</h2>
      <p>Na epistasia recessiva, o genótipo duplo-recessivo mascara o outro gene, gerando proporções como 9:3:4.</p>
      <p>Na epistasia dominante, basta um alelo dominante em um loco para inibir o outro, gerando 12:3:1.</p>
      <p>Reconhecer a proporção ajuda a identificar o tipo de interação em um problema.</p></section>
      <section id="resolucao"><h2>Reconhecendo o padrão</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um cruzamento diíbrido gera 9:3:4. Que interação é essa?</h3><ol><li>O total continua 16 partes.</li><li>Duas classes se somam: 3 + 4 = 7.</li><li>Isso indica que um genótipo recessivo mascara o outro gene.</li><li>É epistasia recessiva.</li></ol><p>Se a proporção fosse 12:3:1, a inibição viria de um alelo dominante de outro loco.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Interação gênica altera proporções. Epistasia: 9:3:4 ou 12:3:1. Poligenia gera variação contínua. Pleiotropia: um gene, vários efeitos.</p></section>`,
    review: `<h2>Revisão · interação e pleiotropia</h2><ul><li>Interação gênica: vários genes, um caráter.</li><li>Epistasia: um gene inibe outro.</li><li>9:3:4 indica epistasia recessiva.</li><li>Poligenia gera variação contínua.</li><li>Pleiotropia: um gene afeta vários traços.</li></ul><p><strong>Teste rápido:</strong> 9:3:4 em diíbrido aponta epistasia recessiva.</p>`,
    questions: [
      {question:'Na epistasia, ocorre que:',options:['um gene inibe a expressão de outro','dois genes se somam','um gene tem vários efeitos','há codominância','os genes estão ligados'],answer:0,explanation:'A expressão de um loco depende de outro.'},
      {question:'A proporção 9:3:4 em um cruzamento diíbrido sugere:',options:['segregação independente simples','epistasia recessiva','linkage total','herança ligada ao X','codominância'],answer:1,explanation:'O duplo-recessivo mascara o segundo gene.'},
      {question:'Pleiotropia é:',options:['vários genes para um caráter','um gene afetando vários caracteres','ausência de dominância','herança materna','mutação cromossômica'],answer:1,explanation:'Um único gene pode atuar em vários tecidos.'},
      {question:'Caracteres quantitativos, como altura, são determinados por:',options:['um gene','muitos genes com efeitos somados','apenas ambiente','herança ligada ao Y','epistasia dominante'],answer:1,explanation:'A herança poligênica produz variação contínua.'},
      {question:'A síndrome de Marfan ilustra:',options:['codominância','pleiotropia','linkage','epistasia','herança mitocondrial'],answer:1,explanation:'Um gene alterado afeta esqueleto, olhos e vasos.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Heredogramas': {
    intro: 'Heredogramas mostram a transmissão de uma característica em uma família. A leitura correta revela o padrão de herança.',
    article: `
      <section id="simbolos"><h2>Símbolos</h2>
      <p>Quadrado representa homem; círculo, mulher. Símbolo preenchido indica afetado, e o risco na diagonal indica falecido.</p>
      <p>Os pais são ligados por uma linha horizontal, e os filhos descem de uma linha vertical comum.</p>
      <p>Gerações são indicadas por algarismos romanos e os indivíduos por números arábicos.</p>
      <figure class="visual-block"><figcaption>Passos de leitura</figcaption><p>Identifique afetados por sexo</p><p>Verifique consanguinidade</p><p>Teste hipóteses de herança</p><p>Calcule probabilidades</p></figure></section>
      <section id="padroes"><h2>Identificando o padrão</h2>
      <p>Se pais normais têm filho afetado, a herança é recessiva. Se todos os filhos de um pai afetado são afetados e apenas homens, pode ser ligada ao Y.</p>
      <p>Se um pai afetado tem todas as filhas afetadas e nenhum filho, suspeita-se de herança dominante ligada ao X.</p>
      <p>Se a característica aparece em todas as gerações, sem pular, tende a ser dominante.</p>
      <div class="lesson-note"><strong>Consanguinidade</strong><p>Cruzamentos entre parentes aumentam a chance de encontro de alelos recessivos raros. Por isso certas doenças aparecem mais em famílias com casamentos consanguíneos.</p></div></section>
      <section id="probabilidade"><h2>Probabilidades no heredograma</h2>
      <p>Primeiro determine os genótipos certos; depois, os prováveis; por último, calcule a chance do evento pedido.</p>
      <p>Se um indivíduo pode ser AA ou Aa com probabilidades diferentes, a chance entra no cálculo final.</p>
      <p>Em herança ligada ao X, a probabilidade depende do sexo do descendente, o que precisa ser considerado separadamente.</p></section>
      <section id="resolucao"><h2>Resolvendo um heredograma</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Pais normais têm uma filha afetada por doença rara. Qual o padrão e a chance no próximo filho?</h3><ol><li>Pais normais com filha afetada indicam herança recessiva.</li><li>Como a filha é mulher, o gene é autossômico: ligada ao X exigiria pai afetado.</li><li>Os pais são Aa.</li><li>A chance de outro filho afetado é 25%, independente do sexo.</li></ol><p>Se a afetada fosse homem com pais normais, o padrão poderia ser autossômico ou ligado ao X, e mais dados seriam necessários.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Quadrado é homem, círculo é mulher. Pais normais com filho afetado indica recessivo. Sexo dos afetados ajuda a localizar o gene.</p></section>`,
    review: `<h2>Revisão · heredogramas</h2><ul><li>Quadrado: homem; círculo: mulher.</li><li>Preenchido: afetado.</li><li>Pais normais com filho afetado: recessivo.</li><li>Filha afetada com pai normal: autossômico.</li><li>Consanguinidade eleva risco de recessivos raros.</li></ul><p><strong>Teste rápido:</strong> pais Aa têm 25% de chance de filho afetado em cada gestação.</p>`,
    questions: [
      {question:'Em um heredograma, o círculo representa:',options:['homem','mulher','falecido','afetado','gêmeos'],answer:1,explanation:'Círculos indicam indivíduos do sexo feminino.'},
      {question:'Pais normais com filho afetado indicam herança:',options:['dominante','recessiva','ligada ao Y','mitocondrial','cromossômica'],answer:1,explanation:'O alelo pode ficar oculto nos pais heterozigotos.'},
      {question:'Uma menina afetada, filha de pai normal, indica gene:',options:['ligado ao X recessivo','autossômico','ligado ao Y','mitocondrial','dominante ligado ao X'],answer:1,explanation:'Se fosse ligado ao X recessivo, o pai seria afetado.'},
      {question:'A consanguinidade aumenta a incidência de doenças recessivas porque:',options:['cria mutações','aumenta a chance de dois portadores se cruzarem','elimina alelos dominantes','muda o cariótipo','impede a meiose'],answer:1,explanation:'Parentes compartilham maior proporção de alelos.'},
      {question:'Se um casal Aa × Aa já tem um filho afetado, a chance de o próximo também ser é:',options:['0%','25%','50%','75%','100%'],answer:1,explanation:'Cada gestação é um evento independente.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Genética de Populações': {
    intro: 'Genética de populações mede como as frequências de alelos mudam. É a ponte entre a herança individual e a evolução.',
    article: `
      <section id="frequencias"><h2>Frequências alélicas</h2>
      <p>A frequência de um alelo é a proporção desse alelo no conjunto de genes da população.</p>
      <p>Em um loco com dois alelos, as frequências somam 1: p + q = 1.</p>
      <p>Mudanças nessas frequências ao longo das gerações são o que se chama de evolução em termos genéticos.</p>
      <figure class="visual-block"><figcaption>Equilíbrio de Hardy-Weinberg</figcaption><p>p + q = 1</p><p>p² + 2pq + q² = 1</p><p>Vale sem seleção, deriva, migração ou mutação</p><p>Serve de referência teórica</p></figure></section>
      <section id="hardy"><h2>Hardy-Weinberg</h2>
      <p>Em uma população grande, com acasalamento aleatório e sem seleção, mutação ou migração, as frequências permanecem constantes.</p>
      <p>Os genótipos se distribuem como p², 2pq e q². Isso permite estimar portadores a partir da frequência de afetados.</p>
      <p>Se as frequências observadas se afastam do esperado, alguma força evolutiva está agindo.</p>
      <div class="lesson-note"><strong>Uso prático</strong><p>Se 1 em 10.000 pessoas é afetada por doença recessiva, q² = 0,0001 e q = 0,01. A frequência de portadores é 2pq ≈ 2%. Muito mais gente carrega o alelo do que manifesta a doença.</p></div></section>
      <section id="forcas"><h2>Forças que alteram frequências</h2>
      <p>Seleção natural favorece alelos associados a maior sucesso reprodutivo.</p>
      <p>Deriva genética altera frequências por sorte, sobretudo em populações pequenas. Migração e mutação também modificam o conjunto gênico.</p>
      <p>Acasalamento não aleatório muda a proporção de genótipos, mesmo sem alterar as frequências alélicas.</p></section>
      <section id="resolucao"><h2>Calculando portadores</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma doença recessiva afeta 1 em 2.500 pessoas. Qual a frequência de portadores?</h3><ol><li>q² = 1/2.500 = 0,0004.</li><li>q = 0,02.</li><li>p = 1 − 0,02 = 0,98.</li><li>2pq = 2 × 0,98 × 0,02 ≈ 0,039, ou cerca de 3,9%.</li></ol><p>Há cerca de 100 portadores para cada afetado, o que explica por que a doença reaparece em famílias sem casos visíveis.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>p + q = 1 e p² + 2pq + q² = 1. Hardy-Weinberg é a referência sem forças evolutivas. Deriva age mais em populações pequenas.</p></section>`,
    review: `<h2>Revisão · genética de populações</h2><ul><li>Frequências alélicas somam 1.</li><li>Genótipos: p², 2pq e q².</li><li>Equilíbrio exige população grande e sem forças evolutivas.</li><li>q² é a frequência de afetados recessivos.</li><li>Deriva é mais forte em populações pequenas.</li></ul><p><strong>Teste rápido:</strong> q² = 0,0004 implica q = 0,02 e cerca de 3,9% de portadores.</p>`,
    questions: [
      {question:'Em um loco com dois alelos, p + q é igual a:',options:['0','0,5','1','2','depende da população'],answer:2,explanation:'As duas frequências somam o total do conjunto gênico.'},
      {question:'No equilíbrio de Hardy-Weinberg, a frequência de heterozigotos é:',options:['p²','2pq','q²','p + q','p − q'],answer:1,explanation:'Há duas formas de combinar os alelos diferentes.'},
      {question:'O equilíbrio exige, entre outras condições:',options:['população pequena','população grande e acasalamento aleatório','seleção intensa','migração constante','mutação alta'],answer:1,explanation:'Sem essas condições, as frequências mudam.'},
      {question:'Se a frequência de afetados recessivos é 1/10.000, q vale:',options:['0,0001','0,01','0,1','1','0,5'],answer:1,explanation:'q é a raiz quadrada de q².'},
      {question:'Deriva genética tem maior efeito em:',options:['populações grandes','populações pequenas','populações com migração alta','ambientes estáveis','espécies de vida longa'],answer:1,explanation:'Amostras pequenas sofrem mais flutuação ao acaso.'}
    ]
  }
};
