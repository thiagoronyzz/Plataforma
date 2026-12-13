// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaZoologia = {
  'biologia::Evolução e Diversidade dos Seres Vivos::Vírus': {
    intro: 'Vírus ficam na fronteira do que se chama de vivo: têm informação genética e evoluem, mas não têm célula nem metabolismo. Entender essa natureza explica por que são tão difíceis de combater.',
    article: `
      <section id="estrutura"><h2>Estrutura mínima</h2>
      <p>Um vírus tem material genético, DNA ou RNA, nunca os dois ao mesmo tempo, envolto por uma cápsula de proteína chamada capsídeo. Cada capsômero é uma subunidade proteica que se organiza em formas helicoidais, icosaédricas ou complexas.</p>
      <p>Alguns vírus, chamados envelopados, têm uma membrana lipídica externa derivada da célula hospedeira, com glicoproteínas próprias. Essa membrana é sensível a álcool e sabão, o que explica a eficácia da higienização contra vírus como o da gripe.</p>
      <p>O tamanho é de dezenas a centenas de nanômetros, menor que a maioria das bactérias. Por isso não são vistos em microscópio óptico, somente em eletrônico ou por seus efeitos em culturas de células.</p>
      <figure class="visual-block"><figcaption>Componentes virais</figcaption><p>Genoma: DNA ou RNA</p><p>Capsídeo: proteínas</p><p>Envelope: lipídios da célula</p><p>Espículas: reconhecimento do receptor</p></figure></section>
      <section id="hospedeiro"><h2>Especificidade e ciclos</h2>
      <p>A especificidade depende do encaixe entre espícula e receptor de membrana. É por isso que um vírus animal raramente infecta plantas, e que alguns vírus são restritos a uma espécie.</p>
      <p>No ciclo lítico, o vírus se replica, destrói a célula e libera novas partículas. No ciclo lisogênico, o genoma viral se integra ao da célula e é copiado junto com ele por gerações, até ser ativado por um estímulo. Retrovírus, como o HIV, convertem RNA em DNA com a transcriptase reversa antes de integrar.</p>
      <div class="lesson-note"><strong>Não é antibiótico</strong><p>Vírus não têm parede celular, ribossomos próprios nem vias metabólicas. Antibióticos não têm alvo neles. Vacinas e antivirais específicos atuam, respectivamente, na prevenção e em etapas do ciclo.</p></div></section>
      <section id="origem"><h2>Origem e classificação</h2>
      <p>Há três hipóteses para a origem: vírus como fragmentos de material genético celular que se tornaram independentes, como parasitas que perderam estruturas, ou como remanescentes de um mundo de RNA anterior à célula. Nenhuma explica todos os casos.</p>
      <p>A classificação de Baltimore agrupa os vírus pelo tipo de genoma e pela estratégia de replicação: DNA dupla fita, DNA simples fita, RNA dupla fita, RNA de sentido positivo, RNA de sentido negativo, retrovírus e pararetrovírus.</p>
      <p>Agentes ainda mais simples existem: viroides, apenas RNA circular sem capsídeo, que afetam plantas, e príons, proteínas alteradas que transmitem seu formato e causam doenças neurodegenerativas, como a encefalopatia espongiforme bovina.</p></section>
      <section id="resolucao"><h2>Por que a gripe exige vacina anual</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A vacina da gripe muda todos os anos. Qual a explicação?</h3><ol><li>O vírus tem genoma de RNA, com replicação propensa a erros.</li><li>Mutações alteram as espículas reconhecidas pelo sistema imune.</li><li>Recombinações entre linhagens também geram novas combinações.</li><li>A imunidade anterior deixa de reconhecer a versão nova com a mesma eficiência.</li></ol><p>Conclusão: a alta taxa de mutação e a recombinação justificam a atualização periódica da vacina e a vigilância global de linhagens.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Vírus tem capsídeo e um só tipo de ácido nucleico. Especificidade vem do receptor. Ciclo lítico destrói; lisogênico integra. Baltimore classifica por genoma.</p></section>`,
    review: `<h2>Revisão · vírus</h2><ul><li>Genoma é DNA ou RNA, nunca os dois.</li><li>Capsídeo é proteico; envelope é lipídico.</li><li>Retrovírus usam transcriptase reversa.</li><li>Ciclo lisogênico integra o genoma viral.</li><li>Príons são proteínas infecciosas; viroides, RNA sem capsídeo.</li></ul><p><strong>Teste rápido:</strong> envelopados são sensíveis a sabão e álcool, pois têm membrana lipídica.</p>`,
    questions: [
      {question:'Um capsídeo é formado por:',options:['lipídios','proteínas','carboidratos','DNA','RNA mensageiro'],answer:1,explanation:'Os capsômeros são subunidades proteicas.'},
      {question:'O envelope viral se origina de:',options:['parede bacteriana','membrana da célula hospedeira','capsídeo','ribossomo viral','mitocôndria'],answer:1,explanation:'É retirado da membrana da célula durante a saída do vírus.'},
      {question:'No ciclo lisogênico, o genoma viral:',options:['destrói a célula imediatamente','integra-se ao genoma celular','é degradado','vira capsídeo','é expulso'],answer:1,explanation:'Fica latente e é replicado junto com a célula.'},
      {question:'A enzima que converte RNA viral em DNA é:',options:['DNA polimerase','transcriptase reversa','ligase','protease','helicase'],answer:1,explanation:'Retrovírus usam essa enzima antes da integração.'},
      {question:'Príons são:',options:['vírus gigantes','proteínas com conformação infecciosa','bactérias sem parede','viroides de plantas','fungos unicelulares'],answer:1,explanation:'São proteínas alteradas, sem ácido nucleico.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Evolução e Classificação dos Animais': {
    intro: 'Animais são pluricelulares heterótrofos por ingestão. A história do grupo é contada pela simetria, pelos folhetos germinativos e pela cavidade corporal.',
    article: `
      <section id="origem"><h2>Origem animal</h2>
      <p>Animais provavelmente surgiram de um ancestral colonial de coanocitos, flagelados aquáticos semelhantes às células de esponjas. A multicelularidade com divisão de funções abriu caminho para tecidos e órgãos.</p>
      <p>A comparação de genes mostra que os grupos mais basais são as esponjas e, logo depois, os cnidários. A grande diversificação no período Cambriano deixou fósseis de quase todos os grandes planos corporais.</p>
      <figure class="visual-block"><figcaption>Critérios de classificação</figcaption><p>Simetria: radial ou bilateral</p><p>Folhetos: dois ou três</p><p>Cavidade: acelomado, pseudocelomado, celomado</p><p>Blástula: protostômio ou deuterostômio</p></figure></section>
      <section id="simetria"><h2>Simetria e folhetos</h2>
      <p>Esponjas não têm simetria definida. Cnidários têm simetria radial, o que funciona bem para animais sésseis que recebem estímulo de todas as direções. Bilaterais têm plano sagital único e concentração nervosa anterior.</p>
      <p>Diblásticos têm ectoderme e endoderme, com a mesoglea entre elas. Triblásticos acrescentam a mesoderme, origem de músculos, ossos, sangue e órgãos internos.</p>
      <p>A cefalização acompanha a simetria bilateral: a cabeça concentra órgãos sensoriais e gânglios, o que permite respostas rápidas e locomoção dirigida.</p>
      <div class="lesson-note"><strong>Celoma não é obrigatório</strong><p>O celoma é cavidade revestida por mesoderme. Platelmintos são acelomados, nematelmintos têm pseudoceloma, anelídeos e demais têm celoma. A cavidade permite órgãos independentes da parede do corpo.</p></div></section>
      <section id="embriao"><h2>Protostômios e deuterostômios</h2>
      <p>No desenvolvimento embrionário, o primeiro orifício vira boca nos protostômios, caso de moluscos, anelídeos e artrópodes. Nos deuterostômios, vira ânus, e a boca surge depois, caso de equinodermos e cordados.</p>
      <p>A clivagem também difere: espiral e determinada nos protostômios, radial e indeterminada nos deuterostômios. Essa última propriedade explica por que gêmeos idênticos são possíveis em vertebrados.</p>
      <p>O esquema é útil, mas tem exceções: alguns grupos protostômios formam celoma por esquizocelia, e a filogenia molecular reorganizou linhagens inteiras, como os Lophotrochozoa e os Ecdysozoa.</p></section>
      <section id="resolucao"><h2>Deduzindo o plano corporal</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um animal tem três folhetos, simetria bilateral, celoma e o blastóporo origina o ânus. Como classificá-lo?</h3><ol><li>Três folhetos: triblástico.</li><li>Simetria bilateral: cefalização e locomoção ativa.</li><li>Blastóporo formando ânus: deuterostômio.</li><li>Celoma verdadeiro revestido por mesoderme.</li></ol><p>Conclusão: é um triblástico celomado deuterostômio, como um equinodermo ou um cordado, e não um inseto ou molusco.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Esponja sem simetria; cnidário radial e diblástico. Bilateral tem cefalização. Celoma reveste por mesoderme. Protostômio: boca primeiro.</p></section>`,
    review: `<h2>Revisão · evolução dos animais</h2><ul><li>Esponjas e cnidários são os grupos mais basais.</li><li>Radial serve a sésseis; bilateral acompanha locomoção.</li><li>Triblásticos têm mesoderme.</li><li>Celoma é revestido por mesoderme.</li><li>Protostômio: boca do blastóporo; deuterostômio: ânus.</li></ul><p><strong>Teste rápido:</strong> simetria bilateral concentra órgãos sensoriais na região anterior.</p>`,
    questions: [
      {question:'A simetria radial é vantajosa para animais que:',options:['correm rápido','ficam fixos e recebem estímulos de todos os lados','escavam galerias','voam','têm celoma'],answer:1,explanation:'A organização em torno do eixo permite detectar presas em qualquer direção.'},
      {question:'A mesoderme origina principalmente:',options:['epiderme','músculos e esqueleto','revestimento intestinal','apenas gametas','células nervosas da pele'],answer:1,explanation:'Dela vêm músculos, ossos, sangue e órgãos internos.'},
      {question:'Animais acelomados não possuem:',options:['simetria','cavidade revestida por mesoderme','folhetos','boca','ânus'],answer:1,explanation:'São maciços entre a parede e o intestino, como os platelmintos.'},
      {question:'Nos deuterostômios, o blastóporo origina:',options:['a boca','o ânus','a notocorda','o celoma','a mesoderme'],answer:1,explanation:'A boca se forma em outra abertura, depois.'},
      {question:'A clivagem radial e indeterminada permite:',options:['formação de gêmeos idênticos','maior número de ovos','desenvolvimento direto','ausência de mesoderme','simetria radial'],answer:0,explanation:'Cada célula inicial mantém a capacidade de formar um embrião completo.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Invertebrados I': {
    intro: 'Poríferos, cnidários, platelmintos e nematelmintos mostram a passagem de uma organização simples para sistemas completos, com boca e ânus separados.',
    article: `
      <section id="poriferos"><h2>Poríferos</h2>
      <p>Esponjas não têm tecidos verdadeiros, órgãos nem sistema nervoso. O corpo é um conjunto de células com funções distintas: coanocitos criam corrente de água, pinacocitos revestem, amebócitos transportam nutrientes e formam espículas.</p>
      <p>A água entra pelos poros, chamados óstios, atravessa o átrio e sai pelo ósculo. Partículas são fagocitadas pelos coanocitos e distribuídas às demais células.</p>
      <p>A reprodução é sexuada, com larva ciliada livre, ou assexuada, por brotamento e fragmentação. Esponjas têm grande capacidade de regeneração e produzem substâncias com potencial farmacológico.</p>
      <figure class="visual-block"><figcaption>Quatro grupos</figcaption><p>Porífero: sem tecidos, filtrador</p><p>Cnidário: radial, cnidocitos</p><p>Platelminto: achatado, acelomado</p><p>Nematelminto: cilíndrico, pseudoceloma</p></figure></section>
      <section id="cnidarios"><h2>Cnidários</h2>
      <p>Águas-vivas, corais e anêmonas têm simetria radial, dois folhetos e uma cavidade digestiva com boca única, a gastrovascular. A digestão começa extracelular e termina dentro das células.</p>
      <p>Células urticantes, os cnidocitos, disparam um fio com toxina ao serem tocadas, o que serve para capturar presas e defender. A cavidade não circula oxigênio pelo corpo, então a difusão resolve as trocas.</p>
      <p>O ciclo alterna pólipo, fixo, e medusa, livre-nadar. Corais formam colônias com esqueleto calcário, base de recifes que abrigam enorme biodiversidade e são sensíveis ao aquecimento da água.</p>
      <div class="lesson-note"><strong>Boca única</strong><p>Cnidários têm uma só abertura, que serve de boca e ânus, chamada de boca-ânus. Platelmintos repetem esse arranjo, enquanto nematelmintos já apresentam tubo digestivo completo.</p></div></section>
      <section id="platelmintos"><h2>Platelmintos e nematelmintos</h2>
      <p>Platelmintos são achatados, sem celoma e com três folhetos. Têm sistema nervoso com gânglios anteriores e cordões, ocelos sensíveis à luz e protonefrídios para excretar, com células-flama.</p>
      <p>A classe Turbellaria é de vida livre, com planárias que se regeneram e se reproduzem assexuadamente por fissão. As demais são parasitas: trematódeos, como o Schistosoma, e cestódeos, como a tênia, sem tubo digestivo.</p>
      <p>Nematelmintos são cilíndricos, com pseudoceloma e tubo digestivo completo, com boca e ânus. A cutícula resistente protege contra a digestão do hospedeiro, e a alta produção de ovos garante a transmissão.</p>
      <p>Ascaris, ancilostoma, filária e larva da bicha-geográfica são exemplos de nematelmintos parasitas de grande impacto em saneamento precário.</p></section>
      <section id="resolucao"><h2>Comparando dois parasitas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que a tênia não precisa de tubo digestivo e o Ascaris precisa?</h3><ol><li>A tênia vive no intestino, onde há alimento já digerido.</li><li>Ela absorve nutrientes pela superfície do corpo, coberto por cutícula.</li><li>O Ascaris tem tubo completo, com boca e ânus, e digere o próprio alimento.</li><li>A ausência de digestão na tênia é uma adaptação ao parasitismo, não uma limitação.</li></ol><p>Conclusão: a perda do tubo digestivo é economia para um animal que vive imerso em alimento pronto.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Esponja filtra sem tecidos. Cnidário tem cnidocito e boca única. Platelminto é achatado e acelomado. Nematelminto tem tubo completo e cutícula.</p></section>`,
    review: `<h2>Revisão · invertebrados iniciais</h2><ul><li>Poríferos não têm tecidos nem sistema nervoso.</li><li>Cnidários têm cnidocitos e cavidade gastrovascular.</li><li>Platelmintos são acelomados, com células-flama.</li><li>Nematelmintos têm pseudoceloma e tubo completo.</li><li>Tênia perdeu o tubo digestivo por absorver alimento pronto.</li></ul><p><strong>Teste rápido:</strong> corais são cnidários coloniais com esqueleto calcário.</p>`,
    questions: [
      {question:'Os coanocitos das esponjas são responsáveis por:',options:['produzir toxinas','criar corrente de água e capturar partículas','formar espículas','revestir o corpo','transmitir impulso nervoso'],answer:1,explanation:'Eles filtram a água que atravessa o átrio.'},
      {question:'A célula urticante dos cnidários é o:',options:['coanocito','cnidocito','amelócito','célula-flama','pinacocito'],answer:1,explanation:'Dispara um filamento com toxina ao ser estimulada.'},
      {question:'Platelmintos excretam por:',options:['nefrídios','células-flama com protonefrídios','túbulos de Malpighi','rins','brânquias'],answer:1,explanation:'As células-flama movem o líquido pelos protonefrídios.'},
      {question:'A cutícula dos nematelmintos é importante porque:',options:['realiza fotossíntese','protege contra a digestão do hospedeiro','produz ovos','forma o celoma','gera movimento'],answer:1,explanation:'É uma barreira contra enzimas e defesas do ambiente.'},
      {question:'A tênia vive no intestino e absorve nutrientes porque:',options:['tem tubo digestivo curto','não possui tubo digestivo e absorve pela superfície','digere fora do corpo','usa cnidocitos','filtra água'],answer:1,explanation:'O alimento já digerido é absorvido diretamente.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Invertebrados II': {
    intro: 'Moluscos, anelídeos, artrópodes e equinodermos ocupam quase todos os ambientes. A diversidade de formas se apoia em conchas, esqueletos e sistemas circulatórios variados.',
    article: `
      <section id="moluscos"><h2>Moluscos</h2>
      <p>O corpo tem cabeça, massa visceral e pé muscular, geralmente protegido por concha de carbonato de cálcio. O manto secreta a concha e forma a cavidade onde ficam as brânquias, chamadas ctenídios.</p>
      <p>Gastrópodes incluem caracóis e lesmas, com torção da massa visceral; bivalves, como mexilhões e ostras, filtram água com sifões; cefalópodes, como polvos e lulas, têm concha interna ou ausente e sistema nervoso sofisticado, com olhos complexos.</p>
      <p>A rádula, estrutura raspadora com dentes de quitina, é típica da maioria dos moluscos, mas está ausente nos bivalves. A circulação é aberta, exceto nos cefalópodes, que têm sistema fechado e mais eficiente.</p>
      <figure class="visual-block"><figcaption>Grupos e marcas</figcaption><p>Molusco: manto, concha, rádula</p><p>Anelídeo: metâmeros, celoma amplo</p><p>Artrópode: exoesqueleto de quitina</p><p>Equinodermo: endoesqueleto e sistema ambulacral</p></figure></section>
      <section id="anelideos"><h2>Anelídeos</h2>
      <p>Minhocas, sanguessugas e poliquetas têm corpo segmentado em metâmeros, com celoma amplo e septos entre os segmentos. A segmentação permite movimentos localizados e favorece a escavação.</p>
      <p>O sistema circulatório é fechado, com vasos e corações laterais; a respiração é cutânea ou por brânquias; a excreção ocorre por nefrídios em cada segmento. Cerdas de quitina ajudam na fixação ao substrato.</p>
      <p>Minhocas revolvem o solo, aumentam a aeração e a infiltração de água, e enriquecem a matéria orgânica. Por isso são indicadoras de qualidade do solo e essenciais na agricultura.</p>
      <div class="lesson-note"><strong>Metameria</strong><p>A repetição de segmentos semelhantes é chamada homologia serial. Ela permitiu, nos artrópodes, a especialização de segmentos em cabeça, tórax e abdômen, com patas e peças bucais distintas.</p></div></section>
      <section id="artropodes"><h2>Artrópodes e equinodermos</h2>
      <p>Artrópodes têm exoesqueleto de quitina, que protege e reduz a perda de água, além de corpo segmentado com apêndices articulados. O crescimento exige muda, controlada por ecdisona.</p>
      <p>Insetos têm três pares de patas, corpo em cabeça, tórax e abdômen e respiração por traqueias; aracnídeos têm quatro pares de patas e quelíceras; crustáceos têm dois pares de antenas e respiração por brânquias; miriápodes têm muitos segmentos e um par de antenas.</p>
      <p>Equinodermos são marinhos, com simetria radial pentâmera no adulto e bilateral na larva, endoesqueleto de placas calcárias e sistema ambulacral com pés tubulares usados na locomoção e na alimentação. Estrelas-do-mar e ouriços são exemplos.</p></section>
      <section id="resolucao"><h2>Comparando adaptações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que os artrópodes são o grupo animal mais diverso?</h3><ol><li>O exoesqueleto protege e evita a dessecação, permitindo ocupar ambientes secos.</li><li>A segmentação com apêndices especializados permite explorar muitos nichos.</li><li>O tamanho pequeno reduz a demanda de recursos e facilita dispersão.</li><li>A metamorfose separa as necessidades da larva e do adulto, reduzindo competição.</li></ol><p>Conclusão: a combinação de esqueleto externo, segmentação e metamorfose explica a grande radiação do grupo.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Molusco tem manto e rádula. Anelídeo é metamérico com celoma amplo. Artrópode tem exoesqueleto e muda. Equinodermo tem simetria pentâmera e pés ambulacrais.</p></section>`,
    review: `<h2>Revisão · invertebrados diversos</h2><ul><li>Manto secreta concha; rádula raspa alimento.</li><li>Cefalópodes têm circulação fechada.</li><li>Anelídeos têm metâmeros e celoma amplo.</li><li>Artrópodes crescem por muda, sob ecdisona.</li><li>Equinodermos têm sistema ambulacral.</li></ul><p><strong>Teste rápido:</strong> insetos têm três pares de patas e traqueias.</p>`,
    questions: [
      {question:'A estrutura que secreta a concha dos moluscos é o:',options:['manto','pé','rádula','sifão','ctenídio'],answer:0,explanation:'O manto deposita carbonato de cálcio e forma a concha.'},
      {question:'A segmentação em anelídeos é vantagem porque:',options:['permite movimento localizado e escavação','elimina o celoma','dispensa nervos','aumenta a concha','substitui brânquias'],answer:0,explanation:'Cada metâmero pode se contrair de forma independente.'},
      {question:'O crescimento dos artrópodes exige muda porque:',options:['o exoesqueleto é rígido e não cresce','não têm celoma','perdem a cutícula na água','o esqueleto é interno','não têm músculos'],answer:0,explanation:'O esqueleto externo limita o crescimento, então é trocado.'},
      {question:'Insetos se diferenciam de aracnídeos por:',options:['terem quatro pares de patas','terem três pares de patas','não terem exoesqueleto','serem aquáticos','não fazerem muda'],answer:1,explanation:'Insetos têm três pares; aracnídeos, quatro.'},
      {question:'O sistema ambulacral dos equinodermos serve para:',options:['fotossíntese','locomoção e alimentação','respiração aérea','produção de concha','excreção de ureia'],answer:1,explanation:'Os pés tubulares funcionam por pressão hidráulica.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Vertebrados': {
    intro: 'Vertebrados são cordados com coluna vertebral, crânio e encéfalo protegido. Peixes, anfíbios, répteis, aves e mamíferos mostram soluções sucessivas para viver fora da água.',
    article: `
      <section id="cordados"><h2>O que é um cordado</h2>
      <p>Todos os cordados apresentam, ao menos na fase embrionária, notocorda, tubo nervoso dorsal, fendas faringianas e cauda pós-anal. Nos vertebrados, a notocorda é substituída pela coluna vertebral.</p>
      <p>Os cordados incluem também os urocordados e os cefalocordados, invertebrados que compartilham essas características na larva ou no adulto. Isso reforça o parentesco entre grupos de aparência muito diferente.</p>
      <figure class="visual-block"><figcaption>Grupos de vertebrados</figcaption><p>Peixes: brânquias e escamas</p><p>Anfíbios: pele úmida e larva aquática</p><p>Répteis: pele seca e ovo com casca</p><p>Aves: penas e ossos leves</p><p>Mamíferos: pelos e glândulas mamárias</p></figure></section>
      <section id="peixes"><h2>Peixes e anfíbios</h2>
      <p>Peixes cartilaginosos, como tubarões, têm esqueleto de cartilagem, escamas placoides e fecundação interna. Peixes ósseos têm esqueleto ósseo, bexiga natatória para flutuação e opérculo cobrindo as brânquias.</p>
      <p>A linha lateral detecta vibrações na água, sentido importante para cardumes e caça. A circulação é simples, com um átrio e um ventrículo, e o coração bombeia sangue para as brânquias.</p>
      <p>Anfíbios dependem de ambientes úmidos porque a pele é permeável e participa das trocas gasosas. A larva, o girino, tem brânquias e cauda; a metamorfose transforma o animal em adulto pulmonado e com quatro patas.</p>
      <div class="lesson-note"><strong>Ovo amniótico</strong><p>O ovo com casca e membranas amnióticas, surgido nos répteis, permite reprodução em ambiente seco. É uma das inovações mais importantes na conquista definitiva do ambiente terrestre.</p></div></section>
      <section id="repteis"><h2>Répteis, aves e mamíferos</h2>
      <p>Répteis têm pele seca com escamas queratinizadas, respiração apenas pulmonar e excreção de ácido úrico, que economiza água. A temperatura corporal depende do ambiente, com termorregulação comportamental, como tomar sol.</p>
      <p>Aves têm penas, ossos leves e pneumáticos, sacos aéreos, coração com quatro cavidades e endotermia. O alto metabolismo sustenta o voo, e a excreção de ácido úrico reduz peso. Bico sem dentes diminui a carga.</p>
      <p>Mamíferos têm pelos, glândulas mamárias, diafragma e dentes diferenciados. São endotérmicos e, na maioria, vivíparos com placenta. Dividem-se em monotremados, marsupiais e placentários.</p></section>
      <section id="resolucao"><h2>Ligando estrutura e ambiente</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um animal tem pele seca com escamas, põe ovos com casca e excreta ácido úrico. Como interpretar essas características?</h3><ol><li>Pele seca e queratinizada reduz a perda de água.</li><li>O ovo com casca permite desenvolvimento fora da água.</li><li>O ácido úrico é pouco solúvel e economiza água na excreção.</li><li>O conjunto indica réptil, adaptado ao ambiente terrestre.</li></ol><p>Conclusão: as três características convergem para a economia de água, marca da adaptação reptiliana à terra firme.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Cordado tem notocorda e tubo nervoso dorsal. Peixe tem brânquias; anfíbio, pele permeável. Ovo amniótico liberta os répteis da água. Aves: penas e sacos aéreos.</p></section>`,
    review: `<h2>Revisão · vertebrados</h2><ul><li>Notocorda, tubo nervoso dorsal e fendas são marcas de cordado.</li><li>Peixes ósseos têm bexiga natatória.</li><li>Anfíbios têm pele permeável e metamorfose.</li><li>Ovo amniótico permite reprodução terrestre.</li><li>Aves e mamíferos são endotérmicos.</li></ul><p><strong>Teste rápido:</strong> ácido úrico e casca no ovo reduzem a dependência de água.</p>`,
    questions: [
      {question:'A notocorda nos vertebrados é substituída por:',options:['coluna vertebral','brânquias','pulmões','escamas','bexiga natatória'],answer:0,explanation:'A coluna forma o eixo de sustentação do corpo.'},
      {question:'A bexiga natatória permite ao peixe:',options:['respirar ar','controlar a flutuação','digerir algas','detectar vibrações','produzir veneno'],answer:1,explanation:'Ela ajusta a densidade do corpo na coluna de água.'},
      {question:'A pele dos anfíbios participa da respiração porque é:',options:['seca e queratinizada','úmida e permeável','coberta por penas','revestida de quitina','impermeável'],answer:1,explanation:'A umidade permite a difusão de gases pela superfície.'},
      {question:'O ovo amniótico foi decisivo porque:',options:['permitiu reprodução longe da água','aumentou o número de ovos','eliminou a casca','dispensou a fecundação','reduziu o tamanho do embrião'],answer:0,explanation:'As membranas internas criam um ambiente aquoso protegido.'},
      {question:'A endotermia de aves e mamíferos depende de:',options:['exposição ao sol','alto metabolismo com produção de calor','baixa atividade','respiração cutânea','excreção de amônia'],answer:1,explanation:'O calor é gerado internamente pela atividade metabólica.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Fisiologia Comparada': {
    intro: 'Comparar sistemas mostra como o mesmo problema, transportar gases, nutrientes e resíduos, recebe soluções diferentes conforme o ambiente e o tamanho do animal.',
    article: `
      <section id="respiracao"><h2>Respiração</h2>
      <p>Animais pequenos e de corpo fino trocam gases por difusão pela superfície, como esponjas e platelmintos. O aumento de tamanho exige superfície especializada: brânquias na água, pulmões e traqueias no ar.</p>
      <p>Brânquias têm lamelas que multiplicam a área e vasos em contracorrente, o que maximiza a captação de oxigênio dissolvido. Insetos usam traqueias, tubos que levam ar direto às células, sem participação do sangue no transporte.</p>
      <p>Pulmões de anfíbios são simples e contam com a pele; nos répteis, aves e mamíferos, a superfície se divide em alvéolos ou parabronquios. Aves têm sacos aéreos e fluxo unidirecional, o sistema mais eficiente entre vertebrados.</p>
      <figure class="visual-block"><figcaption>Soluções comparadas</figcaption><p>Difusão: corpo fino</p><p>Brânquias: água</p><p>Traqueias: insetos</p><p>Pulmões: vertebrados terrestres</p></figure></section>
      <section id="circulacao"><h2>Circulação</h2>
      <p>Peixes têm circulação simples: coração com duas câmaras, sangue passa pelo coração uma vez por ciclo e vai às brânquias antes do corpo. Anfíbios e répteis têm circulação dupla incompleta, com mistura parcial de sangues.</p>
      <p>Aves, crocodilianos e mamíferos têm circulação dupla completa, com quatro cavidades e separação total entre sangue arterial e venoso. Isso sustenta metabolismo alto e endotermia.</p>
      <p>Invertebrados apresentam circulação aberta, com hemolinfa banhando órgãos, ou fechada, com vasos contínuos. A hemoglobina, com ferro, e a hemocianina, com cobre, são pigmentos que transportam oxigênio.</p>
      <div class="lesson-note"><strong>Pressão e tamanho</strong><p>Animais maiores precisam de pressão maior para vencer a resistência dos vasos. Por isso a circulação fechada com coração potente predomina entre os vertebrados ativos.</p></div></section>
      <section id="excrecao"><h2>Excreção e sistema nervoso</h2>
      <p>O resíduo nitrogenado varia com a disponibilidade de água. Amônia é tóxica e exige muita água, típica de peixes; ureia é menos tóxica, usada por mamíferos e anfíbios; ácido úrico é pouco solúvel e economiza água, usado por aves, répteis e insetos.</p>
      <p>Órgãos excretores incluem nefrídios em anelídeos, túbulos de Malpighi em insetos, glândulas verdes em crustáceos e rins em vertebrados. Cada um filtra o líquido interno e devolve ao corpo o que é útil.</p>
      <p>O sistema nervoso varia de redes difusas, em cnidários, a gânglios cefálicos e cordões, em invertebrados, até encéfalo e medula em vertebrados. A cefalização cresce com a importância da locomoção ativa e dos sentidos.</p></section>
      <section id="resolucao"><h2>Explicando pela demanda</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que aves excretam ácido úrico e peixes excretam amônia?</h3><ol><li>Peixes vivem em água abundante, que dilui a amônia tóxica.</li><li>Aves precisam economizar água e reduzir peso para o voo.</li><li>O ácido úrico é pouco solúvel, sai como pasta e usa pouca água.</li><li>Cada estratégia responde à disponibilidade de água e à demanda energética.</li></ol><p>Conclusão: o tipo de excreta reflete o ambiente e o modo de vida, não uma superioridade de um grupo sobre o outro.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Superfície para trocas cresce com o tamanho. Circulação dupla completa sustenta endotermia. Amônia gasta água; ureia é intermediária; ácido úrico economiza.</p></section>`,
    review: `<h2>Revisão · fisiologia comparada</h2><ul><li>Trocas por difusão exigem corpo fino.</li><li>Brânquias usam contracorrente; insetos usam traqueias.</li><li>Circulação dupla completa: quatro cavidades.</li><li>Amônia, ureia e ácido úrico diferem no gasto de água.</li><li>Cefalização acompanha locomoção ativa.</li></ul><p><strong>Teste rápido:</strong> insetos transportam gases por traqueias, sem depender do sangue.</p>`,
    questions: [
      {question:'O fluxo em contracorrente nas brânquias serve para:',options:['reduzir a área de troca','maximizar a captação de oxigênio','aquecer o sangue','filtrar resíduos','bombear hemolinfa'],answer:1,explanation:'O gradiente se mantém alto ao longo de toda a lâmina.'},
      {question:'A circulação dupla completa caracteriza:',options:['peixes','anfíbios adultos','aves e mamíferos','cnidários','platelmintos'],answer:2,explanation:'São quatro cavidades com separação total dos sangues.'},
      {question:'A excreção de amônia é viável em peixes porque:',options:['há muita água disponível','a amônia não é tóxica','eles não produzem resíduos','usam ácido úrico','têm pele seca'],answer:0,explanation:'A água dissolve e dilui o resíduo tóxico.'},
      {question:'Os túbulos de Malpighi são órgãos excretores de:',options:['insetos','minhocas','crustáceos','peixes','aves'],answer:0,explanation:'Eles retiram resíduos da hemolinfa e os lançam no intestino.'},
      {question:'A cefalização é maior em animais com:',options:['simetria radial e vida séssil','locomoção ativa e simetria bilateral','ausência de tecidos','respiração cutânea','reprodução assexuada'],answer:1,explanation:'Sensores e gânglios na frente favorecem respostas rápidas.'}
    ]
  }
};
