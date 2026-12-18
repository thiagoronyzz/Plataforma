// Conteúdo autoral por subtópico, escrito para quem está começando do zero.
export const biologiaEvolucao4 = {
  'biologia::Evolução e Diversidade dos Seres Vivos::Cladogramas e Filogenias': {
    intro: 'A árvore da vida em formato de diagrama: quem é parente de quem, e por quê.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Cladograma é um diagrama que representa relações de parentesco evolutivo.</p>
      <p>Cada bifurcação indica uma divergência a partir de um ancestral comum.</p>
      <p>Ele não mostra tempo absoluto nem tamanho: mostra proximidade de parentesco.</p>
      <p>Ler cladograma é a habilidade mais cobrada em sistemática.</p></section>

      <section id="partes"><h2>Anatomia do diagrama</h2>
      <p>As pontas são os grupos atuais ou terminais.</p>
      <p>As linhas são os ramos; os encontros são os nós.</p>
      <p>O nó representa o ancestral comum hipotético.</p>
      <p>A raiz é o ancestral de todo o grupo estudado.</p></section>

      <section id="leitura"><h2>Como ler</h2>
      <p>Grupos que compartilham um nó mais recente são mais próximos.</p>
      <p>Girar um ramo no nó não muda a informação: a ordem horizontal é arbitrária.</p>
      <p>Não se lê "quem está em cima é mais evoluído".</p>
      <p>O que conta é quantos nós separam dois grupos.</p></section>

      <section id="clado"><h2>Clados</h2>
      <p>Clado é um grupo que inclui o ancestral e todos os seus descendentes.</p>
      <p>Também é chamado de grupo monofilético.</p>
      <p>Um grupo parafilético exclui alguns descendentes: "peixes" é o exemplo clássico.</p>
      <p>Um grupo polifilético reúne linhagens sem ancestral exclusivo comum, como "animais voadores".</p></section>

      <section id="caracteres"><h2>Caracteres</h2>
      <p>Caráter ancestral é herdado de um ancestral mais antigo.</p>
      <p>Caráter derivado é uma novidade do grupo.</p>
      <p>Só os caracteres derivados compartilhados indicam parentesco próximo.</p>
      <p>É aqui que a maioria dos erros acontece.</p></section>

      <section id="homoplasia"><h2>Homoplasia</h2>
      <p>É a semelhança que não vem de ancestral comum.</p>
      <p>Pode surgir por convergência ou por reversão.</p>
      <p>Asas em insetos, aves e morcegos são homoplasia.</p>
      <p>Por isso a cladística exige muitos caracteres, não apenas um.</p></section>

      <section id="exemplo"><h2>O exemplo do crocodilo</h2>
      <p>Ave e crocodilo compartilham um ancestral mais recente entre si do que com lagartos.</p>
      <p>Isso parece estranho, porque a aparência é muito diferente.</p>
      <p>Mas o grupo "répteis", como ensinado antigamente, é parafilético.</p>
      <p>Por isso hoje se fala em Sauropsida, incluindo as aves.</p></section>

      <section id="construção"><h2>Como se constrói</h2>
      <p>Escolhem-se caracteres e codificam-se os estados em uma matriz.</p>
      <p>Programas calculam a árvore mais provável, geralmente pelo critério da parcimônia.</p>
      <p>Parcimônia significa preferir a hipótese com menos mudanças evolutivas.</p>
      <p>Dados moleculares permitem estimar também o tempo de divergência.</p></section>

      <section id="relógio"><h2>Relógio molecular</h2>
      <p>Mutações se acumulam em taxa aproximadamente constante em alguns genes.</p>
      <p>Comparando diferenças, estima-se quando duas linhagens se separaram.</p>
      <p>O método precisa de calibração com fósseis.</p>
      <p>É a base das datações em filogenias modernas.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Identificar o grupo mais próximo de outro em um cladograma é cobrança constante.</p>
      <p>Reconhecer clado, parafilético e polifilético aparece muito.</p>
      <p>Distinguir homologia de homoplasia é essencial.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Quem está à direita é mais evoluído."</strong> A posição é arbitrária.</p>
      <p><strong>"Dois grupos parecidos são sempre próximos."</strong> Pode ser convergência.</p>
      <p><strong>"Cladograma mostra tempo."</strong> Mostra parentesco; tempo exige escala calibrada.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Clado:</strong> ancestral e todos os descendentes.</p>
      <p><strong>Parafilético:</strong> exclui parte dos descendentes.</p>
      <p><strong>Parcimônia:</strong> menor número de mudanças.</p>
      <p><strong>Homoplasia:</strong> semelhança sem ancestralidade comum.</p>
      <p>Em uma frase: no cladograma, o que importa é o nó, não a distância na página.</p>
      <p>Um exercício útil: apague mentalmente os nomes e veja apenas a estrutura.</p>
      <p>Se você consegue dizer quais pontas compartilham o nó mais recente, já entendeu o diagrama.</p></section>`,
    review: `<h2>Revisão · Cladogramas</h2><ul><li>Nó, ramo, raiz.</li><li>Clado monofilético.</li><li>Parafilético e polifilético.</li><li>Caráter derivado compartilhado.</li><li>Parcimônia e relógio molecular.</li></ul><p><strong>Teste rápido:</strong> ave é mais próxima do crocodilo que do lagarto.</p>`,
    questions: [
      {question:'Em um cladograma, o nó representa:',options:['o ancestral comum','uma espécie atual','o tempo geológico','um caráter derivado','a extinção de um grupo'],answer:0,explanation:'Ponto de divergência.'},
      {question:'Um grupo que inclui o ancestral e todos os descendentes é:',options:['monofilético','parafilético','polifilético','artificial','fenético'],answer:0,explanation:'Também chamado de clado.'},
      {question:'"Peixes", como grupo tradicional, é considerado:',options:['parafilético','monofilético','polifilético','clado','domínio'],answer:0,explanation:'Exclui os tetrápodes, que descendem de peixes ósseos.'},
      {question:'A semelhança entre asas de insetos e aves é:',options:['homoplasia','homologia','sinapomorfia','plesiomorfia','parcimônia'],answer:0,explanation:'Convergência evolutiva.'},
      {question:'O critério da parcimônia prefere:',options:['menos mudanças evolutivas','mais mudanças','árvores com mais nós','dados morfológicos','a árvore mais antiga'],answer:0,explanation:'Hipótese mais simples.'}
    ]
  },

  'biologia::Evolução e Diversidade dos Seres Vivos::Domínios e Reinos': {
    intro: 'Os cinco reinos do colégio e os três domínios da ciência atual.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>A classificação mais ampla hoje usa três domínios: Bacteria, Archaea e Eukarya.</p>
      <p>Antes, o ensino tradicional usava cinco reinos: Monera, Protista, Fungi, Plantae e Animalia.</p>
      <p>As duas propostas convivem em provas, mas a de três domínios reflete melhor a evolução.</p>
      <p>Entender por que a mudança ocorreu é mais importante que decorar listas.</p></section>

      <section id="bacteria"><h2>Bacteria</h2>
      <p>Procariontes, sem núcleo e sem organelas membranosas.</p>
      <p>Parede celular com peptideoglicano, característica do grupo.</p>
      <p>Incluem bactérias do intestino, patógenos e fixadoras de nitrogênio.</p>
      <p>São o grupo mais abundante em número de indivíduos no planeta.</p></section>

      <section id="archaea"><h2>Archaea</h2>
      <p>Também procariontes, mas com diferenças bioquímicas importantes.</p>
      <p>Não têm peptideoglicano na parede.</p>
      <p>Muitas vivem em ambientes extremos: salinas, fontes termais, alta pressão.</p>
      <p>Geneticamente, são mais próximas dos eucariontes que das bactérias.</p></section>

      <section id="eukarya"><h2>Eukarya</h2>
      <p>Eucariontes, com núcleo e organelas membranosas.</p>
      <p>Incluem protistas, fungos, plantas e animais.</p>
      <p>Surgiram por endossimbiose, com incorporação de bactérias.</p>
      <p>É o domínio mais diverso morfologicamente.</p></section>

      <section id="protista"><h2>Protista</h2>
      <p>Reino tradicional que reunia eucariontes unicelulares e algas.</p>
      <p>É um grupo parafilético: não tem ancestral exclusivo comum.</p>
      <p>Por isso a ciência atual distribui esses organismos em vários grupos.</p>
      <p>Em prova, ainda aparece como categoria didática.</p></section>

      <section id="fungi"><h2>Fungi</h2>
      <p>Eucariontes heterótrofos, com parede de quitina.</p>
      <p>Absorvem nutrientes do meio, por meio de hifas.</p>
      <p>Reproduzem por esporos e podem ser unicelulares ou pluricelulares.</p>
      <p>São mais próximos dos animais que das plantas.</p></section>

      <section id=\"plantae\"><h2>Plantae</h2>
      <p>Eucariontes autótrofos fotossintetizantes.</p>
      <p>Parede de celulose e cloroplastos.</p>
      <p>Desenvolveram adaptações à vida terrestre, como cutícula e estômatos.</p>
      <p>Incluem briófitas, pteridófitas, gimnospermas e angiospermas.</p></section>

      <section id=\"animalia\"><h2>Animalia</h2>
      <p>Eucariontes heterótrofos, pluricelulares e sem parede celular.</p>
      <p>Maioria com tecidos e mobilidade em alguma fase da vida.</p>
      <p>Digestão interna, geralmente em cavidade ou tubo digestório.</p>
      <p>Dividem-se em invertebrados e vertebrados.</p></section>

      <section id=\"virus\"><h2>E os vírus?</h2>
      <p>Não estão em nenhum domínio, porque não são células.</p>
      <p>Não têm metabolismo próprio nem se reproduzem sozinhos.</p>
      <p>São classificados em grupos próprios, como Baltimore.</p>
      <p>Por isso dizer que vírus são um reino é incorreto.</p></section>

      <section id=\"prova\"><h2>Na prova</h2>
      <p>Relacionar domínio e características é cobrança constante.</p>
      <p>Reconhecer que Protista é parafilético aparece em questões mais avançadas.</p>
      <p>Distinguir Bacteria de Archaea é detalhe frequente.</p></section>

      <section id=\"equivocos\"><h2>Equívocos frequentes</h2>
      <p><strong>\"Monera é um domínio.\"</strong> É um reino tradicional, hoje obsoleto.</p>
      <p><strong>\"Fungos são plantas.\"</strong> São heterótrofos e têm quitina.</p>
      <p><strong>\"Archaea são bactérias.\"</strong> São procariontes, mas de linhagem distinta.</p></section>

      <section id=\"glossario\"><h2>Glossário e síntese</h2>
      <p><strong>Peptideoglicano:</strong> polímero da parede bacteriana.</p>
      <p><strong>Quitina:</strong> polímero da parede fúngica.</p>
      <p><strong>Parafilético:</strong> grupo que exclui descendentes.</p>
      <p><strong>Endossimbiose:</strong> origem de mitocôndrias e cloroplastos.</p>
      <p>Em uma frase: três domínios contam melhor a história que cinco reinos.</p>
      <p>Outra distinção que cai: só Bacteria e Archaea são procariontes; todos os demais são eucariontes.</p>
      <p>E apenas Plantae realiza fotossíntese com cloroplastos entre os reinos eucarióticos.</p></section>`,
    review: `<h2>Revisão · Domínios</h2><ul><li>Bacteria, Archaea, Eukarya.</li><li>Parede de peptideoglicano.</li><li>Fungi com quitina.</li><li>Protista parafilético.</li><li>Vírus fora dos domínios.</li></ul><p><strong>Teste rápido:</strong> Archaea não tem peptideoglicano.</p>`,
    questions: [
      {question:'Os três domínios são:',options:['Bacteria, Archaea e Eukarya','Monera, Protista e Fungi','Plantae, Animalia e Fungi','Bacteria, Fungi e Plantae','Protista, Archaea e Monera'],answer:0,explanation:'Proposta de Carl Woese.'},
      {question:'A parede celular das bactérias contém:',options:['peptideoglicano','quitina','celulose','lignina','amido'],answer:0,explanation:'Característica de Bacteria.'},
      {question:'Os fungos se assemelham mais a:',options:['animais','plantas','bactérias','arqueias','vírus'],answer:0,explanation:'Heterótrofos e sem cloroplasto.'},
      {question:'O reino Protista é considerado:',options:['parafilético','monofilético','um domínio','um reino de bactérias','sinônimo de Fungi'],answer:0,explanation:'Não tem ancestral exclusivo.'},
      {question:'Vírus não pertencem a nenhum domínio porque:',options:['não são formados por células','são procariontes','têm núcleo','fazem fotossíntese','possuem parede celular'],answer:0,explanation:'Não têm metabolismo próprio.'}
    ]
  },

  'biologia::Evolução e Diversidade dos Seres Vivos::Evolução e Classificação das Plantas': {
    intro: 'Da água para a terra: as quatro conquistas que permitiram às plantas dominar o continente.',
    article: `
      <section id=\"comecando\"><h2>Começando do zero</h2>
      <p>As plantas terrestres descendem de algas verdes, provavelmente de um grupo chamado carófitas.</p>
      <p>Sair da água exigiu resolver três problemas: perder água, sustentar o corpo e reproduzir fora do meio líquido.</p>
      <p>Cada grupo de plantas resolveu esses problemas de forma parcial.</p>
      <p>Por isso a ordem briófitas, pteridófitas, gimnospermas e angiospermas é uma escada de complexidade.</p></section>

      <section id=\"conquistas\"><h2>As conquistas</h2>
      <p>Cutícula cerosa: reduz a perda de água.</p>
      <p>Estômatos: controlam a troca gasosa.</p>
      <p>Vasos condutores: transportam água e seiva a distância.</p>
      <p>Sementes e flores: protegem o embrião e facilitam a reprodução em terra firme.</p></section>

      <section id=\"briófitas\"><h2>Briófitas</h2>
      <p>Musgos, hepáticas e antóceros.</p>
      <p>Não têm vasos condutores, por isso são pequenas e vivem em lugares úmidos.</p>
      <p>O gametófito é a fase dominante, e o esporófito depende dele.</p>
      <p>A fecundação depende de água: os gametas masculinos nadam até o feminino.</p></section>

      <section id=\"pteridófitas\"><h2>Pteridófitas</h2>
      <p>Samambaias, avencas e cavalinhas.</p>
      <p>Têm vasos condutores, o que permite maior porte.</p>
      <p>O esporófito é a fase dominante.</p>
      <p>Ainda dependem de água para a fecundação, o que limita a ocupação de ambientes secos.</p></section>

      <section id=\"gimnospermas\"><h2>Gimnospermas</h2>
      <p>Pinheiros, araucárias, ciprestes e sequoias.</p>
      <p>Produzem sementes nuas, sem fruto envolvendo.</p>
      <p>O pólen dispensa a água para o transporte dos gametas masculinos.</p>
      <p>Essa independência da água foi a grande virada para a vida terrestre.</p></section>

      <section id=\"angiospermas\"><h2>Angiospermas</h2>
      <p>Plantas com flores e frutos.</p>
      <p>São o grupo mais diverso, com mais de 250 mil espécies.</p>
      <p>A flor atrai polinizadores, e o fruto protege e dispersa a semente.</p>
      <p>Ocorrem em quase todos os ambientes terrestres.</p></section>

      <section id=\"alternância\"><h2>Alternância de gerações</h2>
      <p>Toda planta tem duas fases: gametófito (n) e esporófito (2n).</p>
      <p>Nas briófitas, o gametófito é dominante.</p>
      <p>Nas demais, o esporófito domina.</p>
      <p>Nas angiospermas, o gametófito é reduzido a poucas células.</p></section>

      <section id=\"polinização\"><h2>Polinização e dispersão</h2>
      <p>Pode ser feita por vento, insetos, aves e morcegos.</p>
      <p>Flores coloridas e com néctar indicam polinização animal.</p>
      <p>Frutos carnosos atraem animais que dispersam sementes.</p>
      <p>Sementes com alas ou pelos são dispersas pelo vento.</p></section>

      <section id=\"importância\"><h2>Importância</h2>
      <p>Base da cadeia alimentar e produtoras de oxigênio.</p>
      <p>Fonte de alimento, madeira, fibras e medicamentos.</p>
      <p>Regulam o clima e protegem o solo.</p>
      <p>A perda de vegetação afeta ciclos de água e carbono.</p></section>

      <section id=\"prova\"><h2>Na prova</h2>
      <p>Relacionar grupo e característica é a cobrança central.</p>
      <p>Identificar a fase dominante em cada grupo aparece muito.</p>
      <p>A independência da água nas gimnospermas é ponto clássico.</p></section>

      <section id=\"equivocos\"><h2>Equívocos frequentes</h2>
      <p><strong>\"Musgo é uma planta pequena com raiz.\"</strong> Não tem raiz verdadeira nem vasos.</p>
      <p><strong>\"Gimnosperma não tem semente.\"</strong> Tem, mas sem fruto.</p>
      <p><strong>\"Angiosperma é sinônimo de árvore.\"</strong> Há ervas e arbustos também.</p></section>

      <section id=\"glossario\"><h2>Glossário e síntese</h2>
      <p><strong>Gametófito:</strong> fase haploide produtora de gametas.</p>
      <p><strong>Esporófito:</strong> fase diploide produtora de esporos.</p>
      <p><strong>Pólen:</strong> estrutura que transporta o gameta masculino.</p>
      <p><strong>Xilema e floema:</strong> vasos de água e de seiva orgânica.</p>
      <p>Em uma frase: a semente libertou a planta da poça dágua.</p>
      <p>Vale lembrar que algas não são plantas terrestres, embora façam fotossíntese.</p>
      <p>Elas não têm cutícula nem embrião retido no corpo da mãe, critérios das plantas terrestres.</p></section>`,
    review: `<h2>Revisão · Plantas</h2><ul><li>Briófitas sem vasos.</li><li>Pteridófitas com vasos.</li><li>Gimnospermas com semente nua.</li><li>Angiospermas com flor e fruto.</li><li>Alternância de gerações.</li></ul><p><strong>Teste rápido:</strong> pólen dispensa água na fecundação.</p>`,
    questions: [
      {question:'As briófitas se caracterizam por:',options:['não terem vasos condutores','terem flores','produzirem sementes','terem frutos','serem aquáticas'],answer:0,explanation:'Por isso são pequenas.'},
      {question:'A grande novidade evolutiva das gimnospermas foi:',options:['a semente e o pólen','a flor','o fruto','a cutícula','o estômato'],answer:0,explanation:'Independência da água para reprodução.'},
      {question:'Nas angiospermas, o gametófito é:',options:['reduzido a poucas células','a fase dominante','ausente','igual ao das briófitas','formado por raiz e caule'],answer:0,explanation:'O esporófito domina.'},
      {question:'O fruto tem função de:',options:['proteger e dispersar sementes','realizar fotossíntese','absorver água','produzir pólen','fixar nitrogênio'],answer:0,explanation:'Auxilia a dispersão.'},
      {question:'A cutícula e os estômatos são adaptações para:',options:['vida terrestre','vida aquática','reprodução assexuada','absorção de minerais','sustentação'],answer:0,explanation:'Controle da perda de água.'}
    ]
  }
};
