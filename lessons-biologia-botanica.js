// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaBotanica = {
  'biologia::Evolução e Diversidade dos Seres Vivos::Evolução e Classificação das Plantas': {
    intro: 'A conquista do ambiente terrestre exigiu uma sequência de inovações: cutícula, estômatos, vasos, semente e flor. Cada grupo de plantas guarda uma etapa dessa história.',
    article: `
      <section id="origem"><h2>Da água para a terra</h2>
      <p>Plantas terrestres descendem de algas verdes, e a evidência vem de pigmentos, reserva de amido, parede de celulose e semelhanças na divisão celular. O grupo irmão atual mais próximo é o das carófitas.</p>
      <p>A vida fora da água impõe problemas: dessecação, sustentação e transporte de gametas. Cada linhagem resolveu parte disso com estruturas novas, e a comparação entre os grupos revela essa sequência.</p>
      <figure class="visual-block"><figcaption>Inovações em ordem</figcaption><p>Cutícula: barreira contra perda de água</p><p>Estômatos: trocas gasosas controladas</p><p>Vasos: condução em plantas altas</p><p>Semente: proteção do embrião</p><p>Flor e fruto: dispersão eficiente</p></figure></section>
      <section id="briofitas"><h2>Briófitas e pteridófitas</h2>
      <p>Briófitas, como musgos, não têm vasos condutores. O transporte é lento e por difusão, o que limita o tamanho. Vivem em locais úmidos e sombreados, e a água é indispensável para o gameta masculino nadar até o feminino.</p>
      <p>A fase dominante é o gametófito, haploide e verde. O esporófito cresce sobre ele, dependente de nutrientes, e produz esporos por meiose.</p>
      <p>Pteridófitas, como samambaias, têm xilema e floema, o que permite maior porte e transporte eficiente. A fase dominante passa a ser o esporófito, diploide, com folhas que formam soros cheios de esporos.</p>
      <div class="lesson-note"><strong>Alternância de gerações</strong><p>Toda planta tem ciclo haplodiplonte: o gametófito produz gametas por mitose e o esporófito produz esporos por meiose. A tendência evolutiva é reduzir o gametófito e ampliar o esporófito.</p></div></section>
      <section id="sementes"><h2>Gimnospermas e angiospermas</h2>
      <p>A semente reúne embrião, reserva e tegumento, o que permite atravessar períodos secos e dispersar sem depender de água. Gimnospermas produzem sementes nuas, em estróbilos, e têm vasos com traqueídes, madeira mais homogênea.</p>
      <p>As angiospermas acrescentam flor e fruto. A flor atrai polinizadores e permite encontro de gametas sem água livre; o fruto protege a semente e favorece a dispersão por animais, vento ou água.</p>
      <p>Angiospermas têm vasos com elementos de vaso, mais eficientes, e apresentam dupla fecundação, formando embrião e endosperma. São o grupo mais diverso, com cerca de 90 por cento das espécies de plantas atuais.</p></section>
      <section id="resolucao"><h2>Reconhecendo pelo conjunto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma planta tem vasos, sementes em estróbilos e não forma frutos. A que grupo pertence?</h3><ol><li>Possui vasos, o que exclui briófitas.</li><li>Forma sementes, o que exclui pteridófitas, que se reproduzem por esporos.</li><li>Sementes nuas, sem ovário fechado nem fruto, indicam gimnosperma.</li><li>A ausência de flor e fruto confirma gimnosperma, como pinheiros e araucárias.</li></ol><p>Conclusão: é uma gimnosperma. Se houvesse flor e fruto envolvendo a semente, seria angiosperma.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Briófitas sem vasos, gametófito dominante. Pteridófitas com vasos e esporos. Semente define gimnospermas e angiospermas; flor e fruto definem angiospermas.</p></section>`,
    review: `<h2>Revisão · evolução das plantas</h2><ul><li>Plantas vêm de algas verdes carófitas.</li><li>Briófitas não têm vasos e dependem de água.</li><li>Pteridófitas têm vasos e esporófito dominante.</li><li>Semente permite independência da água para reprodução.</li><li>Angiospermas têm flor, fruto e dupla fecundação.</li></ul><p><strong>Teste rápido:</strong> semente nua em estróbilo indica gimnosperma.</p>`,
    questions: [
      {question:'A ausência de vasos condutores em briófitas explica:',options:['a fotossíntese','o pequeno porte','a presença de sementes','a produção de flores','o tamanho das folhas'],answer:1,explanation:'Sem transporte eficiente, a água e os nutrientes não chegam alto.'},
      {question:'A fase dominante nas pteridófitas é:',options:['gametófito haploide','esporófito diploide','protonema','estróbilo','semente'],answer:1,explanation:'A samambaia que vemos é o esporófito.'},
      {question:'A semente representa vantagem porque:',options:['aumenta a fotossíntese','protege o embrião e permite dispersão','elimina a meiose','dispensa a polinização','substitui a raiz'],answer:1,explanation:'O tegumento e a reserva garantem sobrevivência em condições adversas.'},
      {question:'A dupla fecundação é exclusiva de:',options:['briófitas','pteridófitas','gimnospermas','angiospermas','algas verdes'],answer:3,explanation:'Forma embrião e endosperma triploide.'},
      {question:'A flor resolve o problema da reprodução terrestre porque:',options:['produz oxigênio','favorece a polinização sem água livre','impede a meiose','substitui o fruto','reduz a transpiração'],answer:1,explanation:'O polinizador transporta o gameta masculino pelo ar.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Histologia Vegetal': {
    intro: 'Tecidos vegetais se organizam em meristemas, tecidos de revestimento, de preenchimento e de condução. Cada um resolve uma necessidade da vida fixa e exposta ao sol.',
    article: `
      <section id="meristemas"><h2>Meristemas</h2>
      <p>Meristemas são tecidos embrionários, com células pequenas, parede fina e grande núcleo, capazes de divisão contínua. O meristema apical fica na ponta de raiz e caule e garante crescimento em comprimento.</p>
      <p>O meristema lateral, chamado câmbio, produz crescimento em espessura. O câmbio vascular gera xilema para dentro e floema para fora; o felogênio forma súber para fora.</p>
      <p>Plantas sem câmbio, como as monocotiledôneas, crescem em espessura apenas por engrossamento limitado das células, por isso não formam troncos largos como as árvores dicotiledôneas.</p>
      <figure class="visual-block"><figcaption>Quatro grupos de tecidos</figcaption><p>Meristemático: divisão</p><p>Revestimento: epiderme e súber</p><p>Preenchimento: parênquima</p><p>Condução: xilema e floema</p><p>Sustentação: colênquima e esclerênquima</p></figure></section>
      <section id="revestimento"><h2>Revestimento e sustentação</h2>
      <p>A epiderme cobre órgãos jovens, com cutícula cerosa que reduz a perda de água. Nela ficam os estômatos, formados por duas células-guarda que abrem e fecham o poro conforme a necessidade.</p>
      <p>O súber substitui a epiderme em caules velhos, com células mortas e paredes impregnadas de suberina, formando a cortiça. É impermeável e protege contra perda de água e patógenos.</p>
      <p>Colênquima tem paredes espessadas irregularmente e células vivas, oferecendo flexibilidade a órgãos em crescimento. Esclerênquima tem paredes muito espessas com lignina e células mortas, o que confere rigidez e resistência à tração.</p>
      <div class="lesson-note"><strong>Caule de monocotiledônea</strong><p>A palmeira não engrossa como o eucalipto porque não tem câmbio. Seu caule resiste mais por feixes de fibras dispersos do que por anéis de crescimento.</p></div></section>
      <section id="conducao"><h2>Condução</h2>
      <p>Xilema transporta água e sais da raiz para a parte aérea. É formado por vasos mortos, com paredes lignificadas, e o movimento é ascendente, sustentado pela transpiração nas folhas.</p>
      <p>Floema transporta a seiva orgânica, rica em sacarose, das folhas para raízes, frutos e pontos de crescimento. Seus elementos são vivos na maturação, auxiliados por células-companheiras que fornecem energia.</p>
      <p>O parênquima é o tecido mais abundante: clorofiliano na folha, de reserva na raiz e na semente, aquífero em cactos. Suas células mantêm a capacidade de retomar a divisão em processos de cicatrização.</p></section>
      <section id="resolucao"><h2>Relacionando tecido e função</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma planta de ambiente seco tem folhas com cutícula espessa e estômatos afundados. Qual a vantagem?</h3><ol><li>A cutícula reduz a evaporação direta pela superfície da folha.</li><li>Estômatos em criptas, protegidos do vento, perdem menos vapor.</li><li>As duas adaptações diminuem a perda de água sem impedir a fotossíntese.</li><li>A troca gasosa continua possível quando o estômato abre, geralmente à noite ou em períodos curtos.</li></ol><p>Conclusão: são adaptações do tecido de revestimento ao estresse hídrico, típicas de plantas xerófitas, como as do cerrado.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Meristema cresce; epiderme protege; súber impermeabiliza. Xilema sobe água com vasos mortos; floema desce açúcar com células vivas. Colênquima flexiona, esclerênquima sustenta.</p></section>`,
    review: `<h2>Revisão · histologia vegetal</h2><ul><li>Meristemas apicais crescem em comprimento; laterais, em espessura.</li><li>Monocotiledôneas não têm câmbio.</li><li>Estômatos regulam trocas gasosas na epiderme.</li><li>Xilema conduz água; floema, seiva orgânica.</li><li>Colênquima é flexível; esclerênquima é rígido.</li></ul><p><strong>Teste rápido:</strong> o xilema é formado por células mortas e lignificadas.</p>`,
    questions: [
      {question:'O crescimento em espessura depende do:',options:['meristema apical','câmbio','parênquima','súber','estômato'],answer:1,explanation:'O câmbio é o meristema lateral.'},
      {question:'A cutícula cerosa tem função de:',options:['absorver água','reduzir a perda de água','conduzir seiva','sustentar a folha','produzir gametas'],answer:1,explanation:'É uma barreira contra a evaporação excessiva.'},
      {question:'Os estômatos são formados por:',options:['células mortas','duas células-guarda','traqueídes','fibras de esclerênquima','células-companheiras'],answer:1,explanation:'As células-guarda abrem e fecham o ostíolo.'},
      {question:'O floema transporta:',options:['água e sais','seiva orgânica com sacarose','só oxigênio','lípidos apenas','espículas de sílica'],answer:1,explanation:'Leva os produtos da fotossíntese aos órgãos consumidores.'},
      {question:'O tecido que dá flexibilidade a caules jovens é o:',options:['esclerênquima','colênquima','súber','floema','meristema apical'],answer:1,explanation:'Paredes espessadas irregularmente permitem dobrar sem quebrar.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Morfologia Vegetal': {
    intro: 'Raiz, caule, folha, flor, fruto e semente são órgãos construídos a partir dos mesmos tecidos, moldados pela função que exercem no ambiente.',
    article: `
      <section id="raiz"><h2>Raiz</h2>
      <p>A raiz fixa a planta e absorve água e sais. Na ponta há a coifa, que protege o meristema apical, seguida pela zona de alongamento e pela zona pilífera, onde os pelos aumentam a superfície de absorção.</p>
      <p>Raízes podem se modificar: a pivotante penetra fundo e busca água em profundidade; a fasciculada se espalha na superfície; a tuberosa armazena, como na mandioca e na cenoura.</p>
      <p>Em ambientes pobres em nitrogênio, raízes de leguminosas formam nódulos com bactérias fixadoras. Em manguezais, as raízes aéreas captam oxigênio em solo saturado de água.</p>
      <figure class="visual-block"><figcaption>Órgãos e funções</figcaption><p>Raiz: fixação e absorção</p><p>Caule: sustentação e condução</p><p>Folha: fotossíntese e transpiração</p><p>Flor: reprodução</p><p>Fruto: proteção e dispersão</p></figure></section>
      <section id="caule"><h2>Caule e folha</h2>
      <p>O caule sustenta folhas, flores e frutos e conduz as seivas. Pode ser aéreo, como o tronco, subterrâneo, como o rizoma e o bulbo, ou trepador, com gavinhas. Espinhos e cladódios são caules modificados.</p>
      <p>A folha é o órgão da fotossíntese. O limbo tem nervuras que distribuem os vasos; o pecíolo conecta ao caule. A epiderme inferior concentra estômatos, e o mesófilo é rico em parênquima clorofiliano.</p>
      <p>Folhas podem virar espinhos, como no cacto, reduzindo a superfície exposta ao sol. Podem virar gavinhas, como na ervilha, ou armazenar água, como nas suculentas.</p>
      <div class="lesson-note"><strong>Espinho não é acúleo</strong><p>Espinho é caule ou folha modificada, com vasos e posição axilar. Acúleo, como o da roseira, é projeção da epiderme, sem vasos. Confundir os dois é erro comum em provas.</p></div></section>
      <section id="florfruto"><h2>Flor, fruto e semente</h2>
      <p>A flor completa tem cálice, corola, androceu e gineceu. O pedúnculo, o receptáculo e as sépalas e pétalas protegem e atraem; os estames produzem pólen e o pistilo guarda os óvulos.</p>
      <p>Após a fecundação, o ovário vira fruto e os óvulos viram sementes. Frutos carnosos, como a manga, atraem animais; frutos secos deiscentes liberam sementes ao vento; o coco dispersa pela água.</p>
      <p>A semente tem tegumento, embrião e reserva. A reserva pode estar no endosperma, como no milho, ou nos cotilédones, como no feijão. A germinação depende de água, oxigênio e temperatura adequada.</p></section>
      <section id="resolucao"><h2>Identificando modificações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um estudante observa uma planta do cerrado com estruturas pontiagudas na axila da folha. Como saber se é espinho?</h3><ol><li>Procure vasos condutores dentro da estrutura, visíveis na base.</li><li>Verifique a posição: espinho surge na axila, onde nasceria um ramo.</li><li>Acúleo, como o da roseira, sai da epiderme e se destaca com facilidade.</li><li>A presença de vasos e origem axilar confirma espinho caulinar.</li></ol><p>Conclusão: a estrutura é espinho, modificação de caule. A análise anatômica e posicional resolve a dúvida.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Raiz absorve, caule conduz, folha fotossintetiza. Ovário vira fruto, óvulo vira semente. Espinho tem vasos; acúleo é epidérmico.</p></section>`,
    review: `<h2>Revisão · morfologia vegetal</h2><ul><li>Coifa protege o meristema da raiz.</li><li>Pelos absorventes ampliam a superfície.</li><li>Folha concentra estômatos na face inferior.</li><li>Ovário origina fruto; óvulo origina semente.</li><li>Espinho é modificação de caule ou folha; acúleo é epidérmico.</li></ul><p><strong>Teste rápido:</strong> a cenoura é raiz tuberosa, e a batata-inglesa é caule subterrâneo.</p>`,
    questions: [
      {question:'A coifa tem a função de:',options:['absorver água','proteger o meristema apical','realizar fotossíntese','armazenar amido','atrair polinizadores'],answer:1,explanation:'Ela protege a ponta da raiz durante o crescimento no solo.'},
      {question:'A batata-inglesa é um exemplo de:',options:['raiz tuberosa','caule subterrâneo','fruto seco','folha modificada','semente'],answer:1,explanation:'Apresenta gemas, o que caracteriza caule.'},
      {question:'Após a fecundação, o ovário se transforma em:',options:['semente','fruto','pétala','pólen','raiz'],answer:1,explanation:'O ovário desenvolve o fruto, que envolve as sementes.'},
      {question:'Espinho e acúleo diferem porque o espinho:',options:['não tem vasos','tem vasos e origem profunda','é sempre colorido','surge nas pétalas','é exclusivo de cactos'],answer:1,explanation:'Sendo órgão modificado, possui tecido vascular.'},
      {question:'Folhas de cacto reduzem-se a espinhos para:',options:['aumentar a fotossíntese','diminuir a perda de água','atrair insetos','armazenar sementes','absorver sais'],answer:1,explanation:'Menor superfície significa menor transpiração.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Fisiologia Vegetal': {
    intro: 'Plantas produzem o próprio alimento, mas precisam de água, luz, gases e sais. Transporte, hormônios e ritmos diários coordenam esse funcionamento.',
    article: `
      <section id="fotossintese"><h2>Fotossíntese e vias</h2>
      <p>Na fase clara, a clorofila absorve luz, a água é decomposta e libera oxigênio, gerando ATP e NADPH. Na fase escura, o ciclo de Calvin fixa o gás carbônico em açúcar usando essa energia.</p>
      <p>Plantas C3 fixam o carbono diretamente e predominam em climas amenos. Plantas C4 separam a fixação inicial em células do mesófilo e a completam na bainha vascular, o que reduz a perda por fotorrespiração em calor intenso, como cana e milho.</p>
      <p>Plantas CAM, como cactos e abacaxi, abrem os estômatos à noite e fixam o carbono em ácidos orgânicos, liberando-o de dia com os poros fechados. Ganham economia de água e perdem velocidade de crescimento.</p>
      <figure class="visual-block"><figcaption>Adaptações por ambiente</figcaption><p>C3: clima ameno</p><p>C4: calor e luz intensa</p><p>CAM: seca, estômatos noturnos</p><p>Halófitas: excretam sal</p></figure></section>
      <section id="transporte"><h2>Água e sais</h2>
      <p>A água entra pela raiz por osmose, atraída pela concentração de solutos. Os sais são absorvidos por transporte ativo, com gasto de energia, e a endoderme controla o que passa para o xilema.</p>
      <p>A subida da água até a copa é explicada pela teoria da tensão-coesão-adesão: a transpiração cria tensão nas folhas, a coesão entre moléculas mantém a coluna contínua e a adesão às paredes do vaso impede o rompimento.</p>
      <p>Nutrientes minerais têm funções específicas: nitrogênio para proteínas e clorofila, fósforo para ATP, potássio para abertura estomática, magnésio no centro da clorofila. A falta gera sintomas visíveis, como amarelecimento.</p>
      <div class="lesson-note"><strong>Gutiação</strong><p>Quando a umidade é alta e a transpiração baixa, a pressão positiva da raiz empurra água e forma gotas nas bordas das folhas, fenômeno chamado gutação.</p></div></section>
      <section id="hormonios"><h2>Hormônios e movimentos</h2>
      <p>Auxina promove alongamento e responde ao geotropismo e ao fototropismo, acumulando-se no lado sombreado e curvando o caule em direção à luz. Giberelina estimula germinação e crescimento do caule.</p>
      <p>Citocinina favorece divisão celular e retarda o envelhecimento; etileno acelera amadurecimento de frutos e queda de folhas; ácido abscísico fecha estômatos e induz dormência em condições adversas.</p>
      <p>Tropismos são movimentos permanentes orientados por estímulo, como luz, gravidade e água. Nastismos são respostas rápidas sem direção fixa, como o fechamento da dormideira ao toque e a abertura de flores.</p></section>
      <section id="resolucao"><h2>Explicando uma adaptação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que o abacaxi, cultivado em região quente e seca, abre os estômatos à noite?</h3><ol><li>À noite, a temperatura e a evaporação são menores.</li><li>O gás carbônico captado é armazenado como ácido orgânico.</li><li>De dia, com os poros fechados, o carbono é liberado para o ciclo de Calvin.</li><li>O resultado é alta eficiência no uso da água, típica da via CAM.</li></ol><p>Conclusão: a via CAM desloca a captura de carbono para a noite, o que explica a sobrevivência em ambiente seco com crescimento lento.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>C3, C4 e CAM diferem no uso da água. Transpiração puxa a coluna de água pela coesão. Auxina curva o caule; etileno amadurece; ABA fecha estômatos.</p></section>`,
    review: `<h2>Revisão · fisiologia vegetal</h2><ul><li>Fase clara gera ATP e NADPH e libera oxigênio.</li><li>C4 reduz fotorrespiração; CAM economiza água.</li><li>Teoria da tensão-coesão explica a subida da seiva bruta.</li><li>Auxina atua no fototropismo; giberelina na germinação.</li><li>Etileno amadurece frutos; ABA induz dormência.</li></ul><p><strong>Teste rápido:</strong> plantas CAM abrem estômatos à noite para poupar água.</p>`,
    questions: [
      {question:'Na fase clara da fotossíntese ocorre:',options:['fixação do carbono','fotólise da água com liberação de oxigênio','formação de amido','absorção de sais','transpiração'],answer:1,explanation:'A luz quebra a água e gera ATP e NADPH.'},
      {question:'Plantas C4 levam vantagem em ambientes quentes porque:',options:['não fazem fotossíntese','reduzem a fotorrespiração','fecham a noite toda','não transpiram','dispensam nitrogênio'],answer:1,explanation:'A concentração de carbono na bainha vascular evita perdas.'},
      {question:'A subida da água no xilema depende principalmente de:',options:['bomba cardíaca','transpiração com coesão e adesão','pressão do floema','movimento de auxina','difusão de açúcares'],answer:1,explanation:'A coluna de água é tracionada e mantida unida.'},
      {question:'O hormônio que fecha estômatos em situação de seca é:',options:['auxina','giberelina','etileno','ácido abscísico','citocinina'],answer:3,explanation:'O ABA sinaliza estresse hídrico e induz dormência.'},
      {question:'O amadurecimento de frutos é estimulado por:',options:['etileno','auxina','citocinina','giberelina','ABA'],answer:0,explanation:'O etileno é um gás que coordena o amadurecimento.'}
    ]
  },
  'biologia::Evolução e Diversidade dos Seres Vivos::Reprodução Vegetal': {
    intro: 'Do encontro de gametas à dispersão da semente, a reprodução vegetal alterna gerações e usa o vento, a água e os animais como parceiros.',
    article: `
      <section id="ciclo"><h2>Alternância de gerações</h2>
      <p>O ciclo haplodiplonte alterna um gametófito haploide, que produz gametas por mitose, e um esporófito diploide, que produz esporos por meiose. Nas briófitas o gametófito é a fase visível; das pteridófitas em diante, o esporófito domina.</p>
      <p>Nas angiospermas, o gametófito é reduzidíssimo: o masculino é o grão de pólen, com dois núcleos espermáticos; o feminino é o saco embrionário, com oito núcleos, dentro do óvulo.</p>
      <figure class="visual-block"><figcaption>Etapas da reprodução</figcaption><p>Polinização: transporte do pólen</p><p>Germinação: tubo polínico</p><p>Fecundação: dupla nos angiospermas</p><p>Formação de fruto e semente</p><p>Dispersão e germinação</p></figure></section>
      <section id="polinizacao"><h2>Polinização e fecundação</h2>
      <p>Polinização é a chegada do pólen ao estigma. Pode ser autopolinização, dentro da mesma flor, ou cruzada, entre indivíduos diferentes, o que aumenta a variabilidade genética.</p>
      <p>Agentes polinizadores incluem vento, água, insetos, aves e morcegos. Flores anemófilas têm pétalas reduzidas e muito pólen; flores zoófilas têm cor, odor e néctar como atrativos.</p>
      <p>Ao germinar, o grão de pólen forma o tubo polínico, que cresce pelo estilete até o óvulo. Nas angiospermas ocorre dupla fecundação: um núcleo espermático funde-se à oosfera e forma o zigoto; o outro funde-se aos núcleos polares e forma o endosperma triploide, tecido de reserva.</p>
      <div class="lesson-note"><strong>Autofecundação não é regra</strong><p>Muitas plantas têm mecanismos de autoincompatibilidade, em que o pólen da própria flor não germina. Isso mantém a diversidade, o que é vantagem diante de mudanças ambientais e pragas.</p></div></section>
      <section id="dispersao"><h2>Dispersão e propagação</h2>
      <p>Sementes podem ser dispersas pelo vento, com alas e pelos, pela água, com estruturas flutuantes, por animais que as ingerem, ou por aderência em pelos e penas. A dispersão reduz a competição entre parentes.</p>
      <p>A germinação exige água para reidratar os tecidos, oxigênio para a respiração e temperatura adequada. Algumas sementes precisam de luz ou de escarificação, como passar pelo trato digestivo ou pelo fogo.</p>
      <p>A propagação vegetativa produz clones a partir de caule, raiz ou folha: estaquia, alporquia, mergulhia e enxertia. É rápida e mantém as características da planta-matriz, sendo comum na agricultura.</p></section>
      <section id="resolucao"><h2>Analisando um cultivo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um produtor quer manter exatamente a mesma variedade de uma fruta e obter resultado rápido. Qual caminho escolher?</h3><ol><li>A reprodução sexuada gera variabilidade, o que pode alterar características.</li><li>A propagação vegetativa, como enxertia ou estaquia, produz clones.</li><li>O clone mantém o genótipo da matriz e frutifica mais cedo.</li><li>O custo é a baixa variabilidade, que fragiliza o cultivo diante de doenças.</li></ol><p>Conclusão: a escolha é a propagação vegetativa. Para criar novas variedades, o melhor caminho é a polinização controlada, que explora a recombinação.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ciclo alterna gametófito e esporófito. Dupla fecundação gera embrião e endosperma. Polinização por vento, água e animais. Propagação vegetativa clona.</p></section>`,
    review: `<h2>Revisão · reprodução vegetal</h2><ul><li>Ciclo haplodiplonte alterna duas gerações.</li><li>Gametófito das angiospermas é o pólen e o saco embrionário.</li><li>Dupla fecundação forma zigoto e endosperma triploide.</li><li>Dispersão reduz competição entre parentes.</li><li>Propagação vegetativa gera clones.</li></ul><p><strong>Teste rápido:</strong> a dupla fecundação é marca das angiospermas.</p>`,
    questions: [
      {question:'No ciclo das angiospermas, o grão de pólen é:',options:['o gametófito masculino','o esporófito','o zigoto','o endosperma','o fruto'],answer:0,explanation:'É a fase gametofítica masculina, reduzida a poucas células.'},
      {question:'A dupla fecundação resulta em:',options:['dois embriões','zigoto e endosperma triploide','duas sementes','fruto sem semente','pólen e óvulo'],answer:1,explanation:'Um núcleo forma o embrião; o outro, o tecido de reserva.'},
      {question:'Flores polinizadas pelo vento costumam ter:',options:['pétalas grandes e coloridas','pétalas reduzidas e muito pólen','néctar abundante','odor forte','formato tubular'],answer:1,explanation:'Sem atrativo animal, investem em grande quantidade de pólen.'},
      {question:'A dispersão de sementes é vantajosa porque:',options:['aumenta a competição','reduz a competição entre parentes','impede a germinação','elimina a meiose','dispensa a luz'],answer:1,explanation:'Cada semente ocupa um espaço diferente, com mais recursos.'},
      {question:'A enxertia é um exemplo de:',options:['reprodução sexuada','propagação vegetativa','policultivo','autofecundação','polinização cruzada'],answer:1,explanation:'Produz clones a partir de tecido somático.'}
    ]
  }
};
