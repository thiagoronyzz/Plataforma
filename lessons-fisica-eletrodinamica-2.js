// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaEletrodinamica2 = {
  'fisica::Eletricidade e Magnetismo::Força Eletromotriz e Resistência Interna': {
    intro: 'Uma pilha real não entrega toda a sua força eletromotriz ao circuito. Entenda o papel da resistência interna, a diferença entre fem e tensão nos terminais e o que é a corrente de curto-circuito.',
    article: `
      <section id="fem"><h2>Força eletromotriz</h2>
      <p>A força eletromotriz (fem), simbolizada por ε, é a energia fornecida pelo gerador a cada unidade de carga que o atravessa. Apesar do nome, não é uma força: sua unidade é o volt (V), pois mede energia por carga.</p>
      <p>Em uma pilha, a fem é a diferença de potencial que ela seria capaz de fornecer se não houvesse perdas internas. É comum dizer que uma pilha tem 1,5 V — esse valor é a fem, não necessariamente a tensão medida com o circuito em funcionamento.</p>
      <figure class="visual-block"><figcaption>Gerador real</figcaption><p>ε: força eletromotriz (V)</p><p>r: resistência interna (Ω)</p><p>U = ε − r·i</p><p>Em aberto (i = 0): U = ε</p><p>Curto-circuito: i<sub>cc</sub> = ε ÷ r</p></figure></section>
      <section id="interna"><h2>Resistência interna</h2>
      <p>Todo gerador real tem uma resistência interna r, associada ao material e aos contatos. Quando circula corrente, parte da energia é dissipada dentro do próprio gerador, como calor. Por isso a tensão disponível nos terminais é menor que a fem.</p>
      <p>A resistência interna pode ser representada em série com uma fonte ideal de fem. Quanto maior a corrente, maior a queda de tensão interna r·i e menor a tensão útil. Uma pilha velha tem resistência interna alta e “arria” ao ligar um aparelho que exige corrente.</p></section>
      <section id="tensao"><h2>Tensão nos terminais</h2>
      <p>Com o gerador fornecendo corrente, a tensão nos terminais é U = ε − r·i. Com o circuito aberto, i = 0 e U = ε. Em curto-circuito, a tensão externa é nula e a corrente é máxima: i<sub>cc</sub> = ε/r.</p>
      <p>A corrente de curto-circuito é perigosa justamente porque a resistência externa é praticamente zero. Baterias de carro têm fem de 12 V e resistência interna muito baixa, o que pode gerar correntes altíssimas.</p>
      <div class="lesson-note"><strong>Fem não é a tensão medida</strong><p>Um voltímetro ligado aos terminais de uma pilha em circuito aberto lê aproximadamente a fem. Com o circuito fechado, lê U − r·i, que é menor. A diferença cresce com a corrente.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma bateria tem fem 12 V e resistência interna 0,5 Ω. Fornecendo 4 A, qual é a tensão nos terminais?</h3><ol><li>U = ε − r·i.</li><li>U = 12 − 0,5 × 4.</li><li>U = 12 − 2 = 10 V.</li></ol><p>A tensão útil é 10 V, não 12 V. Os 2 V de diferença correspondem à queda interna de tensão.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma pilha de 1,5 V tem resistência interna de 0,3 Ω. Qual é a corrente de curto-circuito?</h3><ol><li>i<sub>cc</sub> = ε/r.</li><li>i<sub>cc</sub> = 1,5 ÷ 0,3.</li><li>i<sub>cc</sub> = 5 A.</li></ol><p>Em curto, a corrente seria 5 A. Em uma pilha comum, isso a aquece e a degrada rapidamente, além de poder causar vazamento.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Fem ε é energia por carga. Gerador real: U = ε − r·i. Em aberto, U = ε; em curto, i = ε/r. A queda interna r·i reduz a tensão útil e aumenta com a corrente.</p></section>`,
    review: `<h2>Revisão · fem e resistência interna</h2><ul><li>ε é a força eletromotriz, em volts.</li><li>Gerador real tem fem e resistência interna r.</li><li>U = ε − r·i.</li><li>Circuito aberto: U = ε.</li><li>Curto-circuito: i = ε/r.</li></ul><p><strong>Teste rápido:</strong> ε = 12 V e r = 0,5 Ω com 4 A → U = 10 V.</p>`,
    questions: [
      {question:'Uma bateria tem fem 12 V e resistência interna 0,5 Ω. Fornecendo 4 A, a tensão nos terminais é:',options:['2 V','10 V','12 V','14 V','48 V'],answer:1,explanation:'U = ε − r·i = 12 − 0,5 × 4 = 10 V. A queda interna é de 2 V.'},
      {question:'A força eletromotriz de um gerador é medida em:',options:['newton','joule','volt','ampere','ohm'],answer:2,explanation:'A fem é energia por unidade de carga, então sua unidade é o volt (J/C).'},
      {question:'Com o circuito aberto, a tensão nos terminais de uma pilha real é:',options:['Zero.','Igual à fem.','Igual a r·i.','Maior que a fem.','Igual à corrente.'],answer:1,explanation:'Sem corrente, não há queda interna r·i. A tensão nos terminais iguala a fem.'},
      {question:'Uma pilha de 1,5 V com resistência interna 0,3 Ω tem corrente de curto-circuito de:',options:['0,2 A','0,45 A','1,5 A','5 A','15 A'],answer:3,explanation:'icc = ε/r = 1,5 ÷ 0,3 = 5 A. Em curto, a resistência externa é praticamente nula.'},
      {question:'Uma pilha velha “arria” ao ligar um aparelho porque:',options:['A fem aumenta.','A resistência interna aumenta e a queda r·i cresce.','A corrente diminui a fem a zero.','O aparelho consome menos corrente.','A tensão em aberto aumenta.'],answer:1,explanation:'Com o desgaste, a resistência interna cresce. Para a mesma corrente, a queda r·i aumenta e a tensão útil cai, fazendo o aparelho parar.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Equação do Gerador': {
    intro: 'A equação U = ε − r·i descreve o comportamento de um gerador real. Aprenda a interpretar seu gráfico, a calcular potências e a avaliar o rendimento do gerador.',
    article: `
      <section id="equacao"><h2>A equação do gerador</h2>
      <p>A relação entre tensão nos terminais e corrente é U = ε − r·i. É uma função do primeiro grau em i: o gráfico U × i é uma reta decrescente, que corta o eixo vertical em ε e tem inclinação −r.</p>
      <p>Quando i = 0, U = ε. Quando U = 0, i = ε/r, a corrente de curto-circuito. A reta resume o funcionamento do gerador entre esses dois extremos.</p>
      <figure class="visual-block"><figcaption>Equação do gerador</figcaption><p>U = ε − r·i</p><p>Gráfico U × i: reta com coeficiente angular −r</p><p>P<sub>total</sub> = ε·i</p><p>P<sub>útil</sub> = U·i</p><p>P<sub>dissipada</sub> = r·i²</p><p>Rendimento: η = U ÷ ε</p></figure></section>
      <section id="potencias"><h2>Potências no gerador</h2>
      <p>A potência total gerada é P<sub>total</sub> = ε·i. Dessa energia, a parte entregue ao circuito externo é P<sub>útil</sub> = U·i, e a parte dissipada internamente é P<sub>dissipada</sub> = r·i². Vale o balanço ε·i = U·i + r·i².</p>
      <p>O rendimento do gerador é η = P<sub>útil</sub>/P<sub>total</sub> = U/ε. Quanto maior a corrente, maior a queda interna e menor o rendimento. Por isso um gerador trabalhando próximo do curto-circuito tem rendimento baixo e aquece muito.</p></section>
      <section id="maxima"><h2>Máxima transferência de potência</h2>
      <p>Para uma resistência externa R ligada ao gerador, a corrente é i = ε/(R + r) e a potência útil é P = R·i². Essa potência é máxima quando R = r, e vale P<sub>máx</sub> = ε²/(4r).</p>
      <p>Nesse ponto, o rendimento é 50%: metade da potência é dissipada internamente. Em sistemas de potência, nem sempre se busca essa condição, pois o rendimento importa; em eletrônica de sinais, a adaptação de impedância é usada para transferir o máximo de potência.</p>
      <div class="lesson-note"><strong>Gráfico é ferramenta</strong><p>No gráfico U × i, a fem é o intercepto vertical e a resistência interna é o módulo da inclinação. Se a reta é mais inclinada, a resistência interna é maior e o gerador “cai” mais rápido com a corrente.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um gerador tem ε = 24 V e r = 2 Ω. Fornecendo 3 A, calcule a tensão, o rendimento e a potência dissipada.</h3><ol><li>U = 24 − 2 × 3 = 18 V.</li><li>η = U/ε = 18/24 = 0,75 = 75%.</li><li>P<sub>diss</sub> = r·i² = 2 × 9 = 18 W.</li></ol><p>A tensão útil é 18 V e o rendimento, 75%. De 72 W gerados, 18 W se perdem internamente.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>No mesmo gerador, qual é a potência máxima transferida a uma resistência externa?</h3><ol><li>P<sub>máx</sub> = ε²/(4r) quando R = r.</li><li>P<sub>máx</sub> = 24² ÷ (4 × 2).</li><li>P<sub>máx</sub> = 576 ÷ 8 = 72 W.</li></ol><p>A potência máxima é 72 W, com R = 2 Ω. Nessa condição, o rendimento é 50%, pois metade se dissipa internamente.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>U = ε − r·i. No gráfico U × i, ε é o intercepto e r é o módulo da inclinação. P<sub>total</sub> = εi, P<sub>útil</sub> = Ui, P<sub>diss</sub> = ri². Rendimento η = U/ε. Potência máxima quando R = r.</p></section>`,
    review: `<h2>Revisão · equação do gerador</h2><ul><li>U = ε − r·i.</li><li>Gráfico U × i: reta decrescente.</li><li>P<sub>total</sub> = εi; P<sub>útil</sub> = Ui; P<sub>diss</sub> = ri².</li><li>η = U/ε.</li><li>P<sub>máx</sub> = ε²/(4r) quando R = r.</li></ul><p><strong>Teste rápido:</strong> ε = 24 V, r = 2 Ω, i = 3 A → U = 18 V e η = 75%.</p>`,
    questions: [
      {question:'Um gerador tem ε = 24 V, r = 2 Ω e fornece 3 A. A tensão nos terminais é:',options:['6 V','18 V','24 V','30 V','72 V'],answer:1,explanation:'U = ε − ri = 24 − 2 × 3 = 18 V.'},
      {question:'No gráfico U × i de um gerador real, o coeficiente angular da reta corresponde:',options:['À fem.','À resistência interna, com sinal negativo.','À corrente de curto.','À potência útil.','Ao rendimento.'],answer:1,explanation:'A equação U = ε − ri é uma reta com inclinação −r. O intercepto vertical é a fem.'},
      {question:'O rendimento de um gerador é dado por:',options:['ε/U','U/ε','r/i','i/ε','U·i'],answer:1,explanation:'η = Pútil/Ptotal = Ui/εi = U/ε. O rendimento cai quando a queda interna aumenta.'},
      {question:'No gerador do primeiro exemplo (ε = 24 V, r = 2 Ω, i = 3 A), a potência dissipada internamente é:',options:['6 W','12 W','18 W','54 W','72 W'],answer:2,explanation:'Pdiss = r·i² = 2 × 9 = 18 W. Os outros 54 W vão para o circuito externo.'},
      {question:'A potência útil de um gerador é máxima quando a resistência externa é:',options:['Muito maior que r.','Igual a r.','Nula.','Muito menor que r.','Infinita.'],answer:1,explanation:'Com R = r, a potência transferida é máxima e vale ε²/(4r). Nesse ponto, o rendimento é 50%.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Associação de Geradores': {
    intro: 'Associar pilhas permite obter mais tensão ou mais corrente. Aprenda as regras da associação em série e em paralelo e quando usar cada uma.',
    article: `
      <section id="serie"><h2>Associação em série</h2>
      <p>Na associação em série, o polo positivo de um gerador é ligado ao negativo do seguinte. As fem se somam e as resistências internas também: ε<sub>eq</sub> = ε<sub>1</sub> + ε<sub>2</sub> + … e r<sub>eq</sub> = r<sub>1</sub> + r<sub>2</sub> + …</p>
      <p>A associação em série é usada quando se precisa de tensão maior. Três pilhas de 1,5 V em série fornecem 4,5 V, mas a resistência interna também triplica, o que limita a corrente máxima.</p>
      <figure class="visual-block"><figcaption>Associação de geradores</figcaption><p>Série: ε<sub>eq</sub> = ε<sub>1</sub> + ε<sub>2</sub> + …</p><p>Série: r<sub>eq</sub> = r<sub>1</sub> + r<sub>2</sub> + …</p><p>Paralelo (idênticos): ε<sub>eq</sub> = ε</p><p>Paralelo (n iguais): r<sub>eq</sub> = r ÷ n</p></figure></section>
      <section id="paralelo"><h2>Associação em paralelo</h2>
      <p>Na associação em paralelo, todos os polos positivos são ligados entre si e todos os negativos também. Geradores idênticos mantêm a mesma fem e dividem a corrente entre si, reduzindo a resistência interna equivalente: r<sub>eq</sub> = r/n para n geradores iguais.</p>
      <p>O paralelo é usado quando se precisa de mais corrente, e não de mais tensão. Baterias de carro e bancos de baterias solares usam associações paralelas para aumentar a capacidade de corrente.</p></section>
      <section id="cuidados"><h2>Cuidados na associação</h2>
      <p>Ligar geradores com fem diferentes em paralelo é problemático: o de maior fem tende a carregar o outro, gerando correntes internas e perdas. O ideal é associar geradores idênticos em paralelo.</p>
      <p>Na série, se um gerador for invertido, sua fem subtrai em vez de somar. Também é preciso cuidado com a polaridade ao substituir pilhas em equipamentos que usam várias em série.</p>
      <div class="lesson-note"><strong>Série soma tensão; paralelo soma corrente</strong><p>A associação em série aumenta a fem e a resistência interna. A paralela, com geradores iguais, mantém a fem e reduz a resistência interna, permitindo correntes maiores.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Três pilhas de 1,5 V e 0,2 Ω são associadas em série. Qual é a fem e a resistência interna equivalentes?</h3><ol><li>ε<sub>eq</sub> = 1,5 + 1,5 + 1,5 = 4,5 V.</li><li>r<sub>eq</sub> = 0,2 + 0,2 + 0,2 = 0,6 Ω.</li><li>Corrente de curto: 4,5 ÷ 0,6 = 7,5 A.</li></ol><p>A associação fornece 4,5 V, mas com resistência interna de 0,6 Ω. A corrente máxima é 7,5 A.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Quatro pilhas idênticas de 1,5 V e 0,4 Ω são associadas em paralelo. Qual é a fem e a resistência interna equivalentes?</h3><ol><li>ε<sub>eq</sub> = 1,5 V (fem não muda).</li><li>r<sub>eq</sub> = 0,4 ÷ 4 = 0,1 Ω.</li><li>Corrente de curto: 1,5 ÷ 0,1 = 15 A.</li></ol><p>A tensão continua 1,5 V, mas a resistência interna cai para 0,1 Ω, permitindo corrente muito maior. É a associação típica para alimentar cargas que exigem corrente alta.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Série: fem e resistência interna se somam. Paralelo com geradores iguais: fem permanece e r se divide por n. Série para mais tensão; paralelo para mais corrente. Evite paralelo com fem diferentes.</p></section>`,
    review: `<h2>Revisão · associação de geradores</h2><ul><li>Série: ε<sub>eq</sub> = soma das fem.</li><li>Série: r<sub>eq</sub> = soma das resistências internas.</li><li>Paralelo com iguais: ε<sub>eq</sub> = ε.</li><li>Paralelo com n iguais: r<sub>eq</sub> = r/n.</li><li>Série aumenta tensão; paralelo aumenta corrente disponível.</li></ul><p><strong>Teste rápido:</strong> 3 pilhas de 1,5 V e 0,2 Ω em série → 4,5 V e 0,6 Ω.</p>`,
    questions: [
      {question:'Três pilhas de 1,5 V e 0,2 Ω em série resultam em:',options:['1,5 V e 0,6 Ω','4,5 V e 0,2 Ω','4,5 V e 0,6 Ω','1,5 V e 0,067 Ω','0,5 V e 0,6 Ω'],answer:2,explanation:'Em série, as fem se somam (4,5 V) e as resistências internas também (0,6 Ω).'},
      {question:'Quatro pilhas idênticas de 1,5 V e 0,4 Ω em paralelo resultam em:',options:['6,0 V e 1,6 Ω','1,5 V e 1,6 Ω','1,5 V e 0,1 Ω','6,0 V e 0,1 Ω','0,375 V e 0,4 Ω'],answer:2,explanation:'Em paralelo, geradores iguais mantêm a fem de 1,5 V e dividem a resistência interna: 0,4/4 = 0,1 Ω.'},
      {question:'A associação em série de geradores é usada quando se deseja:',options:['Mais corrente.','Mais tensão.','Menor resistência interna.','Menor fem.','Inverter a polaridade.'],answer:1,explanation:'Na série, as fem se somam. Por isso a associação em série é usada para obter tensão maior.'},
      {question:'A associação em paralelo de geradores idênticos é usada para:',options:['Aumentar a fem.','Aumentar a corrente disponível.','Aumentar a resistência interna.','Diminuir a tensão.','Eliminar a fem.'],answer:1,explanation:'A fem permanece, mas a resistência interna equivalente diminui, o que permite correntes maiores.'},
      {question:'Associar em paralelo geradores com fem diferentes é problemático porque:',options:['A tensão se anula.','O gerador de maior fem tende a carregar o outro.','A resistência interna se torna infinita.','A corrente fica nula.','A fem dobra.'],answer:1,explanation:'Com fem diferentes, circulam correntes internas do gerador de maior fem para o de menor, gerando perdas e aquecimento.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Receptores': {
    intro: 'Receptores transformam energia elétrica em outras formas além de calor. Aprenda a equação U = ε′ + r′i e a distinguir receptores de resistores comuns.',
    article: `
      <section id="definicao"><h2>O que é um receptor</h2>
      <p>Receptor é um dispositivo que converte energia elétrica em outra forma de energia que não seja apenas calor. Motores elétricos convertem em energia mecânica; cubas eletrolíticas, em energia química; alto-falantes, em energia sonora.</p>
      <p>Todo receptor real também dissipa parte da energia como calor, por efeito Joule. Por isso ele é modelado por uma força contraeletromotriz ε′ em série com uma resistência interna r′.</p>
      <figure class="visual-block"><figcaption>Receptor</figcaption><p>U = ε′ + r′·i</p><p>ε′: força contraeletromotriz (V)</p><p>P<sub>total</sub> = U·i</p><p>P<sub>útil</sub> = ε′·i</p><p>P<sub>dissipada</sub> = r′·i²</p><p>Rendimento: η = ε′ ÷ U</p></figure></section>
      <section id="equacao"><h2>A equação do receptor</h2>
      <p>Para que a corrente atravesse o receptor, a tensão aplicada precisa vencer a contraeletromotriz e a queda interna: U = ε′ + r′·i. Diferentemente do resistor, em que U = R·i, aqui há um termo constante que não depende da corrente.</p>
      <p>Quando a corrente é nula, a tensão nos terminais do receptor é ε′. Se o receptor é invertido, a corrente pode não circular, pois a contraeletromotriz se opõe à passagem.</p></section>
      <section id="rendimento"><h2>Potência e rendimento</h2>
      <p>A potência total consumida é P<sub>total</sub> = U·i. A potência útil, convertida na forma desejada, é P<sub>útil</sub> = ε′·i, e a dissipada por efeito Joule é r′·i². O rendimento é η = ε′/U.</p>
      <p>Um motor com ε′ = 6 V e r′ = 1 Ω, alimentado por 8 V, opera com 2 A e rendimento de 75%. Se a carga mecânica aumenta, a corrente cresce e o rendimento cai, pois a parcela r′i² cresce com o quadrado da corrente.</p>
      <div class="lesson-note"><strong>Receptor não é resistor</strong><p>No resistor, toda a energia elétrica se dissipa como calor. No receptor, parte se converte em energia útil. A presença da contraeletromotriz ε′ distingue os dois: U = ε′ + r′i, e não U = R·i.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um motor tem contraeletromotriz 6 V e resistência interna 1 Ω. Com corrente de 2 A, qual é a tensão aplicada?</h3><ol><li>U = ε′ + r′·i.</li><li>U = 6 + 1 × 2.</li><li>U = 8 V.</li></ol><p>A tensão aplicada é 8 V. Desses, 6 V se convertem em energia mecânica por unidade de carga e 2 V se perdem internamente.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>No motor anterior, qual é o rendimento e a potência dissipada?</h3><ol><li>η = ε′/U = 6 ÷ 8 = 0,75 = 75%.</li><li>P<sub>diss</sub> = r′·i² = 1 × 4 = 4 W.</li><li>P<sub>útil</sub> = 6 × 2 = 12 W.</li></ol><p>O motor converte 12 W em energia mecânica e dissipa 4 W em calor, com rendimento de 75%.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Receptor: U = ε′ + r′·i. P<sub>útil</sub> = ε′i, P<sub>diss</sub> = r′i², η = ε′/U. A contraeletromotriz é a tensão que se converte em energia útil; a resistência interna dissipa calor.</p></section>`,
    review: `<h2>Revisão · receptores</h2><ul><li>Receptor converte energia elétrica em outra forma útil.</li><li>U = ε′ + r′·i.</li><li>P<sub>útil</sub> = ε′i.</li><li>P<sub>diss</sub> = r′i².</li><li>η = ε′/U.</li></ul><p><strong>Teste rápido:</strong> ε′ = 6 V, r′ = 1 Ω, i = 2 A → U = 8 V e η = 75%.</p>`,
    questions: [
      {question:'Um motor tem contraeletromotriz 6 V e resistência interna 1 Ω. Com 2 A, a tensão aplicada é:',options:['4 V','6 V','8 V','12 V','14 V'],answer:2,explanation:'U = ε′ + r′i = 6 + 1 × 2 = 8 V. A tensão vence a contraeletromotriz e a queda interna.'},
      {question:'A equação de um receptor é:',options:['U = R·i','U = ε′ + r′·i','U = ε − r·i','U = r·i²','U = ε′/i'],answer:1,explanation:'O receptor é modelado por uma contraeletromotriz ε′ em série com r′. A tensão total é ε′ + r′i.'},
      {question:'No motor do primeiro exemplo, o rendimento é:',options:['25%','50%','75%','80%','100%'],answer:2,explanation:'η = ε′/U = 6/8 = 0,75 = 75%. Os 25% restantes se dissipam internamente.'},
      {question:'A potência útil de um receptor é dada por:',options:['U·i','r′·i²','ε′·i','U²/r′','ε′/i'],answer:2,explanation:'A parte convertida em energia útil é ε′·i. A parcela r′i² é dissipada como calor.'},
      {question:'Um resistor comum difere de um receptor porque:',options:['Não tem resistência.','Toda a energia elétrica se dissipa em calor.','Tem fem maior que a tensão.','Não obedece à lei de Ohm.','Converte energia em mecânica.'],answer:1,explanation:'No resistor, U = Ri e toda a energia se dissipa como calor. No receptor, parte é convertida em energia útil, representada por ε′.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Circuitos com Gerador e Receptor': {
    intro: 'Em um circuito completo, gerador, receptor e resistores dividem a tensão. Aprenda a calcular a corrente e a conferir o balanço de potências.',
    article: `
      <section id="circuito"><h2>Circuito com gerador e receptor</h2>
      <p>Em um circuito simples com um gerador (ε, r), um receptor (ε′, r′) e um resistor R, a corrente é i = (ε − ε′)/(r + r′ + R). A fem do gerador é parcialmente consumida pela contraeletromotriz do receptor e pelas resistências do circuito.</p>
      <p>Se o receptor for substituído por um resistor, a expressão volta a i = ε/(r + R<sub>total</sub>). A contraeletromotriz funciona como uma “fem negativa” que reduz a corrente.</p>
      <figure class="visual-block"><figcaption>Circuito gerador-receptor</figcaption><p>i = (ε − ε′) ÷ (r + r′ + R)</p><p>U<sub>gerador</sub> = ε − r·i</p><p>U<sub>receptor</sub> = ε′ + r′·i</p><p>Balanço: ε·i = ε′·i + (r + r′ + R)·i²</p></figure></section>
      <section id="tensoes"><h2>Tensões no circuito</h2>
      <p>A tensão nos terminais do gerador é U<sub>g</sub> = ε − r·i. A tensão nos terminais do receptor é U<sub>r</sub> = ε′ + r′·i. No resistor, U<sub>R</sub> = R·i. A soma das tensões dos componentes externos iguala a tensão fornecida pelo gerador.</p>
      <p>Essa conferência é útil para detectar erros: U<sub>g</sub> = U<sub>r</sub> + U<sub>R</sub>. Em circuitos com mais componentes, a soma se estende a todos eles.</p></section>
      <section id="balanco"><h2>Balanço de potências</h2>
      <p>A potência total gerada é ε·i. Ela se divide entre a potência útil do receptor (ε′·i) e as dissipações Joule nas resistências: (r + r′ + R)·i². O balanço é ε·i = ε′·i + (r + r′ + R)·i².</p>
      <p>Esse balanço é uma forma da conservação da energia e permite calcular o rendimento global do circuito: η = P<sub>útil</sub>/P<sub>total</sub> = ε′/ε, quando não há outras cargas úteis.</p>
      <div class="lesson-note"><strong>A contraeletromotriz reduz a corrente</strong><p>Quanto maior ε′, menor a corrente para os mesmos valores de fem e resistências. Se ε′ for maior que ε, a corrente no sentido previsto não circula: o receptor se comportaria como gerador.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um circuito tem gerador de 12 V e 1 Ω, receptor de 4 V e 1 Ω e resistor de 2 Ω. Qual é a corrente?</h3><ol><li>i = (ε − ε′)/(r + r′ + R).</li><li>i = (12 − 4)/(1 + 1 + 2).</li><li>i = 8 ÷ 4 = 2 A.</li></ol><p>A corrente é 2 A. A contraeletromotriz de 4 V “consome” parte da fem, sobrando 8 V para as resistências totais de 4 Ω.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>No circuito anterior, confira as tensões e o balanço de potências.</h3><ol><li>U<sub>g</sub> = 12 − 1 × 2 = 10 V.</li><li>U<sub>r</sub> = 4 + 1 × 2 = 6 V; U<sub>R</sub> = 2 × 2 = 4 V; 6 + 4 = 10 V.</li><li>P<sub>total</sub> = 12 × 2 = 24 W; P<sub>útil</sub> = 4 × 2 = 8 W; dissipações = 4 × 4 = 16 W.</li></ol><p>As tensões fecham em 10 V e o balanço de potência também: 8 W úteis mais 16 W dissipados igualam 24 W gerados.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>i = (ε − ε′)/(r + r′ + R). U<sub>g</sub> = ε − ri e U<sub>r</sub> = ε′ + r′i. Some as tensões externas para conferir. No balanço, ε·i = ε′·i + (r + r′ + R)·i².</p></section>`,
    review: `<h2>Revisão · gerador e receptor</h2><ul><li>i = (ε − ε′)/(r + r′ + R).</li><li>U<sub>gerador</sub> = ε − r·i.</li><li>U<sub>receptor</sub> = ε′ + r′·i.</li><li>Soma das tensões externas iguala U<sub>g</sub>.</li><li>Balanço: εi = ε′i + (r + r′ + R)i².</li></ul><p><strong>Teste rápido:</strong> ε = 12 V, ε′ = 4 V, resistências 4 Ω → i = 2 A.</p>`,
    questions: [
      {question:'Um circuito tem gerador de 12 V e 1 Ω, receptor de 4 V e 1 Ω e resistor de 2 Ω. A corrente é:',options:['1 A','2 A','3 A','4 A','8 A'],answer:1,explanation:'i = (ε − ε′)/(r + r′ + R) = (12 − 4)/(1 + 1 + 2) = 8/4 = 2 A.'},
      {question:'No circuito anterior, a tensão nos terminais do gerador é:',options:['8 V','10 V','12 V','14 V','24 V'],answer:1,explanation:'Ug = ε − ri = 12 − 1 × 2 = 10 V. A queda interna é de 2 V.'},
      {question:'No mesmo circuito, a tensão nos terminais do receptor é:',options:['2 V','4 V','6 V','8 V','10 V'],answer:2,explanation:'Ur = ε′ + r′i = 4 + 1 × 2 = 6 V. A tensão vence a contraeletromotriz e a resistência interna.'},
      {question:'A contraeletromotriz de um receptor em um circuito:',options:['Aumenta a corrente.','Reduz a corrente, pois se opõe à fem do gerador.','Não influencia a corrente.','Aumenta a fem do gerador.','Elimina a resistência interna.'],answer:1,explanation:'A corrente é i = (ε − ε′)/(R_total). Como ε′ subtrai, quanto maior a contraeletromotriz, menor a corrente.'},
      {question:'No balanço de potências do circuito, a potência total gerada é igual a:',options:['Apenas à potência útil do receptor.','À potência útil do receptor mais as dissipações Joule.','Apenas às dissipações Joule.','Ao produto das tensões.','À corrente ao quadrado.'],answer:1,explanation:'A energia se conserva: εi = ε′i + (r + r′ + R)i². A potência gerada se divide entre energia útil e calor.'}
    ]
  },
  'fisica::Eletricidade e Magnetismo::Capacitores': {
    intro: 'Capacitores armazenam carga e energia em um campo elétrico. Aprenda a calcular capacitância, energia armazenada e as associações em série e em paralelo.',
    article: `
      <section id="capacitancia"><h2>Capacitância</h2>
      <p>Um capacitor é um dispositivo formado por dois condutores separados por um isolante. Quando submetido a uma tensão U, ele armazena cargas +Q e −Q nas placas. A capacitância é a razão C = Q/U, em farad (F): 1 F = 1 C/V.</p>
      <p>O farad é uma unidade grande; os capacitores usuais são medidos em microfarad (µF), nanofarad (nF) e picofarad (pF). A capacitância depende da geometria e do isolante, não da tensão aplicada.</p>
      <figure class="visual-block"><figcaption>Capacitores</figcaption><p>C = Q ÷ U</p><p>1 F = 1 C/V</p><p>Energia: E = C·U² ÷ 2 = Q² ÷ (2C)</p><p>Série: 1/C<sub>eq</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub></p><p>Paralelo: C<sub>eq</sub> = C<sub>1</sub> + C<sub>2</sub></p></figure></section>
      <section id="energia"><h2>Energia armazenada</h2>
      <p>A energia armazenada no capacitor é E = C·U²/2, também escrita como Q²/(2C) ou Q·U/2. Ela fica no campo elétrico entre as placas e pode ser liberada rapidamente, como no flash de uma câmera.</p>
      <p>Como a energia depende do quadrado da tensão, dobrar a tensão quadruplica a energia armazenada. Por isso capacitores de alta tensão podem liberar descargas perigosas mesmo depois de desligados.</p></section>
      <section id="associacao"><h2>Associação de capacitores</h2>
      <p>Em série, a carga é a mesma em todos e a tensão se divide: 1/C<sub>eq</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + … A capacitância equivalente é menor que a de cada capacitor.</p>
      <p>Em paralelo, a tensão é a mesma e as cargas se somam: C<sub>eq</sub> = C<sub>1</sub> + C<sub>2</sub> + … A equivalente é maior. Essas regras são o inverso das regras dos resistores.</p></section>
      <section id="corrente"><h2>Capacitor em corrente contínua</h2>
      <p>Em corrente contínua, após o capacitor se carregar, a corrente no ramo se anula: ele funciona como circuito aberto. Durante o carregamento, há corrente transitória que diminui exponencialmente com o tempo, com constante de tempo τ = R·C.</p>
      <p>Em corrente alternada, o capacitor se carrega e descarrega continuamente, permitindo a passagem de corrente. Por isso ele é usado em filtros e no acoplamento de sinais.</p>
      <div class="lesson-note"><strong>Associação invertida em relação aos resistores</strong><p>Capacitores em paralelo somam capacitância; em série, combinam-se pelo inverso. Guarde a regra comparando com resistores: as fórmulas trocam de posição.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um capacitor de 10 µF é ligado a 12 V. Qual é a carga e a energia armazenada?</h3><ol><li>Q = C·U = 10 × 10⁻⁶ × 12 = 1,2 × 10⁻⁴ C.</li><li>E = C·U²/2 = 10 × 10⁻⁶ × 144 ÷ 2.</li><li>E = 7,2 × 10⁻⁴ J = 0,72 mJ.</li></ol><p>A carga é 120 µC e a energia, 0,72 mJ. São valores típicos de eletrônica.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Dois capacitores de 2 µF e 3 µF são associados em série. Qual é a capacitância equivalente? E em paralelo?</h3><ol><li>Série: 1/C = 1/2 + 1/3 = 5/6 → C = 1,2 µF.</li><li>Paralelo: C = 2 + 3 = 5 µF.</li><li>Comparação: a série é menor que o menor capacitor; o paralelo é a soma.</li></ol><p>Em série, a equivalente é 1,2 µF; em paralelo, 5 µF. As regras são opostas às dos resistores.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>C = Q/U, em farad. Energia: CU²/2. Série: inverso da soma. Paralelo: soma direta. Em CC, o capacitor carregado bloqueia a corrente; a constante de tempo é τ = RC.</p></section>`,
    review: `<h2>Revisão · capacitores</h2><ul><li>C = Q/U, em farad.</li><li>E = CU²/2 = Q²/(2C).</li><li>Série: 1/C<sub>eq</sub> = soma dos inversos.</li><li>Paralelo: C<sub>eq</sub> = soma.</li><li>Em CC, carregado, funciona como circuito aberto.</li></ul><p><strong>Teste rápido:</strong> 10 µF em 12 V → Q = 120 µC e E = 0,72 mJ.</p>`,
    questions: [
      {question:'A capacitância de um capacitor é definida por:',options:['C = U/Q','C = Q/U','C = Q·U','C = U²/Q','C = Q²/U'],answer:1,explanation:'C = Q/U. A capacitância mede a carga armazenada por unidade de tensão e é dada em farad.'},
      {question:'Um capacitor de 10 µF é ligado a 12 V. A carga armazenada é:',options:['12 µC','120 µC','1,2 mC','12 mC','120 mC'],answer:1,explanation:'Q = CU = 10 × 10⁻⁶ × 12 = 1,2 × 10⁻⁴ C = 120 µC.'},
      {question:'No capacitor anterior, a energia armazenada é aproximadamente:',options:['0,072 mJ','0,72 mJ','7,2 mJ','72 mJ','720 mJ'],answer:1,explanation:'E = CU²/2 = 10 × 10⁻⁶ × 144 ÷ 2 = 7,2 × 10⁻⁴ J = 0,72 mJ.'},
      {question:'Dois capacitores de 2 µF e 3 µF em série resultam em:',options:['1,2 µF','2,0 µF','2,5 µF','3,0 µF','5,0 µF'],answer:0,explanation:'1/C = 1/2 + 1/3 = 5/6, então C = 1,2 µF. Em série, a equivalente é menor que a menor capacitância.'},
      {question:'Dois capacitores de 2 µF e 3 µF em paralelo resultam em:',options:['1,2 µF','2,0 µF','2,5 µF','3,0 µF','5,0 µF'],answer:4,explanation:'Em paralelo, as capacitâncias se somam: 2 + 3 = 5 µF. É o oposto da associação de resistores.'}
    ]
  }
};
