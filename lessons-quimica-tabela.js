// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaTabela = {
  'quimica::Ligações, Reações e Funções Inorgânicas::Organização da Tabela Periódica': {
    intro: 'A tabela periódica organiza os elementos em ordem crescente de número atômico, revelando repetições de propriedades. Entenda grupos, períodos e a lógica por trás da disposição.',
    article: `
      <section id="historia"><h2>Da massa atômica ao número atômico</h2>
      <p>Mendeleev, no século XIX, organizou os elementos em ordem crescente de massa atômica e percebeu que propriedades se repetiam periodicamente. Ele deixou lacunas e previu características de elementos ainda desconhecidos, o que deu força ao modelo.</p>
      <p>Com a descoberta do número atômico, Moseley mostrou que a ordem correta é a crescente de Z (número de prótons), e não de massa. Isso resolveu inversões que a tabela de massas não explicava, como o telúrio e o iodo.</p>
      <p>A lei periódica atual afirma que muitas propriedades físicas e químicas dos elementos se repetem periodicamente quando ordenados por número atômico crescente.</p>
      <figure class="visual-block"><figcaption>Mapa da tabela</figcaption><p>18 grupos (colunas) e 7 períodos (linhas)</p><p>Ordem crescente de número atômico</p><p>Blocos s, p, d e f</p><p>Mesmo grupo: mesma camada de valência</p></figure></section>
      <section id="grupos"><h2>Grupos e períodos</h2>
      <p>As colunas são os <strong>grupos</strong> ou famílias, numerados de 1 a 18 (ou A e B na notação antiga). Elementos de um mesmo grupo têm a mesma configuração da camada de valência e, por isso, propriedades químicas semelhantes.</p>
      <p>As linhas são os <strong>períodos</strong>, numerados de 1 a 7. O número do período indica o nível mais externo ocupado. O primeiro período tem apenas hidrogênio e hélio; o segundo, oito elementos; e os demais seguem a capacidade crescente dos níveis.</p>
      <p>A tabela é dividida em blocos conforme o subnível preenchido por último: bloco s (grupos 1 e 2), bloco p (grupos 13 a 18), bloco d (metais de transição) e bloco f (lantanídeos e actinídeos).</p>
      <div class="lesson-note"><strong>Como localizar pela configuração</strong><p>O período é o maior nível ocupado e o grupo depende dos elétrons de valência. O sódio (1s² 2s² 2p⁶ 3s¹) está no 3º período e no grupo 1. O cloro (…3s² 3p⁵) está no 3º período e no grupo 17.</p></div></section>
      <section id="blocos"><h2>Zonas e tendências gerais</h2>
      <p>À esquerda e no centro ficam os metais, a maior parte dos elementos; à direita, os ametais; entre eles, uma faixa de semimetais (boro, silício, germânio, arsênio, antimônio, telúrio). No extremo direito estão os gases nobres.</p>
      <p>O hidrogênio é um caso especial: tem um elétron na camada de valência, mas é um ametal e forma H⁺ com facilidade. Por isso aparece separado dos metais alcalinos, apesar da posição no grupo 1.</p>
      <p>Os lantanídeos e actinídeos ficam destacados abaixo do corpo principal para não alongar a tabela. São metais de transição interna, com propriedades muito parecidas entre si.</p></section>
      <section id="aplicacao"><h2>Lendo a tabela em situações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um elemento tem configuração final 4s² 3d¹⁰ 4p³. Determine o período, o grupo e a família.</h3><ol><li>O maior nível ocupado é 4, então está no 4º período.</li><li>Como o subnível 3d está completo, os elétrons de valência são os do nível mais externo: 4s² 4p³, total de 5.</li><li>Como o 3d está completo, contam-se 4s² 4p³ = 5 elétrons de valência, o que coloca o elemento no grupo 15.</li><li>É o arsênio (Z = 33), um semimetal.</li></ol><p>Grupo 15 corresponde à família do nitrogênio. A contagem de elétrons de valência é o atalho mais confiável para localizar o grupo.</p></div>
      <p>Para prever propriedades, a posição é um guia: elementos próximos tendem a se parecer; elementos do mesmo grupo formam compostos com fórmulas semelhantes, como NaCl e KCl.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Grupos são colunas (18) e períodos são linhas (7). A ordem é crescente de Z. Mesmo grupo = mesma camada de valência. Blocos s, p, d, f indicam o subnível ocupado por último.</p></section>`,
    review: `<h2>Revisão · organização da tabela</h2><ul><li>Ordem crescente de número atômico (Moseley).</li><li>18 grupos e 7 períodos.</li><li>Mesmo grupo: configuração de valência semelhante.</li><li>Período = maior nível ocupado.</li><li>Blocos s, p, d e f.</li></ul><p><strong>Teste rápido:</strong> Na (3s¹) está no 3º período e grupo 1; Cl (3s² 3p⁵) no 3º período e grupo 17.</p>`,
    questions: [
      {question:'A tabela periódica atual organiza os elementos em ordem crescente de:',options:['massa atômica','número atômico','densidade','ponto de fusão','eletronegatividade'],answer:1,explanation:'A ordem é crescente de número de prótons (Z), conforme proposto por Moseley; a massa atômica foi usada por Mendeleev.'},
      {question:'Elementos de um mesmo grupo têm em comum:',options:['o mesmo número de massa','o mesmo número de nêutrons','configuração semelhante da camada de valência','o mesmo período','a mesma densidade'],answer:2,explanation:'A camada de valência semelhante explica propriedades químicas parecidas dentro do grupo.'},
      {question:'O número do período em que um elemento se encontra corresponde a:',options:['o número de prótons','o maior nível eletrônico ocupado','o número de nêutrons','o número de elétrons de valência','a massa atômica'],answer:1,explanation:'O período indica o nível mais externo ocupado na distribuição eletrônica.'},
      {question:'O hidrogênio, apesar de estar no grupo 1, é classificado como:',options:['metal alcalino','ametal','gás nobre','semimetal','metal de transição'],answer:1,explanation:'O hidrogênio tem apenas um elétron e comporta-se como ametal, formando H⁺; sua posição no grupo 1 é apenas formal.'},
      {question:'Os elementos do bloco d são conhecidos como:',options:['gases nobres','halogênios','metais de transição','alcalino-terrosos','lantanídeos'],answer:2,explanation:'O bloco d corresponde aos metais de transição, com o subnível d sendo preenchido por último.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Classificação dos Elementos': {
    intro: 'Metais, ametais, semimetais e gases nobres têm comportamentos distintos. Conheça as famílias, as propriedades típicas e como reconhecer cada grupo.',
    article: `
      <section id="familias"><h2>As famílias A</h2>
      <p>Na notação antiga, as colunas eram identificadas por A e B. O grupo 1 (IA) reúne os <strong>metais alcalinos</strong> (Li, Na, K, Rb, Cs, Fr): moles, brilhantes, reagem com água formando hidróxidos e são muito reativos.</p>
      <p>O grupo 2 (IIA) traz os <strong>metais alcalino-terrosos</strong> (Be, Mg, Ca, Sr, Ba, Ra), também reativos, mas menos que os alcalinos. O cálcio e o magnésio são essenciais à vida e usados em construção e ligas.</p>
      <p>O grupo 17 (VIIA) reúne os <strong>halogênios</strong> (F, Cl, Br, I, At), ametais muito reativos que formam sais com metais. O grupo 18 (VIIIA) traz os <strong>gases nobres</strong> (He, Ne, Ar, Kr, Xe, Rn), estáveis por terem camada de valência completa.</p>
      <figure class="visual-block"><figcaption>Famílias principais</figcaption><p>1: alcalinos; 2: alcalino-terrosos</p><p>13: família do boro; 14: do carbono</p><p>15: do nitrogênio; 16: calcogênios</p><p>17: halogênios; 18: gases nobres</p></figure></section>
      <section id="outras"><h2>Outras famílias e os metais de transição</h2>
      <p>O grupo 13 (IIIA) é a família do boro; o 14 (IVA), do carbono; o 15 (VA), do nitrogênio; e o 16 (VIA), dos <strong>calcogênios</strong> (O, S, Se, Te, Po). Essa nomenclatura aparece com frequência em provas.</p>
      <p>Os grupos 3 a 12 (bloco d) são os metais de transição, como ferro, cobre, zinco, prata e ouro. Têm propriedades típicas de metais, vários estados de oxidação e formam compostos coloridos.</p>
      <p>Abaixo, os lantanídeos (terras raras) e os actinídeos completam a tabela. Muitos actinídeos são radioativos e têm aplicações nucleares e médicas.</p>
      <div class="lesson-note"><strong>Alcalino ≠ alcalino-terroso</strong><p>Alcalinos (grupo 1) têm um elétron de valência e formam cátions +1. Alcalino-terrosos (grupo 2) têm dois elétrons de valência e formam cátions +2. Trocar os nomes é um erro clássico em questões de classificação.</p></div></section>
      <section id="propriedades"><h2>Metais, ametais e semimetais</h2>
      <p>Os <strong>metais</strong> têm brilho, conduzem calor e eletricidade, são maleáveis (formam lâminas), dúcteis (formam fios) e, em geral, têm altos pontos de fusão. Tendem a perder elétrons e formar cátions.</p>
      <p>Os <strong>ametais</strong> são maus condutores, quebradiços e têm pontos de fusão variados (o enxofre funde a 115 °C, o carbono sublima acima de 3 500 °C). Tendem a ganhar elétrons e formar ânions.</p>
      <p>Os <strong>semimetais</strong> têm propriedades intermediárias e são semicondutores — base da indústria eletrônica (silício e germânio em chips). Os <strong>gases nobres</strong> têm baixa reatividade, usados em iluminação e atmosferas inertes.</p></section>
      <section id="aplicacao"><h2>Reconhecendo elementos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique: sódio, cloro, silício, neônio e ferro; indique família e tendência iônica.</h3><ol><li>Sódio: metal alcalino (grupo 1), perde 1 elétron → Na⁺.</li><li>Cloro: halogênio (grupo 17), ganha 1 elétron → Cl⁻.</li><li>Silício: semimetal (grupo 14), semicondutor.</li><li>Neônio: gás nobre (grupo 18), estável, sem tendência iônica.</li><li>Ferro: metal de transição (grupo 8), forma Fe²⁺ e Fe³⁺.</li></ol><p>A tendência iônica decorre da posição: quanto mais à esquerda, maior a facilidade de perder elétrons; quanto mais à direita, maior a de ganhar.</p></div>
      <p>Essa leitura explica a formação de NaCl: um metal do grupo 1 e um ametal do grupo 17 se combinam em uma proporção 1:1, unidos por atração eletrostática.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Famílias: 1 alcalinos, 2 alcalino-terrosos, 15 nitrogênio, 16 calcogênios, 17 halogênios, 18 gases nobres. Metais perdem elétrons; ametais ganham; semimetais são semicondutores.</p></section>`,
    review: `<h2>Revisão · classificação dos elementos</h2><ul><li>Grupo 1: alcalinos; 2: alcalino-terrosos.</li><li>15: família do nitrogênio; 16: calcogênios.</li><li>17: halogênios; 18: gases nobres.</li><li>Metais: brilho, condução, maleabilidade, ductilidade.</li><li>Semimetais: semicondutores (Si, Ge).</li></ul><p><strong>Teste rápido:</strong> Na é alcalino (→ Na⁺); Cl é halogênio (→ Cl⁻); Ne é gás nobre estável.</p>`,
    questions: [
      {question:'Os elementos do grupo 17 são chamados de:',options:['calcogênios','halogênios','gases nobres','alcalino-terrosos','metais de transição'],answer:1,explanation:'O grupo 17 reúne F, Cl, Br, I e At: os halogênios, ametais muito reativos.'},
      {question:'Os metais alcalino-terrosos pertencem ao grupo:',options:['1','2','13','17','18'],answer:1,explanation:'O grupo 2 contém Be, Mg, Ca, Sr, Ba e Ra, com dois elétrons de valência e cátions +2.'},
      {question:'Uma propriedade característica dos metais é:',options:['serem maus condutores','formarem ânions com facilidade','conduzirem eletricidade e serem maleáveis','serem sempre gases','terem camada de valência completa'],answer:2,explanation:'Brilho, condutividade térmica e elétrica, maleabilidade e ductilidade são típicas dos metais.'},
      {question:'O silício é classificado como:',options:['metal alcalino','ametal','semimetal','gás nobre','halogênio'],answer:2,explanation:'O silício é semimetal, com propriedades intermediárias e uso como semicondutor.'},
      {question:'Os gases nobres são pouco reativos porque:',options:['têm camada de valência completa','têm apenas um elétron','são radioativos','têm massa atômica alta','são ametais'],answer:0,explanation:'A configuração estável (8 elétrons na valência, exceto o He com 2) explica a baixa reatividade.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Propriedades Periódicas': {
    intro: 'Raio atômico, energia de ionização e eletronegatividade variam de forma regular na tabela. Entenda as tendências e a razão física por trás delas.',
    article: `
      <section id="raio"><h2>Raio atômico</h2>
      <p>O raio atômico cresce de cima para baixo em um grupo, porque o número de camadas aumenta e os elétrons mais externos ficam mais distantes do núcleo. Cresce também da direita para a esquerda em um período, pois a carga nuclear efetiva diminui.</p>
      <p>Assim, o maior átomo é o césio (ou o frâncio, no grupo 1) e o menor é o hélio, entre os elementos comuns. Comparando o sódio com o cloro, ambos no 3º período, o sódio tem raio maior.</p>
      <p>Cátions são menores que os átomos de origem, e ânions são maiores. Entre íons isoeletrônicos, quanto menor o Z, maior o raio — por isso o N³⁻ é maior que o Al³⁺.</p>
      <figure class="visual-block"><figcaption>Tendências</figcaption><p>Raio: cresce para baixo e para a esquerda</p><p>Eletronegatividade: cresce para cima e para a direita</p><p>Energia de ionização: cresce para cima e para a direita</p><p>Caráter metálico: cresce para baixo e para a esquerda</p></figure></section>
      <section id="ionizacao"><h2>Energia de ionização</h2>
      <p>A energia de ionização é a energia necessária para retirar um elétron de um átomo isolado no estado gasoso. Quanto menor o raio e maior a atração nuclear, maior a energia exigida.</p>
      <p>Por isso a primeira ionização cresce da esquerda para a direita e de baixo para cima. Os metais alcalinos têm energia de ionização baixa e perdem elétrons com facilidade; os gases nobres, energia altíssima.</p>
      <p>Há irregularidades causadas pelas configurações eletrônicas: subníveis completos ou semipreenchidos são mais estáveis. A segunda ionização é sempre maior que a primeira, porque o átomo já está positivo e atrai mais os elétrons restantes.</p>
      <div class="lesson-note"><strong>Por que o flúor não é o maior</strong><p>Apesar de estar no grupo dos halogênios, o flúor tem raio pequeno: está no 2º período. Já o iodo, no 5º período, é bem maior. Comparar elementos de períodos diferentes exige cuidado.</p></div></section>
      <section id="eletronegatividade"><h2>Eletronegatividade e afinidade eletrônica</h2>
      <p>A eletronegatividade é a tendência de um átomo em atrair elétrons para si em uma ligação. Cresce de baixo para cima e da esquerda para a direita, com o flúor como elemento mais eletronegativo (4,0 na escala de Pauling).</p>
      <p>A ordem prática é: F &gt; O &gt; N ≈ Cl &gt; Br &gt; I &gt; S &gt; C. Essa sequência permite prever polaridade de ligações e o sentido de deslocamento de elétrons.</p>
      <p>A afinidade eletrônica é a energia liberada quando um átomo isolado recebe um elétron. A tendência geral acompanha a eletronegatividade, com valores elevados nos halogênios. Os gases nobres, por já terem camada completa, apresentam afinidade muito baixa.</p></section>
      <section id="aplicacao"><h2>Usando as tendências</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Ordene em ordem crescente de raio atômico: Na, Cl, K e Br. Justifique.</h3><ol><li>K está no 4º período e no grupo 1: maior raio entre os quatro.</li><li>Na está no 3º período e no grupo 1; Br, no 4º período e grupo 17; Cl, no 3º período e grupo 17.</li><li>Comparando Na e Cl: o raio cresce para a esquerda, então Na &gt; Cl.</li><li>Comparando K e Br: K está mais à esquerda, então K &gt; Br. E Br (4º período) &gt; Cl (3º período).</li></ol><p>Ordem crescente: Cl &lt; Na &lt; Br &lt; K — com Na e Br próximos, porque o efeito de período e de grupo se compensa parcialmente.</p></div>
      <p>As tendências são qualitativas: comparar elementos de períodos e grupos diferentes exige analisar os dois efeitos ao mesmo tempo, sem aplicar uma regra isolada.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Raio cresce para baixo e à esquerda; eletronegatividade e energia de ionização crescem para cima e à direita. Cátions são menores, ânions maiores. Flúor é o mais eletronegativo.</p></section>`,
    review: `<h2>Revisão · propriedades periódicas</h2><ul><li>Raio atômico: aumenta para baixo e à esquerda.</li><li>Eletronegatividade: aumenta para cima e à direita (F é o maior).</li><li>Energia de ionização: aumenta para cima e à direita.</li><li>Caráter metálico: aumenta para baixo e à esquerda.</li><li>Cátion menor; ânion maior; isoeletrônicos: menor Z, maior raio.</li></ul><p><strong>Teste rápido:</strong> raio K &gt; Na &gt; Cl; eletronegatividade F &gt; O &gt; N.</p>`,
    questions: [
      {question:'O raio atômico, ao descer em um grupo, tende a:',options:['aumentar','diminuir','permanecer constante','oscilar','zerar'],answer:0,explanation:'Com mais camadas, os elétrons externos ficam mais distantes do núcleo, aumentando o raio.'},
      {question:'O elemento mais eletronegativo da tabela é o:',options:['oxigênio','cloro','flúor','nitrogênio','hélio'],answer:2,explanation:'O flúor tem eletronegatividade 4,0 na escala de Pauling, a maior entre os elementos.'},
      {question:'Comparando Na e Cl, ambos no 3º período, o raio maior é do:',options:['sódio','cloro','são iguais','depende da temperatura','não é possível comparar'],answer:0,explanation:'O raio cresce da direita para a esquerda no período; o sódio tem 11 prótons e o cloro 17, com maior atração nuclear no cloro.'},
      {question:'A energia de ionização é maior para elementos:',options:['com raio grande e poucos prótons','com raio pequeno e alta carga nuclear efetiva','metálicos','do grupo 1','radioativos'],answer:1,explanation:'Quanto menor o raio e maior a atração do núcleo, mais energia é necessária para retirar um elétron.'},
      {question:'Entre os íons isoeletrônicos N³⁻, O²⁻, F⁻, Na⁺ e Mg²⁺, o de maior raio é:',options:['Mg²⁺','Na⁺','F⁻','O²⁻','N³⁻'],answer:4,explanation:'Com o mesmo número de elétrons, o menor número atômico (N, Z = 7) gera menor atração nuclear e maior raio.'}
    ]
  }
};
