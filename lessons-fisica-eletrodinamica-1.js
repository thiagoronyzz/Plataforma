// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaEletrodinamica1 = {
  'fisica::Eletricidade e Magnetismo::Corrente Elétrica': {
    intro: 'Corrente elétrica é o movimento ordenado de cargas. Aprenda a calcular sua intensidade e a diferenciar o sentido convencional do movimento real dos elétrons.',
    article: `
      <section id="definicao"><h2>Corrente elétrica</h2>
      <p>Corrente elétrica é o fluxo ordenado de cargas elétricas através de um condutor. Sua intensidade é a quantidade de carga que atravessa uma seção transversal por unidade de tempo: I = Q/t. No SI, a unidade é o ampère (A), equivalente a coulomb por segundo (C/s).</p>
      <p>Se 2 C atravessam uma seção em 4 s, a corrente é 0,5 A. Se uma corrente de 5 A percorre um fio por 10 s, a carga total é 50 C. A corrente pode ser contínua, com sentido constante, ou alternada, com sentido que se inverte periodicamente.</p>
      <figure class="visual-block"><figcaption>Corrente elétrica</figcaption><p>I = Q/t</p><p>1 A = 1 C/s</p><p>Corrente contínua: sentido constante.</p><p>Corrente alternada: sentido varia periodicamente.</p></figure></section>
      <section id="sentido"><h2>Sentido convencional e real</h2>
      <p>Por convenção, o sentido da corrente é o do movimento de cargas positivas, do polo positivo para o negativo no circuito externo. Nos condutores metálicos, quem se move são os elétrons, no sentido oposto ao convencional. Essa escolha histórica não altera os cálculos: usamos o sentido convencional como referência.</p>
      <p>Em soluções iônicas, tanto cargas positivas quanto negativas podem se mover, contribuindo para a corrente. O que importa é o fluxo líquido de carga através da seção.</p></section>
      <section id="condicoes"><h2>Condições para a corrente</h2>
      <p>Para haver corrente em um condutor, é necessário haver portadores de carga livres e uma diferença de potencial que os impulsione. Sem ddp, não há movimento ordenado sustentado. A resistência do material limita a corrente para uma dada tensão.</p>
      <div class="lesson-note"><strong>Corrente não é “consumida”</strong><p>Em um circuito simples em série, a corrente que entra em um componente é a mesma que sai. O que se transforma é a energia elétrica em outras formas, não a carga. A carga se conserva ao longo do circuito.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma carga de 2 C atravessa a seção de um fio em 4 s. Qual é a corrente?</h3><ol><li>I = Q/t.</li><li>I = 2 ÷ 4.</li><li>I = 0,5 A.</li></ol><p>A corrente é 0,5 A, ou 0,5 C/s. Se a carga fosse 2 C em 1 s, a corrente seria 2 A.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma corrente de 5 A percorre um condutor por 10 s. Qual é a carga que atravessa a seção?</h3><ol><li>I = Q/t → Q = I·t.</li><li>Q = 5 × 10.</li><li>Q = 50 C.</li></ol><p>A carga total é 50 C. A quantidade de elétrons correspondente seria enorme, pois cada elétron tem carga de apenas 1,6 × 10<sup>−19</sup> C.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>I = Q/t, em ampères. O sentido convencional é o do fluxo de cargas positivas; nos metais, os elétrons se movem no sentido oposto. A corrente exige portadores livres e uma diferença de potencial.</p></section>`,
    review: `<h2>Revisão · corrente elétrica</h2><ul><li>I = Q/t; 1 A = 1 C/s.</li><li>Sentido convencional: do positivo para o negativo no circuito externo.</li><li>Nos metais, os elétrons se movem no sentido oposto ao convencional.</li><li>Corrente contínua tem sentido constante; alternada, sentido variável.</li><li>A carga se conserva ao longo do circuito.</li></ul><p><strong>Teste rápido:</strong> 2 C em 4 s → I = 0,5 A.</p>`,
    questions: [
      {question:'Uma carga de 2 C atravessa uma seção em 4 s. A corrente é:',options:['0,5 A','2 A','4 A','8 A','0,2 A'],answer:0,explanation:'I = Q/t = 2 ÷ 4 = 0,5 A. A corrente mede a carga que passa por segundo.'},
      {question:'Uma corrente de 5 A percorre um fio por 10 s. A carga total é:',options:['0,5 C','2 C','15 C','50 C','500 C'],answer:3,explanation:'Q = I·t = 5 × 10 = 50 C. A corrente é a taxa de passagem de carga.'},
      {question:'O sentido convencional da corrente elétrica é:',options:['O mesmo dos elétrons.','Do polo negativo para o positivo no circuito externo.','Do polo positivo para o negativo no circuito externo.','Sempre alternado.','O sentido do campo gravitacional.'],answer:2,explanation:'Por convenção, a corrente vai do positivo para o negativo no circuito externo. Nos metais, os elétrons se movem no sentido contrário.'},
      {question:'A unidade de corrente elétrica no SI é:',options:['coulomb','volt','ampère','ohm','watt'],answer:2,explanation:'O ampère (A) é a unidade de corrente, equivalente a C/s. Coulomb mede carga e volt mede potencial.'},
      {question:'Para que haja corrente elétrica em um condutor, é necessário:',options:['Apenas que ele esteja em repouso.','Portadores de carga livres e uma diferença de potencial.','Que ele seja um isolante.','Que não haja resistência.','Apenas que ele tenha massa.'],answer:1,explanation:'A corrente exige cargas livres e uma ddp que as impulsione. Sem ddp, não há movimento ordenado sustentado.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Efeitos da Corrente Elétrica': {
    intro: 'A corrente elétrica produz efeitos térmicos, magnéticos, químicos, luminosos e fisiológicos. Reconhecer esses efeitos ajuda a entender aplicações e riscos.',
    article: `
      <section id="termico"><h2>Efeito térmico</h2>
      <p>Ao passar por um resistor, a corrente elétrica dissipa energia em forma de calor. Esse é o efeito Joule, usado em chuveiros, ferros de passar, aquecedores e lâmpadas incandescentes. A potência dissipada depende da resistência e da corrente: P = R·I².</p>
      <p>O efeito térmico também é indesejado em transmissões e em componentes eletrônicos, pois representa perda de energia. Fusíveis e disjuntores aproveitam o aquecimento para interromper a corrente em caso de sobrecarga.</p></section>
      <section id="magnetico"><h2>Efeito magnético</h2>
      <p>Toda corrente elétrica cria um campo magnético ao seu redor. Esse efeito é a base dos eletroímãs, motores elétricos, transformadores e alto-falantes. Inverter o sentido da corrente inverte o sentido do campo magnético produzido.</p>
      <p>O efeito magnético é explorado em relés, campainhas e dispositivos de armazenamento. Ele também explica a deflexão de uma bússola próxima a um fio percorrido por corrente.</p></section>
      <section id="quimico"><h2>Efeitos químico, luminoso e fisiológico</h2>
      <p>O efeito químico ocorre em soluções e metais, como na eletrólise e no funcionamento de pilhas e baterias. O efeito luminoso aparece em lâmpadas LED e em descargas em gases. O efeito fisiológico é a resposta do corpo à corrente, podendo causar contrações musculares, queimaduras e parada cardíaca em intensidades perigosas.</p>
      <div class="lesson-note"><strong>Choque elétrico não depende só da tensão</strong><p>A gravidade do choque depende da corrente que percorre o corpo, do caminho, do tempo de exposição e das condições da pele. Tensões baixas podem ser perigosas em situações de baixa resistência.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um chuveiro elétrico aquece a água por qual efeito da corrente?</h3><ol><li>A corrente passa por uma resistência.</li><li>A resistência dissipa energia elétrica em calor.</li><li>Esse é o efeito Joule, ou efeito térmico.</li></ol><p>O chuveiro converte energia elétrica em energia térmica. Quanto maior a potência, maior o aquecimento da água por unidade de tempo, para uma mesma vazão.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um eletroímã funciona por qual efeito da corrente?</h3><ol><li>A corrente percorre uma bobina.</li><li>Ela cria um campo magnético ao redor.</li><li>Esse é o efeito magnético.</li></ol><p>O núcleo de ferro intensifica o campo e permite atrair materiais ferromagnéticos. Ao interromper a corrente, o campo magnético desaparece.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>A corrente pode produzir calor (efeito Joule), magnetismo, reações químicas, luz e efeitos fisiológicos. As aplicações vão de aquecedores e motores a pilhas e iluminação; os riscos exigem cuidado com corrente e tempo de exposição.</p></section>`,
    review: `<h2>Revisão · efeitos da corrente</h2><ul><li>Efeito térmico (Joule): aquecimento de resistores.</li><li>Efeito magnético: campo magnético ao redor da corrente.</li><li>Efeito químico: eletrólise e pilhas.</li><li>Efeito luminoso: lâmpadas e descargas.</li><li>Efeito fisiológico: contrações e riscos ao corpo.</li></ul><p><strong>Teste rápido:</strong> chuveiro → efeito Joule; eletroímã → efeito magnético.</p>`,
    questions: [
      {question:'O aquecimento de um resistor pela passagem de corrente é chamado de:',options:['Efeito magnético','Efeito Joule','Efeito químico','Efeito luminoso','Efeito fisiológico'],answer:1,explanation:'O efeito Joule é a dissipação de energia elétrica em calor. Ele é usado em chuveiros, aquecedores e ferros de passar.'},
      {question:'Um eletroímã funciona principalmente devido ao:',options:['Efeito térmico','Efeito químico','Efeito magnético','Efeito luminoso','Efeito gravitacional'],answer:2,explanation:'Uma corrente em uma bobina cria um campo magnético. Esse campo pode atrair materiais ferromagnéticos e é a base dos eletroímãs.'},
      {question:'A eletrólise de uma solução é um exemplo de:',options:['Efeito térmico','Efeito químico','Efeito luminoso','Efeito magnético','Efeito mecânico'],answer:1,explanation:'A corrente pode provocar reações químicas em soluções, como na eletrólise. Pilhas e baterias também envolvem transformações químicas.'},
      {question:'Um fusível interrompe o circuito quando há sobrecarga porque aproveita:',options:['O efeito magnético apenas.','O aquecimento produzido pela corrente.','A ausência de resistência.','O efeito fisiológico.','A força gravitacional.'],answer:1,explanation:'O fusível contém um condutor que se aquece e se funde quando a corrente excede um limite, interrompendo o circuito. É uma aplicação de segurança do efeito térmico.'},
      {question:'O efeito fisiológico da corrente elétrica pode causar:',options:['Apenas aumento de massa.','Contrações musculares e riscos ao coração.','Produção de campo gravitacional.','Aumento da resistência do corpo a zero.','Ausência total de riscos.'],answer:1,explanation:'A corrente pelo corpo pode causar contrações, queimaduras e arritmias. A gravidade depende da intensidade, do tempo e do caminho percorrido.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Carga Total e Ampère-hora': {
    intro: 'Baterias armazenam energia química e fornecem carga elétrica. O ampère-hora é uma unidade de carga usada para medir a capacidade de uma bateria.',
    article: `
      <section id="carga"><h2>Carga total fornecida</h2>
      <p>A carga total que uma corrente fornece em um intervalo de tempo é Q = I·t. Se a corrente é medida em ampères e o tempo em segundos, a carga resulta em coulombs. Uma corrente de 2 A durante 3 600 s fornece 7 200 C.</p>
      <p>Em baterias, é comum usar o ampère-hora (Ah): 1 Ah é a carga fornecida por uma corrente de 1 A durante 1 h. Como 1 h = 3 600 s, temos 1 Ah = 3 600 C. Uma bateria de 6 Ah pode, idealmente, fornecer 1 A por 6 h ou 2 A por 3 h.</p>
      <figure class="visual-block"><figcaption>Carga e capacidade</figcaption><p>Q = I·t</p><p>1 Ah = 3 600 C</p><p>6 Ah = 21 600 C</p><p>Capacidade em Ah depende da corrente e do tempo.</p></figure></section>
      <section id="energia"><h2>Capacidade e energia</h2>
      <p>A capacidade em Ah informa carga, não energia. A energia disponível depende também da tensão da bateria: E = Q·U. Em watt-hora (Wh), E = capacidade em Ah × tensão em V. Uma bateria de 12 V e 50 Ah armazena, idealmente, 600 Wh.</p>
      <p>Essa distinção é importante: duas baterias com a mesma capacidade em Ah podem armazenar energias diferentes se tiverem tensões diferentes. Para comparar autonomia, considere a energia e o consumo do aparelho.</p></section>
      <section id="real"><h2>Capacidade real e descarga</h2>
      <p>A capacidade indicada pelo fabricante é medida em condições específicas. Em correntes muito altas, a capacidade efetiva pode ser menor por causa de perdas internas e aquecimento. Baterias recarregáveis também perdem capacidade com o tempo e com o número de ciclos.</p>
      <div class="lesson-note"><strong>Ampère-hora não é ampère por hora</strong><p>O ampère-hora é uma unidade de carga, obtida multiplicando corrente por tempo. Não confunda com potência (watt) nem com energia (joule ou watt-hora).</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma bateria de 2 A fornece corrente por 3 h. Qual é a carga total em Ah e em coulombs?</h3><ol><li>Q = I·t = 2 A × 3 h = 6 Ah.</li><li>Em coulombs: 6 × 3 600 = 21 600 C.</li><li>Se a corrente fosse 3 A, a bateria duraria 2 h, mantendo 6 Ah.</li></ol><p>A carga total é 6 Ah, ou 21 600 C. A capacidade em Ah é uma medida da carga disponível, não da energia.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma bateria de 12 V e 50 Ah alimenta um aparelho. Qual é a energia ideal disponível em Wh?</h3><ol><li>E = capacidade × tensão.</li><li>E = 50 × 12.</li><li>E = 600 Wh.</li></ol><p>A energia é 600 Wh, equivalente a 0,6 kWh. Em joules, seria 600 × 3 600 = 2,16 × 10<sup>6</sup> J.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Q = I·t; 1 Ah = 3 600 C. Capacidade em Ah mede carga; energia em Wh mede carga × tensão. Correntes altas e desgaste reduzem a capacidade efetiva.</p></section>`,
    review: `<h2>Revisão · carga total e Ah</h2><ul><li>Q = I·t.</li><li>1 Ah = 3 600 C.</li><li>Capacidade em Ah mede carga, não energia.</li><li>Energia em Wh = capacidade em Ah × tensão em V.</li><li>A capacidade efetiva depende da corrente, da temperatura e do desgaste.</li></ul><p><strong>Teste rápido:</strong> 2 A por 3 h → 6 Ah = 21 600 C.</p>`,
    questions: [
      {question:'Uma bateria fornece 2 A por 3 h. A carga total é:',options:['0,6 Ah','2 Ah','3 Ah','6 Ah','12 Ah'],answer:3,explanation:'Q = I·t = 2 × 3 = 6 Ah. Em coulombs, 6 Ah × 3 600 = 21 600 C.'},
      {question:'Um ampère-hora (Ah) equivale a:',options:['1 C','60 C','3 600 C','1 J','3,6 J'],answer:2,explanation:'1 A durante 1 h fornece 1 A × 3 600 s = 3 600 C. Por isso, 1 Ah = 3 600 C.'},
      {question:'Uma bateria de 12 V e 50 Ah armazena, idealmente, uma energia de:',options:['50 Wh','62 Wh','600 Wh','1 200 Wh','4 200 Wh'],answer:2,explanation:'E = capacidade × tensão = 50 Ah × 12 V = 600 Wh. A capacidade em Ah sozinha não informa a energia.'},
      {question:'Duas baterias têm a mesma capacidade em Ah, mas tensões diferentes. A de maior tensão:',options:['Armazena mais carga.','Armazena mais energia para a mesma carga.','Tem corrente nula.','Não pode alimentar circuitos.','Tem resistência infinita.'],answer:1,explanation:'A carga é a mesma, mas energia = carga × tensão. Com tensão maior, a energia disponível é maior.'},
      {question:'A capacidade efetiva de uma bateria pode ser menor que a nominal quando:',options:['A corrente é muito alta ou a bateria está desgastada.','A tensão é exatamente a nominal.','O aparelho está desligado.','A carga é zero.','A bateria é nova e a corrente é baixa.'],answer:0,explanation:'Correntes altas aumentam perdas internas e aquecimento; o desgaste reduz a capacidade ao longo dos ciclos. Por isso, a capacidade real pode ser menor que a nominal.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Primeira Lei de Ohm': {
    intro: 'A primeira lei de Ohm relaciona tensão, corrente e resistência. Ela permite calcular o comportamento de resistores em circuitos.',
    article: `
      <section id="lei"><h2>A relação U = R·I</h2>
      <p>Para um resistor ôhmico, a tensão U entre seus terminais é proporcional à corrente I: U = R·I. A constante de proporcionalidade R é a resistência elétrica, medida em ohms (Ω). A resistência indica a oposição à passagem de corrente.</p>
      <p>Se um resistor de 4 Ω é submetido a 12 V, a corrente é I = U/R = 3 A. Se a tensão dobra para 24 V, a corrente também dobra para 6 A, pois a resistência é constante. A relação também pode ser escrita como R = U/I ou I = U/R.</p>
      <figure class="visual-block"><figcaption>Primeira lei de Ohm</figcaption><p>U = R·I</p><p>R = U/I</p><p>I = U/R</p><p>1 Ω = 1 V/A</p></figure></section>
      <section id="grafico"><h2>Resistores ôhmicos e não ôhmicos</h2>
      <p>No gráfico U × I de um resistor ôhmico, a relação é uma reta que passa pela origem, e a inclinação é R. Se o gráfico não for reta, o resistor é não ôhmico: a resistência varia com a tensão ou a corrente. Lâmpadas incandescentes e diodos são exemplos de comportamento não linear.</p>
      <p>A primeira lei de Ohm não afirma que todos os materiais obedecem a essa proporcionalidade. Ela descreve os resistores ôhmicos, para os quais R é constante em uma faixa de operação.</p></section>
      <section id="associacao"><h2>Resistência e dissipação</h2>
      <p>A resistência transforma energia elétrica em calor quando há corrente. A potência dissipada pode ser escrita como P = U·I, P = R·I² ou P = U²/R. Essas formas são equivalentes e escolhidas conforme os dados disponíveis.</p>
      <div class="lesson-note"><strong>Resistência não é resistividade</strong><p>A resistência R depende do material, do comprimento e da área do condutor. A resistividade ρ é uma propriedade do material. A segunda lei de Ohm relaciona as duas grandezas.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um resistor de 4 Ω é ligado a uma tensão de 12 V. Qual é a corrente?</h3><ol><li>I = U/R.</li><li>I = 12 ÷ 4.</li><li>I = 3 A.</li></ol><p>A corrente é 3 A. A potência dissipada seria P = U·I = 12 × 3 = 36 W.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um resistor de 6 Ω é percorrido por 2 A. Qual é a tensão entre seus terminais?</h3><ol><li>U = R·I.</li><li>U = 6 × 2.</li><li>U = 12 V.</li></ol><p>A tensão é 12 V. Se a corrente caísse para 1 A, a tensão seria 6 V, mantendo a resistência de 6 Ω.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>U = RI, com R em ohms. Em resistores ôhmicos, a relação U × I é linear. A potência dissipada é P = UI = RI² = U²/R. Resistência e resistividade são conceitos diferentes.</p></section>`,
    review: `<h2>Revisão · primeira lei de Ohm</h2><ul><li>U = R·I; R = U/I; I = U/R.</li><li>1 Ω = 1 V/A.</li><li>Resistor ôhmico: gráfico U × I é reta pela origem.</li><li>Potência: P = U·I = R·I² = U²/R.</li><li>Resistência depende de material, comprimento e área; resistividade é do material.</li></ul><p><strong>Teste rápido:</strong> 12 V em 4 Ω → 3 A.</p>`,
    questions: [
      {question:'Um resistor de 4 Ω é ligado a 12 V. A corrente é:',options:['0,33 A','3 A','4 A','12 A','48 A'],answer:1,explanation:'I = U/R = 12 ÷ 4 = 3 A. A corrente é proporcional à tensão para uma resistência constante.'},
      {question:'Um resistor de 6 Ω é percorrido por 2 A. A tensão é:',options:['3 V','6 V','8 V','12 V','24 V'],answer:3,explanation:'U = R·I = 6 × 2 = 12 V. A tensão é a diferença de potencial entre os terminais do resistor.'},
      {question:'No gráfico U × I de um resistor ôhmico, a relação é:',options:['Uma parábola.','Uma reta que passa pela origem.','Uma hipérbole.','Uma reta horizontal.','Uma curva exponencial.'],answer:1,explanation:'Como U = RI, a tensão é proporcional à corrente. O gráfico é uma reta pela origem, e a inclinação é a resistência.'},
      {question:'A unidade de resistência elétrica é:',options:['volt','ampère','ohm','watt','coulomb'],answer:2,explanation:'O ohm (Ω) é a unidade de resistência. 1 Ω = 1 V/A. Volt mede tensão e ampère mede corrente.'},
      {question:'Um resistor de 10 Ω é percorrido por 2 A. A potência dissipada é:',options:['5 W','10 W','20 W','40 W','100 W'],answer:3,explanation:'P = R·I² = 10 × 2² = 40 W. Também poderia ser calculada por P = U·I, com U = 10 × 2 = 20 V.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Leis de Kirchhoff': {
    intro: 'As leis de Kirchhoff organizam a análise de circuitos: a corrente se conserva nos nós e a tensão se conserva ao longo das malhas.',
    article: `
      <section id="no"><h2>Lei dos nós</h2>
      <p>A lei dos nós, ou primeira lei de Kirchhoff, afirma que a soma das correntes que chegam a um nó é igual à soma das correntes que saem dele. Isso decorre da conservação da carga: a carga não pode se acumular indefinidamente em um ponto do circuito.</p>
      <p>Se 2 A e 3 A chegam a um nó, a corrente que sai deve ser 5 A. Se uma corrente de 4 A chega e outra de 1 A sai, a corrente restante que sai é 3 A.</p></section>
      <section id="malha"><h2>Lei das malhas</h2>
      <p>A lei das malhas, ou segunda lei de Kirchhoff, afirma que a soma algébrica das diferenças de potencial ao longo de uma malha fechada é zero. Em outras palavras, a energia por unidade de carga que ganha em uma fonte é igual à que perde nos componentes.</p>
      <p>Ao percorrer uma malha, adotamos um sentido. Quedas de tensão em resistores têm um sinal; ganhos em fontes têm o sinal oposto. A soma deve ser zero. O sinal é uma convenção: inverter o sentido de percurso inverte todos os sinais, mas a equação continua válida.</p>
      <figure class="visual-block"><figcaption>Leis de Kirchhoff</figcaption><p>Nós: ΣI<sub>entram</sub> = ΣI<sub>saem</sub></p><p>Malhas: ΣU = 0</p><p>Conservação de carga nos nós.</p><p>Conservação de energia nas malhas.</p></figure></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <p>Em um circuito com uma fonte e dois resistores em série, a corrente é a mesma nos dois resistores. A tensão da fonte se divide entre eles: U<sub>fonte</sub> = U<sub>1</sub> + U<sub>2</sub>. Essa é uma aplicação direta da lei das malhas.</p>
      <div class="lesson-note"><strong>Nó não é ponto qualquer</strong><p>Um nó é um ponto de conexão entre três ou mais ramos. Em um trecho sem ramificação, a corrente é a mesma. A lei dos nós só faz sentido onde há divisão ou encontro de caminhos.</p></div></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um nó, chegam correntes de 2 A e 3 A. Qual é a corrente que sai?</h3><ol><li>Pela lei dos nós, ΣI<sub>entram</sub> = ΣI<sub>saem</sub>.</li><li>2 + 3 = I<sub>saída</sub>.</li><li>I<sub>saída</sub> = 5 A.</li></ol><p>A corrente que sai é 5 A. A carga que chega por segundo é igual à que sai; não há acúmulo no nó.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma fonte de 12 V alimenta dois resistores em série, com quedas de 5 V e 7 V. A lei das malhas é satisfeita?</h3><ol><li>A soma das quedas é 5 + 7 = 12 V.</li><li>A fonte fornece 12 V.</li><li>12 − 12 = 0.</li></ol><p>Sim. A soma algébrica das tensões na malha é zero: o ganho de 12 V na fonte é compensado pelas quedas nos resistores.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Nos nós, corrente que entra é igual à que sai. Nas malhas, a soma algébrica das tensões é zero. As leis expressam a conservação da carga e da energia no circuito.</p></section>`,
    review: `<h2>Revisão · leis de Kirchhoff</h2><ul><li>Lei dos nós: ΣI<sub>entram</sub> = ΣI<sub>saem</sub>.</li><li>Lei das malhas: ΣU = 0.</li><li>A lei dos nós decorre da conservação da carga.</li><li>A lei das malhas decorre da conservação da energia.</li><li>Em série, a corrente é a mesma e as tensões se somam.</li></ul><p><strong>Teste rápido:</strong> 2 A + 3 A chegam a um nó → 5 A saem.</p>`,
    questions: [
      {question:'Em um nó, chegam correntes de 2 A e 3 A. A corrente que sai é:',options:['1 A','2 A','3 A','5 A','6 A'],answer:3,explanation:'Pela lei dos nós, a soma das correntes que entram é igual à soma das que saem: 2 + 3 = 5 A.'},
      {question:'A lei das malhas de Kirchhoff afirma que:',options:['A corrente é nula em todos os resistores.','A soma algébrica das tensões em uma malha fechada é zero.','A resistência total é sempre zero.','A tensão é sempre positiva.','A carga se acumula nos nós.'],answer:1,explanation:'Ao percorrer uma malha fechada, os ganhos e as quedas de tensão se compensam. A soma algébrica é zero, refletindo a conservação de energia.'},
      {question:'Em um circuito em série com dois resistores, a corrente:',options:['É maior no primeiro resistor.','É maior no segundo resistor.','É a mesma nos dois.','É nula.','Depende apenas da tensão.'],answer:2,explanation:'Em série, há um único caminho para a corrente. Por isso, a mesma corrente atravessa todos os componentes.'},
      {question:'A lei dos nós está associada à conservação de:',options:['Massa','Carga elétrica','Energia cinética','Temperatura','Volume'],answer:1,explanation:'A corrente é carga por tempo. Se a soma das correntes que entram é igual à das que saem, a carga se conserva no nó.'},
      {question:'Em uma malha com uma fonte de 12 V e quedas de 4 V e 8 V, a soma algébrica das tensões é:',options:['0 V','4 V','8 V','12 V','24 V'],answer:0,explanation:'A fonte fornece 12 V e os resistores dissipam 4 + 8 = 12 V. A soma algébrica é 12 − 12 = 0, como prevê a lei das malhas.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Circuito Elétrico Simples': {
    intro: 'Um circuito elétrico simples tem fonte, condutores, carga e interruptor. Aprenda a identificar seus elementos e a reconhecer ligações em série e em paralelo.',
    article: `
      <section id="elementos"><h2>Elementos do circuito</h2>
      <p>Um circuito elétrico simples é formado por uma fonte de tensão, condutores, um elemento de carga e, geralmente, um interruptor. A fonte fornece energia às cargas; os condutores ligam os componentes; a carga transforma energia elétrica em outra forma, como luz ou calor; o interruptor abre ou fecha o caminho.</p>
      <p>Para haver corrente, o circuito deve estar fechado. Um interruptor aberto interrompe o caminho e a corrente cessa. Um curto-circuito ocorre quando um caminho de resistência muito baixa desvia a corrente da carga, podendo causar sobrecorrente e danos.</p></section>
      <section id="serie"><h2>Ligação em série</h2>
      <p>Em série, os componentes são ligados um após o outro, formando um único caminho. A corrente é a mesma em todos; a tensão total se divide entre eles. A resistência equivalente é a soma das resistências: R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub> + …</p>
      <p>Se um componente da série se abre, todo o circuito deixa de funcionar. É o que acontece com antigas lâmpadas de Natal ligadas em série: a queima de uma apaga todas.</p></section>
      <section id="paralelo"><h2>Ligação em paralelo</h2>
      <p>Em paralelo, os componentes são ligados entre os mesmos dois pontos. A tensão é a mesma em todos; a corrente total se divide entre os ramos. A resistência equivalente é menor que a menor das resistências e é dada por 1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + …</p>
      <p>Se um ramo se abre, os outros continuam funcionando. As instalações elétricas domésticas usam ligações em paralelo para que cada aparelho opere de forma independente e receba a mesma tensão.</p>
      <figure class="visual-block"><figcaption>Série e paralelo</figcaption><p>Série: mesma corrente; tensões se somam.</p><p>Paralelo: mesma tensão; correntes se somam.</p><p>Série: R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub>.</p><p>Paralelo: 1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub>.</p></figure></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dois resistores de 2 Ω e 3 Ω são ligados em série. Qual é a resistência equivalente?</h3><ol><li>Em série, somamos as resistências.</li><li>R<sub>eq</sub> = 2 + 3.</li><li>R<sub>eq</sub> = 5 Ω.</li></ol><p>A resistência equivalente é 5 Ω. A corrente será a mesma nos dois resistores, e a tensão total se dividirá entre eles.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Dois resistores de 6 Ω e 3 Ω são ligados em paralelo. Qual é a resistência equivalente?</h3><ol><li>1/R<sub>eq</sub> = 1/6 + 1/3.</li><li>1/R<sub>eq</sub> = 1/6 + 2/6 = 3/6 = 1/2.</li><li>R<sub>eq</sub> = 2 Ω.</li></ol><p>A resistência equivalente é 2 Ω, menor que 3 Ω. Em paralelo, há mais caminhos para a corrente, então a resistência total diminui.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>O circuito precisa estar fechado. Em série, a corrente é a mesma e as resistências se somam. Em paralelo, a tensão é a mesma e a resistência equivalente é menor que a menor resistência.</p></section>`,
    review: `<h2>Revisão · circuito simples</h2><ul><li>Circuito fechado permite corrente; interruptor aberto interrompe.</li><li>Série: mesma corrente; R<sub>eq</sub> = soma das resistências.</li><li>Paralelo: mesma tensão; R<sub>eq</sub> menor que a menor resistência.</li><li>Curto-circuito cria caminho de baixa resistência e pode causar sobrecorrente.</li><li>Instalações domésticas usam paralelo para independência dos aparelhos.</li></ul><p><strong>Teste rápido:</strong> 2 Ω + 3 Ω em série = 5 Ω; 6 Ω e 3 Ω em paralelo = 2 Ω.</p>`,
    questions: [
      {question:'Dois resistores de 2 Ω e 3 Ω em série têm resistência equivalente de:',options:['1 Ω','2 Ω','5 Ω','6 Ω','12 Ω'],answer:2,explanation:'Em série, somam-se as resistências: 2 + 3 = 5 Ω. A corrente é a mesma nos dois resistores.'},
      {question:'Dois resistores de 6 Ω e 3 Ω em paralelo têm resistência equivalente de:',options:['1 Ω','2 Ω','3 Ω','6 Ω','9 Ω'],answer:1,explanation:'1/R_eq = 1/6 + 1/3 = 3/6 = 1/2, portanto R_eq = 2 Ω. Em paralelo, a equivalente é menor que a menor resistência.'},
      {question:'Em uma ligação em série, o que é igual para todos os componentes?',options:['A tensão','A corrente','A resistência','A potência','A carga armazenada'],answer:1,explanation:'Em série há um único caminho, então a corrente é a mesma em todos os componentes. A tensão se divide entre eles.'},
      {question:'Em uma ligação em paralelo, o que é igual para todos os componentes?',options:['A corrente','A tensão','A resistência','A potência','A carga'],answer:1,explanation:'Em paralelo, os componentes estão ligados entre os mesmos dois pontos, portanto a tensão é a mesma. A corrente se divide entre os ramos.'},
      {question:'Um curto-circuito ocorre quando:',options:['O circuito é aberto.','Um caminho de resistência muito baixa desvia a corrente.','A resistência aumenta muito.','A fonte é desligada.','A corrente se torna nula.'],answer:1,explanation:'O curto-circuito oferece um caminho de baixa resistência, permitindo corrente elevada e podendo danificar a fonte ou causar incêndio.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Segunda Lei de Ohm': {
    intro: 'A resistência de um condutor depende do material, do comprimento e da área da seção transversal. A segunda lei de Ohm expressa essa relação.',
    article: `
      <section id="formula"><h2>A fórmula da resistência</h2>
      <p>A segunda lei de Ohm é R = ρ·L/A, em que ρ é a resistividade do material, L é o comprimento e A é a área da seção transversal. A resistividade é uma propriedade do material, medida em ohm-metro (Ω·m). Quanto maior o comprimento, maior a resistência; quanto maior a área, menor a resistência.</p>
      <p>Um fio longo e fino tem mais resistência que um fio curto e grosso do mesmo material. É por isso que extensões muito longas podem aquecer e causar quedas de tensão, e que fios grossos são usados em circuitos de alta corrente.</p>
      <figure class="visual-block"><figcaption>Segunda lei de Ohm</figcaption><p>R = ρ·L/A</p><p>ρ em Ω·m; L em m; A em m².</p><p>Dobrar L dobra R.</p><p>Dobrar A reduz R à metade.</p></figure></section>
      <section id="proporcoes"><h2>Proporcionalidades</h2>
      <p>A resistência é diretamente proporcional ao comprimento e inversamente proporcional à área. Se o comprimento dobra, R dobra; se a área dobra, R cai pela metade. Se o fio é esticado de modo que o volume se conserve, aumentar o comprimento reduz a área e a resistência cresce mais do que proporcionalmente.</p>
      <p>A resistividade varia com a temperatura e com o material. Metais geralmente aumentam a resistividade com o aquecimento; alguns materiais, como semicondutores, podem apresentar comportamento diferente.</p></section>
      <section id="unidades"><h2>Unidades e cálculo</h2>
      <p>Para obter R em ohms, use ρ em Ω·m, L em metros e A em metros quadrados. Uma área em mm² deve ser convertida: 1 mm² = 10<sup>−6</sup> m². Erros de conversão de área são muito comuns e alteram o resultado por fatores de mil ou de milhão.</p>
      <div class="lesson-note"><strong>Resistência e resistividade</strong><p>Resistividade é do material; resistência é do objeto. Dois fios do mesmo cobre podem ter resistências diferentes se tiverem comprimentos ou espessuras diferentes. A resistividade do cobre é a mesma, mas R não.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um fio tem ρ = 1 × 10<sup>−6</sup> Ω·m, comprimento 2 m e área 1 × 10<sup>−6</sup> m². Qual é sua resistência?</h3><ol><li>R = ρ·L/A.</li><li>R = 1 × 10<sup>−6</sup> × 2 ÷ 1 × 10<sup>−6</sup>.</li><li>R = 2 Ω.</li></ol><p>A resistência é 2 Ω. Se a área dobrasse, a resistência cairia para 1 Ω; se o comprimento dobrasse, subiria para 4 Ω.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um fio de 10 m tem resistência de 5 Ω. Qual será a resistência de outro fio do mesmo material e mesma área, com 20 m?</h3><ol><li>R é proporcional a L.</li><li>O comprimento dobrou.</li><li>A resistência também dobra: 10 Ω.</li></ol><p>A nova resistência é 10 Ω. Material e área iguais garantem que a única variação relevante seja o comprimento.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>R = ρL/A. A resistência cresce com o comprimento e diminui com a área. Resistividade é do material; resistência é do condutor. Cuide das unidades de área ao calcular.</p></section>`,
    review: `<h2>Revisão · segunda lei de Ohm</h2><ul><li>R = ρ·L/A.</li><li>ρ é a resistividade, em Ω·m.</li><li>Dobrar L dobra R; dobrar A reduz R à metade.</li><li>1 mm² = 10<sup>−6</sup> m².</li><li>Resistividade é propriedade do material; resistência depende das dimensões.</li></ul><p><strong>Teste rápido:</strong> ρ = 10<sup>−6</sup>, L = 2 m e A = 10<sup>−6</sup> m² → R = 2 Ω.</p>`,
    questions: [
      {question:'A segunda lei de Ohm é expressa por:',options:['R = U/I','R = ρ·L/A','R = P/I','R = I/U','R = ρ·A/L'],answer:1,explanation:'R = ρL/A relaciona resistência, resistividade, comprimento e área. A expressão R = U/I vem da primeira lei de Ohm.'},
      {question:'Se o comprimento de um fio dobrar, mantendo material e área, sua resistência:',options:['Dobra.','Cai pela metade.','Quadruplica.','Cai para um quarto.','Permanece igual.'],answer:0,explanation:'A resistência é diretamente proporcional ao comprimento. Dobrar L dobra R.'},
      {question:'Se a área da seção transversal de um fio dobrar, mantendo material e comprimento, sua resistência:',options:['Dobra.','Cai pela metade.','Quadruplica.','Cai para um quarto.','Permanece igual.'],answer:1,explanation:'A resistência é inversamente proporcional à área. Dobrar A reduz R à metade, pois há mais espaço para a corrente.'},
      {question:'A unidade de resistividade é:',options:['Ω','Ω/m','Ω·m','Ω/m²','V/A'],answer:2,explanation:'De R = ρL/A, ρ = R·A/L, com unidade Ω·m²/m = Ω·m. A resistividade é uma propriedade do material.'},
      {question:'Um fio de 10 m tem resistência de 5 Ω. Outro fio do mesmo material e mesma área, com 20 m, terá:',options:['2,5 Ω','5 Ω','10 Ω','20 Ω','40 Ω'],answer:2,explanation:'O comprimento dobrou e a resistência é proporcional a L. Portanto, R = 2 × 5 = 10 Ω.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Circuitos Elétricos': {
    intro: 'Circuitos elétricos combinam componentes em série e em paralelo. Aprenda a calcular resistência equivalente, corrente e tensão em cada trecho.',
    article: `
      <section id="serie"><h2>Associação em série</h2>
      <p>Em série, os resistores são percorridos pela mesma corrente e a tensão total é a soma das tensões parciais. A resistência equivalente é R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub> + … A queda de tensão em cada resistor é U<sub>i</sub> = R<sub>i</sub>·I.</p>
      <p>Quanto maior a resistência de um componente em série, maior a queda de tensão sobre ele para a mesma corrente. É por isso que lâmpadas de diferentes potências podem ter brilhos diferentes quando ligadas em série.</p></section>
      <section id="paralelo"><h2>Associação em paralelo</h2>
      <p>Em paralelo, todos os resistores estão submetidos à mesma tensão e a corrente total é a soma das correntes nos ramos. A resistência equivalente satisfaz 1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + … e é menor que a menor das resistências.</p>
      <p>A corrente se divide de forma inversamente proporcional à resistência: o ramo de menor resistência recebe mais corrente. Em uma instalação doméstica em paralelo, cada aparelho recebe a tensão da rede e pode ser ligado ou desligado independentemente.</p>
      <figure class="visual-block"><figcaption>Regras das associações</figcaption><p>Série: I igual; U total = soma das tensões.</p><p>Paralelo: U igual; I total = soma das correntes.</p><p>Série: R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub>.</p><p>Paralelo: menor que a menor resistência.</p></figure></section>
      <section id="misto"><h2>Circuitos mistos</h2>
      <p>Em circuitos mistos, resolvemos por partes: primeiro identificamos os trechos em série e em paralelo, calculamos a equivalente de cada trecho e depois combinamos. A corrente total sai da fonte e se divide nos nós; a tensão total se distribui ao longo das malhas.</p>
      <div class="lesson-note"><strong>Confira a equivalente</strong><p>Em paralelo, a resistência equivalente deve ser menor que a menor resistência individual. Se o resultado for maior, há erro de conta ou de identificação da ligação.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um circuito tem um resistor de 2 Ω em série com um paralelo de 3 Ω e 6 Ω. Qual é a resistência equivalente?</h3><ol><li>Paralelo: 1/R<sub>p</sub> = 1/3 + 1/6 = 3/6 = 1/2 → R<sub>p</sub> = 2 Ω.</li><li>Série: R<sub>eq</sub> = 2 + 2.</li><li>R<sub>eq</sub> = 4 Ω.</li></ol><p>A resistência equivalente é 4 Ω. Se a fonte fosse 12 V, a corrente total seria 12 ÷ 4 = 3 A.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Dois resistores de 3 Ω e 6 Ω estão em paralelo sob 12 V. Qual é a corrente total?</h3><ol><li>R<sub>p</sub> = 2 Ω.</li><li>I = U/R<sub>p</sub> = 12 ÷ 2.</li><li>I = 6 A.</li></ol><p>A corrente total é 6 A. O ramo de 3 Ω recebe 4 A e o de 6 Ω recebe 2 A, somando 6 A.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Em série, soma de resistências e mesma corrente. Em paralelo, mesma tensão e equivalente menor que a menor resistência. Em circuitos mistos, resolva primeiro os blocos em paralelo e depois os trechos em série.</p></section>`,
    review: `<h2>Revisão · circuitos elétricos</h2><ul><li>Série: mesma corrente; R<sub>eq</sub> = soma.</li><li>Paralelo: mesma tensão; 1/R<sub>eq</sub> = soma dos inversos.</li><li>Em paralelo, a equivalente é menor que a menor resistência.</li><li>A corrente se divide inversamente proporcional à resistência.</li><li>Circuitos mistos são resolvidos por partes.</li></ul><p><strong>Teste rápido:</strong> 3 Ω com 6 Ω em paralelo → 2 Ω; em série com 2 Ω → 4 Ω.</p>`,
    questions: [
      {question:'Em um circuito em série, a corrente elétrica:',options:['É maior no primeiro resistor.','É a mesma em todos os resistores.','É nula.','Divide-se igualmente.','Depende apenas da tensão.'],answer:1,explanation:'Há um único caminho para a corrente, então ela é a mesma em todos os componentes em série. A tensão se divide entre eles.'},
      {question:'Em um circuito em paralelo, a tensão:',options:['É a mesma em todos os ramos.','É maior no ramo de maior resistência.','É sempre nula.','Soma-se em todos os ramos.','Depende da corrente total apenas.'],answer:0,explanation:'Os ramos em paralelo estão ligados entre os mesmos dois pontos, então a tensão é a mesma. A corrente se divide entre eles.'},
      {question:'A resistência equivalente de 2 Ω e 3 Ω em série é:',options:['1 Ω','2 Ω','5 Ω','6 Ω','1,2 Ω'],answer:2,explanation:'Em série, somam-se as resistências: 2 + 3 = 5 Ω. A corrente é a mesma nos dois resistores.'},
      {question:'A resistência equivalente de 6 Ω e 3 Ω em paralelo é:',options:['1 Ω','2 Ω','3 Ω','6 Ω','9 Ω'],answer:1,explanation:'1/R_eq = 1/6 + 1/3 = 1/2, portanto R_eq = 2 Ω. A equivalente é menor que a menor resistência, 3 Ω.'},
      {question:'Um resistor de 2 Ω em série com um paralelo de 3 Ω e 6 Ω resulta em:',options:['2 Ω','3 Ω','4 Ω','5 Ω','11 Ω'],answer:2,explanation:'O paralelo de 3 Ω e 6 Ω vale 2 Ω. Em série com 2 Ω, a equivalente é 2 + 2 = 4 Ω.'}
    ]
  }
};
