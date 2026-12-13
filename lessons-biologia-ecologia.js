// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaEcologia = {
  'biologia::Ecologia e Meio Ambiente::Conceitos Fundamentais': {
    intro: 'Ecologia estuda as relações entre seres vivos e ambiente. Antes de qualquer cálculo, é preciso fixar quem é quem no ecossistema.',
    article: `
      <section id="definicoes"><h2>População, comunidade, ecossistema</h2>
      <p>População é o conjunto de indivíduos da mesma espécie numa área. Comunidade reúne todas as populações que ali convivem.</p>
      <p>Ecossistema soma a comunidade ao ambiente físico, com as trocas de matéria e energia. Bioma é um conjunto de ecossistemas com clima e vegetação característicos.</p>
      <p>Biosfera é a soma de todos os ecossistemas do planeta, a camada onde existe vida.</p>
      <figure class="visual-block"><figcaption>Do indivíduo à biosfera</figcaption><p>Indivíduo</p><p>População</p><p>Comunidade</p><p>Ecossistema e bioma</p></figure></section>
      <section id="nicho"><h2>Habitat e nicho</h2>
      <p>Habitat é o lugar onde a espécie vive. Nicho é o conjunto de recursos e relações que ela usa: o que come, quando é ativa, com quem compete.</p>
      <p>Duas espécies podem ocupar o mesmo habitat e ter nichos diferentes, o que reduz a competição.</p>
      <p>O princípio da exclusão competitiva prevê que nichos idênticos não coexistem por muito tempo: uma espécie tende a prevalecer.</p>
      <div class="lesson-note"><strong>Fatores abióticos e bióticos</strong><p>Abióticos são luz, temperatura, água e solo. Bióticos são os outros seres vivos, entre predadores, presas e competidores. Os dois definem a distribuição das espécies.</p></div></section>
      <section id="produtores"><h2>Papéis tróficos</h2>
      <p>Produtores sintetizam matéria orgânica a partir de inorgânica, por fotossíntese ou quimiossíntese. São a base de toda cadeia.</p>
      <p>Consumidores se alimentam de outros seres. Decompositores quebram a matéria orgânica morta e devolvem nutrientes ao ambiente.</p>
      <p>Sem decompositores, nutrientes ficariam presos em restos e os ciclos biogeoquímicos parariam.</p></section>
      <section id="resolucao"><h2>Lendo um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma lagoa há algas, microcrustáceos, lambaris e garças. Como classificar?</h3><ol><li>Algas são produtores: fazem fotossíntese.</li><li>Microcrustáceos são consumidores primários, herbívoros.</li><li>Lambaris são consumidores secundários ao comer os crustáceos.</li><li>Garças são consumidoras terciárias, e as bactérias do fundo decompõem.</li></ol><p>A classificação depende da dieta observada, não do tamanho do animal.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>População é uma espécie; comunidade, várias; ecossistema inclui o ambiente físico. Habitat é o lugar, nicho é o modo de vida.</p></section>`,
    review: `<h2>Revisão · conceitos de ecologia</h2><ul><li>População: uma espécie.</li><li>Comunidade: todas as populações.</li><li>Ecossistema: comunidade mais ambiente.</li><li>Habitat é o lugar; nicho é o modo de vida.</li><li>Decompositores devolvem nutrientes.</li></ul><p><strong>Teste rápido:</strong> algas são produtores; bactérias do fundo, decompositores.</p>`,
    questions: [
      {question:'O conjunto de todas as populações de uma área forma a:',options:['população','comunidade','biosfera','bioma','espécie'],answer:1,explanation:'Comunidade reúne populações de espécies diferentes.'},
      {question:'Nicho ecológico é:',options:['o local onde a espécie vive','o conjunto de recursos e relações que a espécie usa','a área geográfica do bioma','o número de indivíduos','a cadeia alimentar inteira'],answer:1,explanation:'O nicho descreve o modo de vida, não apenas o endereço.'},
      {question:'O princípio da exclusão competitiva afirma que:',options:['espécies idênticas coexistem sempre','nichos idênticos não coexistem por muito tempo','a competição não existe','predadores excluem presas','nicho é o habitat'],answer:1,explanation:'A competição leva à exclusão ou à diferenciação de nichos.'},
      {question:'Sem decompositores, os ecossistemas:',options:['ficariam mais ricos','perderiam a reciclagem de nutrientes','não teriam produtores','não teriam consumidores','ficariam iguais'],answer:1,explanation:'A matéria ficaria presa nos restos orgânicos.'},
      {question:'A biosfera pode ser definida como:',options:['um bioma','o conjunto de todos os ecossistemas do planeta','uma população','uma comunidade','o habitat de uma espécie'],answer:1,explanation:'É a camada do planeta onde há vida.'}
    ]
  },
  'biologia::Ecologia e Meio Ambiente::Cadeia e Teia Alimentar': {
    intro: 'A cadeia alimentar mostra quem come quem. A teia mostra que o mundo real é mais emaranhado do que uma fila.',
    article: `
      <section id="cadeia"><h2>A cadeia e seus níveis</h2>
      <p>A cadeia tem produtores, consumidores primários, secundários e terciários, com decompositores atuando em todos os níveis.</p>
      <p>A posição na cadeia é o nível trófico. O número de níveis é limitado pela perda de energia a cada transferência.</p>
      <p>Uma cadeia simples: alga → microcrustáceo → peixe pequeno → peixe grande → ave aquática.</p>
      <figure class="visual-block"><figcaption>Estrutura trófica</figcaption><p>Produtores</p><p>Consumidores primários</p><p>Consumidores secundários e terciários</p><p>Decompositores</p></figure></section>
      <section id="teia"><h2>Teia alimentar</h2>
      <p>Na natureza, um mesmo animal come várias espécies e serve de alimento a outras. Essas conexões formam uma teia.</p>
      <p>A teia é mais estável porque oferece rotas alternativas: a perda de uma presa não elimina necessariamente o predador.</p>
      <p>Remover uma espécie-chave, no entanto, pode desmontar a estrutura mesmo em teias complexas.</p>
      <div class="lesson-note"><strong>Onívoro no meio da teia</strong><p>Quem come de tudo ocupa vários níveis tróficos ao mesmo tempo. Por isso o ser humano aparece em vários pontos e a classificação por nível único fica imprecisa.</p></div></section>
      <section id="decomposicao"><h2>Detritívoros e decompositores</h2>
      <p>Detritívoros, como minhocas e caranguejos, fragmentam matéria morta, aumentando a superfície para a ação dos decompositores.</p>
      <p>Fungos e bactérias concluem a decomposição, liberando minerais que voltam a ser absorvidos pelos produtores.</p>
      <p>Esses organismos fecham o ciclo da matéria, embora não ocupem um nível trófico linear.</p></section>
      <section id="resolucao"><h2>Prevenindo um efeito em cascata</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Se os predadores de topo de uma cadeia forem eliminados, o que se espera?</h3><ol><li>Os consumidores secundários aumentam sem predação.</li><li>Eles consomem mais consumidores primários.</li><li>Os produtores ficam menos pressionados e podem crescer.</li><li>O desequilíbrio pode alterar toda a comunidade.</li></ol><p>Esse efeito em cascata explica por que a extinção de predadores altera a vegetação e até a qualidade da água.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Níveis tróficos: produtor a terciário, com decompositores. Teia é mais estável que cadeia. Espécie-chave desequilibra o sistema.</p></section>`,
    review: `<h2>Revisão · cadeia e teia</h2><ul><li>Produtores abrem a cadeia.</li><li>Nível trófico é a posição na cadeia.</li><li>Teia reúne várias cadeias interligadas.</li><li>Decompositores fecham o ciclo de matéria.</li><li>Predadores de topo exercem efeito em cascata.</li></ul><p><strong>Teste rápido:</strong> retirar predadores de topo pode aumentar os herbívoros e reduzir a vegetação.</p>`,
    questions: [
      {question:'O primeiro nível trófico de uma cadeia é ocupado pelos:',options:['decompositores','produtores','consumidores primários','consumidores terciários','detritívoros'],answer:1,explanation:'Eles sintetizam matéria orgânica a partir de inorgânica.'},
      {question:'Uma teia alimentar é mais estável que uma cadeia porque:',options:['tem menos espécies','oferece rotas alimentares alternativas','não tem predadores','não depende de produtores','é linear'],answer:1,explanation:'A perda de uma presa pode ser compensada por outra.'},
      {question:'Os decompositores atuam:',options:['em um único nível','em todos os níveis, sobre matéria morta','apenas sobre produtores','apenas na água','só em plantas'],answer:1,explanation:'Eles reciclam restos de qualquer nível trófico.'},
      {question:'Efeito em cascata ocorre quando:',options:['um nível é alterado e afeta os demais','há aumento de energia','a cadeia tem um nível','os produtores somem','há migração'],answer:0,explanation:'A mudança em um nível se propaga pela teia.'},
      {question:'O ser humano é difícil de posicionar em um nível trófico porque:',options:['é grande','é onívoro e ocupa vários níveis','não come plantas','é decompositor','não participa de cadeias'],answer:1,explanation:'Sua dieta variada o coloca em posições diferentes.'}
    ]
  },
  'biologia::Ecologia e Meio Ambiente::Fluxo de Energia e Pirâmides Ecológicas': {
    intro: 'A energia entra pelo sol e sai como calor. Em cada transferência, a maior parte se perde, e isso limita o tamanho das cadeias.',
    article: `
      <section id="fluxo"><h2>Fluxo unidirecional</h2>
      <p>A energia entra no ecossistema pela fotossíntese e passa de um nível trófico a outro pela alimentação.</p>
      <p>Em cada transferência, cerca de 90% se perde como calor na respiração, e apenas 10% em média é incorporada ao nível seguinte.</p>
      <p>Por isso a energia não circula: ela flui em um sentido e se degrada. Já a matéria é reciclada continuamente.</p>
      <figure class="visual-block"><figcaption>Pirâmides</figcaption><p>Energia: sempre com base maior</p><p>Números: pode se inverter</p><p>Biomassa: pode se inverter</p><p>Cada transferência perde cerca de 90%</p></figure></section>
      <section id="piramides"><h2>Tipos de pirâmide</h2>
      <p>A pirâmide de energia nunca se inverte, porque a energia disponível diminui a cada nível.</p>
      <p>A de números pode se inverter: uma única árvore sustenta milhares de insetos.</p>
      <p>A de biomassa também pode se inverter em ambientes aquáticos, onde o fitoplâncton se renova rápido e tem biomassa menor que a do zooplâncton no momento da medição.</p>
      <div class="lesson-note"><strong>Por que a cadeia é curta</strong><p>Com 10% de eficiência, o quarto nível recebe 0,1% da energia inicial. Depois disso, a energia é insuficiente para sustentar populações viáveis de predadores.</p></div></section>
      <section id="produtividade"><h2>Produtividade</h2>
      <p>Produtividade primária bruta é toda a matéria orgânica produzida. Líquida é o que sobra depois do gasto na respiração dos produtores.</p>
      <p>Florestas e recifes estão entre os sistemas mais produtivos; desertos e o oceano aberto, entre os menos produtivos por área.</p>
      <p>O oceano contribui muito para o total global porque ocupa área enorme, apesar da baixa produtividade por metro quadrado.</p></section>
      <section id="resolucao"><h2>Calculando a transferência</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Se os produtores fixam 20.000 kcal, quanta energia chega ao consumidor secundário?</h3><ol><li>Primeira transferência: 10% de 20.000 = 2.000 kcal.</li><li>Segunda transferência: 10% de 2.000 = 200 kcal.</li><li>O consumidor secundário dispõe de 200 kcal.</li><li>O terciário teria apenas 20 kcal.</li></ol><p>Cada salto divide por dez. É por isso que dietas baseadas em plantas sustentam mais pessoas que dietas baseadas em carne.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Energia flui e se perde; matéria circula. Eficiência média de 10%. Pirâmide de energia nunca se inverte.</p></section>`,
    review: `<h2>Revisão · fluxo de energia</h2><ul><li>Energia entra pela fotossíntese.</li><li>Cerca de 10% passa para o nível seguinte.</li><li>Energia não é reciclada; matéria é.</li><li>Pirâmide de energia nunca se inverte.</li><li>Produtividade líquida desconta a respiração.</li></ul><p><strong>Teste rápido:</strong> 20.000 kcal nos produtores dão 200 kcal ao consumidor secundário.</p>`,
    questions: [
      {question:'A energia em um ecossistema:',options:['circula como a matéria','flui em um sentido e se degrada','é reciclada pelos decompositores','não depende do sol','volta aos produtores'],answer:1,explanation:'A energia passa e se perde como calor, ao contrário da matéria.'},
      {question:'A eficiência média de transferência entre níveis tróficos é de:',options:['1%','10%','50%','90%','100%'],answer:1,explanation:'Cerca de 90% se perde em cada transferência.'},
      {question:'A pirâmide de energia nunca se inverte porque:',options:['os números são fixos','a energia disponível diminui a cada nível','a biomassa aumenta','os predadores são maiores','há decompositores'],answer:1,explanation:'A base sempre tem mais energia disponível.'},
      {question:'Uma pirâmide de números pode se inverter quando:',options:['uma árvore sustenta muitos insetos','há muitos predadores','a energia é reciclada','os decompositores somem','não há produtores'],answer:0,explanation:'Um único produtor grande pode alimentar muitos consumidores pequenos.'},
      {question:'Produtividade primária líquida é:',options:['toda a matéria produzida','o que resta após a respiração dos produtores','a energia consumida pelos herbívoros','a biomassa dos predadores','o total de decompositores'],answer:1,explanation:'É a produção bruta menos o gasto respiratório.'}
    ]
  },
  'biologia::Ecologia e Meio Ambiente::Ciclos Biogeoquímicos': {
    intro: 'A matéria não se perde: ela circula entre seres vivos, solo, água e atmosfera. Esses são os ciclos biogeoquímicos.',
    article: `
      <section id="carbono"><h2>Ciclo do carbono</h2>
      <p>A fotossíntese retira CO₂ da atmosfera e o transforma em matéria orgânica. Respiração, decomposição e combustão devolvem carbono ao ar.</p>
      <p>Oceanos funcionam como grande reservatório, absorvendo parte do CO₂ emitido.</p>
      <p>Queimar combustíveis fósseis libera carbono que estava fora do ciclo ativo há milhões de anos, desequilibrando o balanço.</p>
      <figure class="visual-block"><figcaption>Ciclos principais</figcaption><p>Carbono: fotossíntese e respiração</p><p>Nitrogênio: fixação e nitrificação</p><p>Água: evaporação e precipitação</p><p>Oxigênio: fotossíntese e respiração</p></figure></section>
      <section id="nitrogenio"><h2>Ciclo do nitrogênio</h2>
      <p>O N₂ atmosférico é inerte para a maioria dos seres. A fixação por bactérias, como as do gênero Rhizobium, o converte em amônia.</p>
      <p>Bactérias nitrificantes transformam amônia em nitrito e nitrato, forma absorvida pelas plantas.</p>
      <p>O retorno ao N₂ ocorre pela desnitrificação. O ciclo só fecha com a ação de micro-organismos.</p>
      <div class="lesson-note"><strong>Leguminosas e adubação verde</strong><p>Plantas leguminosas formam nódulos com bactérias fixadoras. Por isso são usadas em rotação de culturas, enriquecendo o solo sem fertilizante nitrogenado.</p></div></section>
      <section id="outros"><h2>Água, fósforo e oxigênio</h2>
      <p>O ciclo da água depende da evaporação, da transpiração das plantas e da precipitação. A vegetação regula esse fluxo.</p>
      <p>O fósforo não tem fase gasosa: circula apenas entre rochas, solo, água e seres vivos, o que o torna limitante em muitos ambientes.</p>
      <p>O oxigênio é produzido na fotossíntese e consumido na respiração e na combustão.</p></section>
      <section id="resolucao"><h2>Seguindo um átomo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma molécula de N₂ precisa passar por quais etapas para chegar a uma proteína vegetal?</h3><ol><li>Fixadores convertem N₂ em amônia.</li><li>Nitrificantes transformam a amônia em nitrito e nitrato.</li><li>A planta absorve nitrato e o reduz a amônia para síntese.</li><li>A amônia é incorporada a aminoácidos e proteínas.</li></ol><p>Nenhum animal consegue usar N₂ diretamente. A entrada do nitrogênio na cadeia depende dos micro-organismos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Carbono: fotossíntese e respiração. Nitrogênio: fixação, nitrificação, desnitrificação. Fósforo não tem fase gasosa.</p></section>`,
    review: `<h2>Revisão · ciclos</h2><ul><li>Fotossíntese retira CO₂; respiração devolve.</li><li>Fixadores convertem N₂ em amônia.</li><li>Nitrificação produz nitrato.</li><li>Desnitrificação devolve N₂.</li><li>Fósforo não passa pela atmosfera.</li></ul><p><strong>Teste rápido:</strong> sem fixadores, o N₂ atmosférico fica indisponível para as plantas.</p>`,
    questions: [
      {question:'A fixação do nitrogênio é feita principalmente por:',options:['plantas superiores','bactérias','fungos apenas','insetos','animais'],answer:1,explanation:'Bactérias convertem o N₂ em formas assimiláveis.'},
      {question:'O nitrato é produzido no processo de:',options:['desnitrificação','nitrificação','compostagem','respiração','fotossíntese'],answer:1,explanation:'Amônia é oxidada a nitrito e depois a nitrato.'},
      {question:'O fósforo se distingue dos outros ciclos porque:',options:['não tem fase gasosa','é reciclado mais rápido','só existe em animais','vem do ar','não circula'],answer:0,explanation:'Seu ciclo é sedimentar, dependente de rochas e solo.'},
      {question:'Queimar combustíveis fósseis afeta o ciclo do carbono porque:',options:['reduz o oxigênio atmosférico apenas','libera carbono fóssil ao ciclo ativo','impede a fotossíntese','elimina o CO₂','transforma carbono em nitrogênio'],answer:1,explanation:'Estoque geológico passa para a atmosfera somando-se ao ciclo natural.'},
      {question:'A desnitrificação devolve o nitrogênio ao ambiente como:',options:['nitrato','amônia','N₂ atmosférico','nitrito','aminoácido'],answer:2,explanation:'Bactérias convertem nitrato em gás nitrogênio.'}
    ]
  },
  'biologia::Ecologia e Meio Ambiente::Relações Ecológicas': {
    intro: 'Nenhum ser vivo vive isolado. Competição, predação e cooperação moldam as populações e a estrutura das comunidades.',
    article: `
      <section id="harmonicas"><h2>Relações harmônicas</h2>
      <p>Na mutualismo, as duas espécies se beneficiam. Líquens são a associação entre fungo e alga, e as micorrizas unem fungo e raiz.</p>
      <p>No comensalismo, uma espécie se beneficia sem prejudicar a outra, como o peixe que usa o tubarão para transporte.</p>
      <p>No inquilinismo, uma espécie usa a outra como abrigo, sem retirar alimento dela. A orquídea sobre a árvore é o exemplo clássico.</p>
      <figure class="visual-block"><figcaption>Classificação das relações</figcaption><p>Harmônicas: mutualismo, comensalismo, inquilinismo</p><p>Desarmônicas: competição, predação, parasitismo</p><p>Intraespecíficas: mesma espécie</p><p>Interespecíficas: espécies diferentes</p></figure></section>
      <section id="desarmonicas"><h2>Relações desarmônicas</h2>
      <p>Na competição, os dois lados perdem acesso a recursos. Pode ser intraespecífica, mais intensa por usar o mesmo nicho, ou interespecífica.</p>
      <p>Na predação, um mata e consome o outro. No parasitismo, o parasita retira nutrientes do hospedeiro, geralmente sem matá-lo de imediato.</p>
      <p>O parasitismo pode ser ectoparasitismo, na superfície, ou endoparasitismo, no interior do corpo.</p>
      <div class="lesson-note"><strong>Competição e seleção</strong><p>A competição intraespecífica é o motor da seleção natural: indivíduos da mesma espécie disputam os mesmos recursos, e pequenas diferenças podem decidir quem sobrevive.</p></div></section>
      <section id="casos"><h2>Casos que confundem</h2>
      <p>A relação entre formiga e acácia é mutualismo: a planta oferece abrigo e alimento, a formiga protege contra herbívoros.</p>
      <p>Bromélias sobre árvores são inquilinismo, não parasitismo: não retiram nutrientes do hospedeiro.</p>
      <p>O cipó que envolve e sombreia a árvore é competição por luz, com prejuízo para o hospedeiro.</p></section>
      <section id="resolucao"><h2>Classificando relações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um fungo cresce sobre a pele de um sapo e se alimenta de suas células. Que relação é?</h3><ol><li>O fungo se beneficia.</li><li>O sapo é prejudicado pela perda de tecido.</li><li>O fungo vive na superfície do corpo.</li><li>É ectoparasitismo, uma relação desarmônica interespecífica.</li></ol><p>Se ambos se beneficiassem, seria mutualismo. Se o fungo apenas usasse o sapo como abrigo, seria inquilinismo.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Mutualismo: dois ganham. Comensalismo e inquilinismo: um ganha, outro indiferente. Competição, predação e parasitismo: um prejudicado.</p></section>`,
    review: `<h2>Revisão · relações ecológicas</h2><ul><li>Mutualismo beneficia os dois.</li><li>Comensalismo e inquilinismo não prejudicam o outro.</li><li>Competição é desvantajosa para ambos.</li><li>Parasitismo prejudica o hospedeiro.</li><li>Relação intraespecífica ocorre na mesma espécie.</li></ul><p><strong>Teste rápido:</strong> líquen e micorriza são mutualismos.</p>`,
    questions: [
      {question:'A relação em que ambas as espécies se beneficiam é o:',options:['parasitismo','mutualismo','comensalismo','predação','amensalismo'],answer:1,explanation:'As duas partes obtêm vantagem, como no líquen.'},
      {question:'Um organismo usa outro como abrigo sem retirar alimento dele. É:',options:['inquilinismo','parasitismo','predação','competição','mutualismo obrigatório'],answer:0,explanation:'É uma relação harmônica interespecífica.'},
      {question:'A competição intraespecífica tende a ser mais intensa porque:',options:['envolve mais espécies','os indivíduos disputam nichos idênticos','há mais recursos','os predadores ajudam','não há seleção'],answer:1,explanation:'Indivíduos da mesma espécie têm necessidades iguais.'},
      {question:'O cipó que sombreia a árvore hospedeira caracteriza:',options:['mutualismo','competição por luz','inquilinismo','comensalismo','parasitismo'],answer:1,explanation:'A planta prejudica a hospedeira na disputa por luz.'},
      {question:'No parasitismo, o parasita geralmente:',options:['mata o hospedeiro imediatamente','retira nutrientes sem matar de imediato','beneficia o hospedeiro','é sempre externo','não depende do hospedeiro'],answer:1,explanation:'Matar o hospedeiro rapidamente reduziria seu próprio recurso.'}
    ]
  },
  'biologia::Ecologia e Meio Ambiente::Dinâmica de Populações e Comunidades': {
    intro: 'Populações crescem, estabilizam ou declinam. Entender essas curvas ajuda a prever pragas, epidemias e riscos de extinção.',
    article: `
      <section id="crescimento"><h2>Crescimento populacional</h2>
      <p>Sem limites, uma população cresce exponencialmente, com curva em J. Na prática, recursos finitos impõem um limite, gerando a curva em S.</p>
      <p>A capacidade de suporte é o tamanho máximo que o ambiente mantém de forma sustentável. Ao ultrapassá-la, a população tende a cair.</p>
      <p>Natalidade, mortalidade, imigração e emigração determinam o tamanho populacional ao longo do tempo.</p>
      <figure class="visual-block"><figcaption>Curvas de crescimento</figcaption><p>J: exponencial, sem limite</p><p>S: com capacidade de suporte</p><p>Overshoot: ultrapassa e cai</p><p>Populações pequenas sofrem deriva</p></figure></section>
      <section id="estrategias"><h2>Estratégias reprodutivas</h2>
      <p>Espécies r-estrategistas produzem muitos descendentes com pouco cuidado parental, típicas de ambientes instáveis.</p>
      <p>K-estrategistas produzem poucos descendentes, com muito cuidado, e vivem próximas da capacidade de suporte.</p>
      <p>Ameaças de extinção recaem mais sobre K-estrategistas, que se recuperam lentamente de quedas populacionais.</p>
      <div class="lesson-note"><strong>Sucessão ecológica</strong><p>Após uma perturbação, a comunidade passa por estágios até o clímax: primeiro espécies pioneiras, depois arbustos, e por fim árvores. A biodiversidade e a biomassa aumentam, mas a produtividade líquida cai no clímax.</p></div></section>
      <section id="comunidades"><h2>Comunidades</h2>
      <p>Riqueza é o número de espécies; equitabilidade é o quão uniforme é a distribuição dos indivíduos entre elas.</p>
      <p>Ambientes com maior heterogeneidade tendem a ter maior riqueza, por oferecerem mais nichos.</p>
      <p>Espécies invasoras podem reduzir a riqueza local ao competir sem predadores naturais.</p></section>
      <section id="resolucao"><h2>Interpretando uma curva</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma população de cervos cresce rápido, ultrapassa a capacidade de suporte e depois cai bruscamente. O que aconteceu?</h3><ol><li>O crescimento inicial foi exponencial, com recursos abundantes.</li><li>O excesso de indivíduos esgotou o alimento.</li><li>A fome e a doença elevaram a mortalidade.</li><li>Houve overshoot e colapso, com retorno abaixo da capacidade.</li></ol><p>Populações com predadores naturais raramente chegam a esse ponto, porque a predação freia o crescimento antes.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Curva J é exponencial; S considera capacidade de suporte. r e K são estratégias reprodutivas. Sucessão vai de pioneiras ao clímax.</p></section>`,
    review: `<h2>Revisão · populações</h2><ul><li>Curva J: sem limite.</li><li>Curva S: com capacidade de suporte.</li><li>r-estrategistas: muitos descendentes, pouco cuidado.</li><li>K-estrategistas: poucos descendentes, muito cuidado.</li><li>Sucessão termina no clímax.</li></ul><p><strong>Teste rápido:</strong> ultrapassar a capacidade de suporte gera queda populacional.</p>`,
    questions: [
      {question:'A curva em S representa crescimento:',options:['sem limite','limitado pela capacidade de suporte','decrescente sempre','oscilante sem padrão','exponencial puro'],answer:1,explanation:'O crescimento desacelera ao se aproximar do limite ambiental.'},
      {question:'Espécies K-estrategistas têm:',options:['muitos filhotes e pouco cuidado','poucos filhotes e muito cuidado','reprodução assexuada apenas','vida curta','alta mortalidade inicial'],answer:1,explanation:'Investem em sobrevivência dos poucos descendentes.'},
      {question:'A sucessão ecológica começa com espécies:',options:['clímax','pioneiras','invasoras','predadoras de topo','decompositoras apenas'],answer:1,explanation:'Pioneiras colonizam áreas sem solo formado.'},
      {question:'Riqueza de espécies refere-se a:',options:['número de indivíduos','número de espécies','biomassa total','produtividade','nível trófico'],answer:1,explanation:'É a contagem de espécies presentes na comunidade.'},
      {question:'Uma espécie invasora sem predador natural pode:',options:['aumentar a riqueza local','reduzir a riqueza por competição','não afetar a comunidade','virar produtora','impedir a sucessão'],answer:1,explanation:'Sem controle populacional, ela desloca espécies nativas.'}
    ]
  },
  'biologia::Ecologia e Meio Ambiente::Biomas Brasileiros e Mundiais': {
    intro: 'O Brasil concentra grande parte da biodiversidade do planeta. Cada bioma tem clima, solo e vegetação próprios.',
    article: `
      <section id="brasileiros"><h2>Os biomas brasileiros</h2>
      <p>Amazônia: floresta tropical úmida, alta biomassa e rios caudalosos. Ocupa a maior área do país.</p>
      <p>Cerrado: savana com árvores tortuosas e raízes profundas, adaptada ao fogo natural e à estação seca. É o berço das águas, por abrigar nascentes de grandes bacias.</p>
      <p>Caatinga: vegetação xerófila do semiárido, com cactos e plantas que perdem folhas na seca. Mata Atlântica: floresta densa e úmida, hoje reduzida a fragmentos.</p>
      <figure class="visual-block"><figcaption>Seis biomas</figcaption><p>Amazônia</p><p>Cerrado</p><p>Caatinga</p><p>Mata Atlântica</p><p>Pampa</p><p>Pantanal</p></figure></section>
      <section id="outros"><h2>Pampa e Pantanal</h2>
      <p>Pampa: campos do sul, com vegetação rasteira e clima subtropical.</p>
      <p>Pantanal: planície alagável, com cheias sazonais que reorganizam a fauna e a flora a cada ano.</p>
      <p>Além dos biomas terrestres, há ecossistemas costeiros, como manguezais e restingas, com papel de berçário para a vida marinha.</p>
      <div class="lesson-note"><strong>Hotspots</strong><p>Mata Atlântica e Cerrado são considerados hotspots de biodiversidade: alta riqueza e alto grau de ameaça. O critério é a combinação de endemismo e perda de habitat.</p></div></section>
      <section id="mundiais"><h2>Biomas do mundo</h2>
      <p>Florestas tropicais, temperadas e de coníferas; savanas; desertos; tundras; campos e vegetação mediterrânea.</p>
      <p>Clima e disponibilidade de água determinam a formação vegetal dominante, não a latitude isoladamente.</p>
      <p>A tundra tem subsolo congelado e vegetação rasteira, e é particularmente sensível ao aquecimento global.</p></section>
      <section id="resolucao"><h2>Relacionando clima e vegetação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma região tem duas estações bem marcadas, seca longa e solo ácido. Que bioma brasileiro é provável?</h3><ol><li>A seca prolongada exclui florestas úmidas.</li><li>A presença de árvores e não apenas cactos indica savana.</li><li>Solo ácido e profundo é típico do Cerrado.</li><li>As raízes longas permitem captar água em profundidade.</li></ol><p>A Caatinga também tem seca, mas a vegetação é xerófila, com cactos e espinhos predominantes.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Seis biomas brasileiros. Cerrado é berço das águas; Caatinga é xerófila; Pantanal é alagável. Clima define a vegetação.</p></section>`,
    review: `<h2>Revisão · biomas</h2><ul><li>Amazônia: floresta tropical úmida.</li><li>Cerrado: savana, berço das águas.</li><li>Caatinga: xerófila, semiárido.</li><li>Pantanal: planície alagável.</li><li>Mata Atlântica e Cerrado são hotspots.</li></ul><p><strong>Teste rápido:</strong> seca longa com árvores tortuosas e solo ácido indica Cerrado.</p>`,
    questions: [
      {question:'O bioma brasileiro conhecido como berço das águas é o:',options:['Pantanal','Cerrado','Caatinga','Pampa','Mata Atlântica'],answer:1,explanation:'Suas nascentes abastecem grandes bacias hidrográficas.'},
      {question:'A vegetação da Caatinga é caracterizada como:',options:['xerófila','hidrófila','de coníferas','tropical úmida','de tundra'],answer:0,explanation:'Plantas adaptadas à escassez de água, como cactos.'},
      {question:'O Pantanal se distingue por:',options:['ser deserto','sofrer cheias sazonais','não ter fauna','ser floresta de altitude','ter solo congelado'],answer:1,explanation:'A planície alagável reorganiza o ecossistema a cada ano.'},
      {question:'Um hotspot de biodiversidade é definido por:',options:['grande área e poucas espécies','alta riqueza e alto grau de ameaça','clima frio','ausência de endemismo','ser marinho'],answer:1,explanation:'Combina endemismo elevado com perda significativa de habitat.'},
      {question:'A tundra é sensível ao aquecimento porque:',options:['tem muitas árvores','o subsolo congelado pode derreter e liberar metano','não tem solo','é desértica','tem chuvas intensas'],answer:1,explanation:'O degelo do permafrost altera o ecossistema e as emissões.'}
    ]
  }
};
