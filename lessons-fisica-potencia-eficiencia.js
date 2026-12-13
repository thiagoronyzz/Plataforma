// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaPotenciaEficiencia = {
  'fisica::Energia, Potência e Rendimento::Potência Mecânica': {
    intro: 'Potência mede a rapidez com que o trabalho é realizado ou a energia é transferida. Aprenda a calcular potência média e a relacioná-la com força e velocidade.',
    article: `
      <section id="definicao"><h2>Potência é trabalho por tempo</h2>
      <p>A potência média é a razão entre o trabalho realizado e o intervalo de tempo: P = W/t. No SI, a unidade é o watt (W), equivalente a joule por segundo (J/s). Uma máquina que realiza 600 J em 3 s tem potência média de 200 W.</p>
      <p>Potência não é a mesma coisa que trabalho. Um elevador que sobe 10 andares lentamente e outro que sobe os mesmos 10 andares rapidamente realizam trabalhos semelhantes, mas o segundo desenvolve potência maior porque realiza o trabalho em menos tempo.</p>
      <figure class="visual-block"><figcaption>Potência mecânica</figcaption><p>P = W/t</p><p>1 W = 1 J/s</p><p>Para força constante na direção do movimento: P = F·v</p><p>1 cv ≈ 735 W; 1 hp ≈ 746 W</p></figure></section>
      <section id="forca-velocidade"><h2>Potência, força e velocidade</h2>
      <p>Quando uma força constante atua na mesma direção da velocidade, a potência instantânea pode ser escrita como P = F·v. Um carro que exerce 2 000 N a 20 m/s desenvolve 40 000 W, ou 40 kW. Se a velocidade dobra e a força se mantém, a potência também dobra.</p>
      <p>Em situações com força variável ou direção diferente, usa-se o produto escalar entre força e velocidade. Para o ensino médio, a forma P = F·v é aplicada quando força e velocidade têm a mesma direção e sentido.</p></section>
      <section id="unidades"><h2>Outras unidades</h2>
      <p>O cavalo-vapor (cv) e o horsepower (hp) são unidades antigas de potência. Aproximadamente, 1 cv ≈ 735 W e 1 hp ≈ 746 W. Em documentos técnicos, é comum encontrar kW; 1 kW = 1 000 W.</p>
      <div class="lesson-note"><strong>Potência média e instantânea</strong><p>A potência média considera o trabalho total dividido pelo tempo total. A potência instantânea é a taxa em um instante específico. Em movimentos com velocidade variável, as duas podem ser diferentes.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um motor realiza 600 J de trabalho em 3 s. Qual é sua potência média?</h3><ol><li>P = W/t.</li><li>P = 600 ÷ 3.</li><li>P = 200 W.</li></ol><p>A potência média é 200 W. Se o mesmo trabalho fosse realizado em 6 s, a potência seria 100 W.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma força de 100 N empurra um caixote a 2 m/s, na mesma direção do movimento. Qual é a potência?</h3><ol><li>P = F·v.</li><li>P = 100 × 2.</li><li>P = 200 W.</li></ol><p>A potência é 200 W. Em 5 s, o trabalho realizado seria W = P·t = 200 × 5 = 1 000 J.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>P = W/t, em watts. Com força constante na direção do movimento, P = F·v. Potência mede a rapidez da transferência de energia, não a quantidade total de energia.</p></section>`,
    review: `<h2>Revisão · potência mecânica</h2><ul><li>P = W/t; 1 W = 1 J/s.</li><li>Força constante na direção da velocidade: P = F·v.</li><li>1 kW = 1 000 W.</li><li>1 cv ≈ 735 W; 1 hp ≈ 746 W.</li><li>Potência média usa o trabalho total e o tempo total.</li></ul><p><strong>Teste rápido:</strong> 600 J em 3 s → P = 200 W.</p>`,
    questions: [
      {question:'Um motor realiza 600 J de trabalho em 3 s. Sua potência média é:',options:['20 W','200 W','600 W','1 800 W','2 000 W'],answer:1,explanation:'P = W/t = 600 ÷ 3 = 200 W. A potência é a taxa de realização de trabalho.'},
      {question:'Uma força de 100 N atua na direção do movimento a 2 m/s. A potência é:',options:['50 W','100 W','200 W','400 W','1 000 W'],answer:2,explanation:'P = F·v = 100 × 2 = 200 W. A força e a velocidade têm a mesma direção e sentido.'},
      {question:'A unidade de potência no SI é:',options:['joule','watt','newton','pascal','coulomb'],answer:1,explanation:'O watt (W) é a unidade de potência, equivalente a J/s. Joule mede energia e newton mede força.'},
      {question:'Um watt equivale a:',options:['1 J·s','1 J/s','1 N/s','1 kg/s','1 J/m'],answer:1,explanation:'Potência é energia por tempo, então 1 W = 1 J/s. Um watt é a taxa de um joule por segundo.'},
      {question:'Se uma máquina realiza o mesmo trabalho em metade do tempo, sua potência:',options:['Cai pela metade.','Permanece igual.','Dobra.','Quadruplica.','Fica nula.'],answer:2,explanation:'P = W/t. Com o mesmo trabalho e metade do tempo, a potência dobra.'}
    ]
  },
  'fisica::Energia, Potência e Rendimento::Potência Térmica': {
    intro: 'Potência térmica mede a rapidez com que o calor é transferido ou produzido. Ela aparece em aquecedores, motores, resistências e processos industriais.',
    article: `
      <section id="definicao"><h2>Calor por unidade de tempo</h2>
      <p>A potência térmica é a quantidade de calor transferida ou gerada por unidade de tempo: P = Q/t. Se um aquecedor fornece 4 200 J em 10 s, sua potência térmica é 420 W. A unidade é a mesma da potência mecânica, o watt.</p>
      <p>Em um aquecimento sem mudança de fase, Q = m·c·ΔT. Substituindo, P = m·c·ΔT/t. Essa expressão permite calcular a potência necessária para aquecer uma massa em certo intervalo de tempo, ou o tempo necessário para uma dada potência.</p>
      <figure class="visual-block"><figcaption>Potência térmica</figcaption><p>P = Q/t</p><p>Q = m·c·ΔT (sem mudança de fase)</p><p>P = m·c·ΔT/t</p><p>1 W = 1 J/s</p></figure></section>
      <section id="aquecimento"><h2>Aquecimento de líquidos</h2>
      <p>Para aquecer 1 kg de água em 20 °C, são necessários cerca de 84 000 J, pois c ≈ 4 200 J/(kg·°C). Se isso ocorre em 100 s, a potência útil é 840 W. Na prática, parte da energia se perde para o ambiente, então a potência do aquecedor precisa ser maior que a potência útil calculada.</p>
      <p>O mesmo raciocínio vale para resfriamento: a potência de remoção de calor indica quanta energia térmica é retirada por segundo. Refrigeradores e ar-condicionado movem calor de um ambiente para outro, consumindo trabalho.</p></section>
      <section id="rendimento"><h2>Potência útil e perdas</h2>
      <p>Nem toda a potência fornecida a um sistema se converte em aquecimento útil. Há perdas por convecção, radiação, condução para a carcaça e aquecimento de componentes. O rendimento relaciona a potência útil com a potência total fornecida: η = P<sub>útil</sub>/P<sub>total</sub>.</p>
      <div class="lesson-note"><strong>Calor e temperatura</strong><p>Uma potência térmica alta aquece mais rapidamente, mas a temperatura final depende da massa, do calor específico, das perdas e do tempo. Potência não é temperatura.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um aquecedor fornece 4 200 J em 10 s. Qual é sua potência térmica?</h3><ol><li>P = Q/t.</li><li>P = 4 200 ÷ 10.</li><li>P = 420 W.</li></ol><p>A potência é 420 W. Em 60 s, o calor fornecido seria 420 × 60 = 25 200 J.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Qual é a potência necessária para aquecer 1 kg de água em 20 °C em 100 s? Use c = 4 200 J/(kg·°C).</h3><ol><li>Q = m·c·ΔT = 1 × 4 200 × 20 = 84 000 J.</li><li>P = Q/t = 84 000 ÷ 100.</li><li>P = 840 W.</li></ol><p>A potência útil é 840 W. Se o aquecedor tiver perdas, a potência elétrica consumida será maior que esse valor.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>P = Q/t. Sem mudança de fase, P = m·c·ΔT/t. Potência térmica mede a rapidez da transferência de calor; perdas fazem a potência total ser maior que a útil.</p></section>`,
    review: `<h2>Revisão · potência térmica</h2><ul><li>P = Q/t; unidade watt.</li><li>Sem mudança de fase: P = m·c·ΔT/t.</li><li>Água: c ≈ 4 200 J/(kg·°C).</li><li>Perdas reduzem a potência útil disponível.</li><li>Potência térmica não é temperatura.</li></ul><p><strong>Teste rápido:</strong> 84 000 J em 100 s → 840 W.</p>`,
    questions: [
      {question:'Um aquecedor fornece 4 200 J em 10 s. Sua potência térmica é:',options:['42 W','420 W','4 200 W','42 000 W','420 000 W'],answer:1,explanation:'P = Q/t = 4 200 ÷ 10 = 420 W. A potência mede a energia térmica transferida por segundo.'},
      {question:'Para aquecer 1 kg de água em 20 °C, com c = 4 200 J/(kg·°C), são necessários:',options:['8 400 J','42 000 J','84 000 J','420 000 J','840 000 J'],answer:2,explanation:'Q = m·c·ΔT = 1 × 4 200 × 20 = 84 000 J. A energia depende da massa, do calor específico e da variação de temperatura.'},
      {question:'Se 84 000 J são fornecidos em 100 s, a potência é:',options:['84 W','420 W','840 W','8 400 W','84 000 W'],answer:2,explanation:'P = 84 000 ÷ 100 = 840 W. Essa é a potência útil média no intervalo.'},
      {question:'A potência térmica de um aquecedor está relacionada a:',options:['Sua temperatura apenas.','À quantidade de calor transferida por unidade de tempo.','À sua massa.','Ao seu volume.','À cor da carcaça.'],answer:1,explanation:'Potência térmica é Q/t, ou seja, a taxa de transferência de calor. A temperatura é uma consequência do balanço de energia, não a potência em si.'},
      {question:'Um aquecedor com perdas fornece 800 W úteis e consome 1 000 W. Seu rendimento é:',options:['20%','80%','100%','125%','800%'],answer:1,explanation:'η = P_útil/P_total = 800/1 000 = 0,80 = 80%. Os 200 W restantes se perdem para o ambiente ou em outros processos.'}
    ]
  },
  'fisica::Energia, Potência e Rendimento::Potência Elétrica': {
    intro: 'Potência elétrica é a taxa de conversão de energia elétrica em outras formas. Aprenda as relações entre tensão, corrente e resistência.',
    article: `
      <section id="formula"><h2>P = U·I</h2>
      <p>A potência elétrica de um componente é o produto da tensão pela corrente: P = U·I. Um aparelho ligado a 12 V e percorrido por 2 A consome 24 W. A unidade é o watt, e a energia consumida em um intervalo é E = P·t.</p>
      <p>Combinando com a primeira lei de Ohm, U = R·I, obtemos outras formas: P = R·I² e P = U²/R. A escolha depende dos dados disponíveis. Se conhecemos tensão e corrente, usamos P = UI; se conhecemos resistência e corrente, P = RI².</p>
      <figure class="visual-block"><figcaption>Formas da potência elétrica</figcaption><p>P = U·I</p><p>P = R·I²</p><p>P = U²/R</p><p>Energia: E = P·t</p></figure></section>
      <section id="resistores"><h2>Dissipação em resistores</h2>
      <p>Em um resistor, a potência elétrica é dissipada como calor. É o efeito Joule. Um resistor de 10 Ω percorrido por 2 A dissipa P = 10 × 2² = 40 W. Quanto maior a corrente, maior a dissipação, pois a corrente aparece ao quadrado.</p>
      <p>Em aparelhos como chuveiros e ferros, essa dissipação é o efeito desejado. Em transmissões e componentes eletrônicos, ela representa perda e aquecimento indesejado.</p></section>
      <section id="aparelhos"><h2>Potência nominal dos aparelhos</h2>
      <p>A potência nominal indica o consumo previsto quando o aparelho opera na tensão especificada. Uma lâmpada de 60 W ligada a 220 V consome 60 W, desde que a tensão seja 220 V. Se a tensão for diferente, a potência real pode mudar, especialmente em resistores ôhmicos.</p>
      <div class="lesson-note"><strong>Potência e energia</strong><p>Um aparelho de maior potência não consome necessariamente mais energia: depende do tempo de uso. Um chuveiro de 5 500 W por 10 min pode consumir menos que um ferro de 1 000 W por 1 h.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um aparelho opera a 12 V e é percorrido por 2 A. Qual é sua potência?</h3><ol><li>P = U·I.</li><li>P = 12 × 2.</li><li>P = 24 W.</li></ol><p>A potência é 24 W. Em 10 s, a energia consumida seria 24 × 10 = 240 J.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um resistor de 10 Ω é percorrido por 2 A. Qual é a potência dissipada?</h3><ol><li>P = R·I².</li><li>P = 10 × 2².</li><li>P = 40 W.</li></ol><p>A potência dissipada é 40 W. A tensão sobre o resistor seria U = RI = 20 V, e P = UI = 20 × 2 = 40 W.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>P = UI = RI² = U²/R. A energia é E = Pt. Em resistores, a potência elétrica se dissipa como calor; a energia total depende da potência e do tempo de uso.</p></section>`,
    review: `<h2>Revisão · potência elétrica</h2><ul><li>P = U·I.</li><li>Com a lei de Ohm: P = R·I² e P = U²/R.</li><li>Energia: E = P·t.</li><li>A potência dissipada em um resistor é calor (efeito Joule).</li><li>Consumo depende de potência e tempo, não só da potência.</li></ul><p><strong>Teste rápido:</strong> 12 V × 2 A = 24 W.</p>`,
    questions: [
      {question:'Um aparelho opera a 12 V e é percorrido por 2 A. Sua potência é:',options:['6 W','12 W','24 W','48 W','144 W'],answer:2,explanation:'P = U·I = 12 × 2 = 24 W. A potência é o produto da tensão pela corrente.'},
      {question:'Um resistor de 10 Ω é percorrido por 2 A. A potência dissipada é:',options:['5 W','10 W','20 W','40 W','100 W'],answer:3,explanation:'P = R·I² = 10 × 4 = 40 W. A corrente aparece ao quadrado na fórmula.'},
      {question:'A energia consumida por um aparelho é dada por:',options:['E = P/t','E = P·t','E = P + t','E = t/P','E = P²·t'],answer:1,explanation:'Energia é potência multiplicada pelo tempo: E = P·t. Em kWh, usa-se a potência em kW e o tempo em horas.'},
      {question:'A dissipação de energia elétrica em calor em um resistor é chamada de:',options:['Efeito magnético','Efeito Joule','Efeito químico','Efeito luminoso','Efeito Doppler'],answer:1,explanation:'O efeito Joule é a conversão de energia elétrica em energia térmica. A potência dissipada pode ser calculada por P = RI².'},
      {question:'Um aparelho de 1 000 W ligado por 2 h consome:',options:['0,5 kWh','1 kWh','2 kWh','1 000 kWh','7 200 kWh'],answer:2,explanation:'E = P·t = 1 kW × 2 h = 2 kWh. Em joules, seria 2 × 3,6 × 10⁶ = 7,2 × 10⁶ J.'}
    ]
  },
  'fisica::Energia, Potência e Rendimento::Consumo de Energia Elétrica': {
    intro: 'A conta de luz cobra energia, não potência. Aprenda a calcular o consumo em kWh e a estimar o custo mensal dos aparelhos.',
    article: `
      <section id="kwh"><h2>Energia em kWh</h2>
      <p>A energia elétrica consumida é E = P·t. Se a potência está em quilowatts (kW) e o tempo em horas (h), a energia resulta em quilowatt-hora (kWh). Um aparelho de 1 000 W ligado por 1 h consome 1 kWh. Um de 100 W ligado por 10 h também consome 1 kWh.</p>
      <p>O kWh é uma unidade de energia, não de potência. 1 kWh equivale a 3,6 × 10<sup>6</sup> J. As distribuidoras usam o kWh para medir o consumo e calcular a tarifa.</p>
      <figure class="visual-block"><figcaption>Consumo de energia</figcaption><p>E = P·t</p><p>P em kW e t em h → E em kWh</p><p>1 kWh = 3,6 × 10<sup>6</sup> J</p><p>Custo = energia × tarifa</p></figure></section>
      <section id="estimativa"><h2>Estimativa mensal</h2>
      <p>Para estimar o consumo mensal, multiplique a potência pelo tempo diário e pelo número de dias. Um chuveiro de 5 500 W usado 10 min por dia consome 5,5 kW × (10/60) h = 0,917 kWh por dia. Em 30 dias, são 27,5 kWh.</p>
      <p>Quando a potência está em watts, converta para kW dividindo por 1 000. O tempo deve estar em horas; 15 min correspondem a 0,25 h, e 30 min, a 0,5 h.</p></section>
      <section id="custo"><h2>Custo e tarifa</h2>
      <p>O custo é o produto da energia consumida pela tarifa por kWh. Se a tarifa é R$ 0,80/kWh e o consumo é 50 kWh, o custo é R$ 40,00. Bandeiras tarifárias, impostos e outras taxas podem alterar o valor final da conta.</p>
      <div class="lesson-note"><strong>Potência alta nem sempre é maior consumo</strong><p>Um aparelho de 5 500 W usado por 10 min consome cerca de 0,92 kWh; um de 1 000 W usado por 2 h consome 2 kWh. O tempo de uso é tão importante quanto a potência.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma lâmpada de 100 W fica ligada 10 h por dia. Qual é o consumo diário e mensal em kWh?</h3><ol><li>P = 100 W = 0,1 kW.</li><li>Consumo diário: 0,1 × 10 = 1 kWh.</li><li>Em 30 dias: 1 × 30 = 30 kWh.</li></ol><p>O consumo mensal é 30 kWh. Com tarifa de R$ 0,80/kWh, o custo seria R$ 24,00.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um chuveiro de 5 500 W é usado 30 min por dia. Qual é o consumo mensal?</h3><ol><li>P = 5,5 kW; t = 0,5 h por dia.</li><li>Consumo diário: 5,5 × 0,5 = 2,75 kWh.</li><li>Em 30 dias: 2,75 × 30 = 82,5 kWh.</li></ol><p>O consumo mensal é 82,5 kWh. A estimativa ajuda a comparar hábitos e aparelhos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>E = P·t, com P em kW e t em h para obter kWh. Multiplique pelo número de dias para estimar o mês. O custo é energia × tarifa; potência e tempo de uso importam igualmente.</p></section>`,
    review: `<h2>Revisão · consumo de energia</h2><ul><li>E = P·t; em kWh, use kW e h.</li><li>1 kWh = 3,6 × 10<sup>6</sup> J.</li><li>Consumo mensal = consumo diário × número de dias.</li><li>Custo = energia × tarifa.</li><li>Aparelho de alta potência por pouco tempo pode consumir menos que um de baixa potência por muito tempo.</li></ul><p><strong>Teste rápido:</strong> 100 W por 10 h = 1 kWh.</p>`,
    questions: [
      {question:'Uma lâmpada de 100 W fica ligada por 10 h. O consumo é:',options:['0,1 kWh','1 kWh','10 kWh','100 kWh','1 000 kWh'],answer:1,explanation:'P = 0,1 kW e t = 10 h, então E = 0,1 × 10 = 1 kWh. Potência em kW e tempo em h resultam em kWh.'},
      {question:'Um aparelho de 2 000 W funciona por 30 min. O consumo é:',options:['0,5 kWh','1 kWh','2 kWh','4 kWh','60 kWh'],answer:1,explanation:'P = 2 kW e t = 0,5 h, então E = 2 × 0,5 = 1 kWh. Trinta minutos correspondem a meia hora.'},
      {question:'Um consumo de 50 kWh com tarifa de R$ 0,80/kWh custa:',options:['R$ 4,00','R$ 8,00','R$ 40,00','R$ 80,00','R$ 400,00'],answer:2,explanation:'Custo = 50 × 0,80 = R$ 40,00. A tarifa é o preço por kWh consumido.'},
      {question:'Um kWh equivale a:',options:['1 J','1 000 J','3 600 J','3,6 × 10⁶ J','1 000 000 J'],answer:3,explanation:'1 kWh = 1 000 W × 3 600 s = 3,6 × 10⁶ J. É uma unidade de energia, não de potência.'},
      {question:'Um chuveiro de 5 500 W usado 30 min por dia consome, em 30 dias:',options:['2,75 kWh','27,5 kWh','82,5 kWh','165 kWh','4 950 kWh'],answer:2,explanation:'Consumo diário = 5,5 kW × 0,5 h = 2,75 kWh. Em 30 dias: 2,75 × 30 = 82,5 kWh.'}
    ]
  },
  'fisica::Energia, Potência e Rendimento::Rendimento e Eficiência': {
    intro: 'Nenhuma máquina converte toda a energia recebida em trabalho útil. O rendimento mede a fração aproveitada e nunca ultrapassa 100%.',
    article: `
      <section id="rendimento"><h2>Rendimento</h2>
      <p>O rendimento (η) é a razão entre a potência útil e a potência total fornecida: η = P<sub>útil</sub>/P<sub>total</sub>. Em porcentagem, multiplica-se por 100. Se uma máquina recebe 1 000 W e entrega 800 W de potência útil, o rendimento é 0,80, ou 80%.</p>
      <p>A diferença entre a potência total e a útil corresponde às perdas, principalmente calor, som e atrito. Em um motor, parte da energia elétrica se transforma em calor nos enrolamentos e em atrito nos mancais; nem toda se converte em energia mecânica.</p>
      <figure class="visual-block"><figcaption>Rendimento</figcaption><p>η = P<sub>útil</sub>/P<sub>total</sub></p><p>Em porcentagem: η × 100</p><p>Perdas = P<sub>total</sub> − P<sub>útil</sub></p><p>0 ≤ η ≤ 1 em máquinas reais</p></figure></section>
      <section id="energia"><h2>Rendimento em energia</h2>
      <p>O rendimento também pode ser calculado com energias: η = E<sub>útil</sub>/E<sub>total</sub>, desde que ambas estejam na mesma unidade. Se um sistema recebe 500 J e aproveita 400 J, o rendimento é 80%, e 100 J se dissipam.</p>
      <p>Em cadeias de conversão, os rendimentos se multiplicam. Uma usina com 40% de rendimento que alimenta um motor de 80% tem rendimento global de 0,40 × 0,80 = 0,32, ou 32%. Cada etapa reduz a fração aproveitada.</p></section>
      <section id="limites"><h2>Limites e interpretação</h2>
      <p>O rendimento não pode ser maior que 100%, pois isso violaria a conservação da energia. Um valor de 100% só é possível em situações ideais, sem perdas. Bombas de calor podem ter coeficiente de desempenho maior que 1, mas isso não significa rendimento maior que 100%: elas movem calor, em vez de criar energia.</p>
      <div class="lesson-note"><strong>Rendimento não é potência</strong><p>Uma máquina pode ser muito potente e pouco eficiente, ou pouco potente e muito eficiente. Potência indica a rapidez; rendimento indica a fração aproveitada.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um motor recebe 1 000 W e entrega 800 W de potência útil. Qual é o rendimento?</h3><ol><li>η = P<sub>útil</sub>/P<sub>total</sub>.</li><li>η = 800/1 000 = 0,80.</li><li>Em porcentagem: 80%.</li></ol><p>O rendimento é 80%. Os 200 W restantes se perdem principalmente como calor e som.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma máquina recebe 500 J e perde 100 J. Qual é seu rendimento?</h3><ol><li>Energia útil = 500 − 100 = 400 J.</li><li>η = 400/500.</li><li>η = 0,80 = 80%.</li></ol><p>O rendimento é 80%. A perda de 100 J não desaparece: transforma-se em outras formas, como calor.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>η = P<sub>útil</sub>/P<sub>total</sub> = E<sub>útil</sub>/E<sub>total</sub>. Em máquinas reais, 0 ≤ η < 1. Em cadeias de conversão, multiplique os rendimentos de cada etapa.</p></section>`,
    review: `<h2>Revisão · rendimento</h2><ul><li>η = P<sub>útil</sub>/P<sub>total</sub>.</li><li>Em porcentagem, multiplique por 100.</li><li>Perdas = potência total − potência útil.</li><li>Rendimento não pode ultrapassar 100%.</li><li>Rendimentos sucessivos se multiplicam.</li></ul><p><strong>Teste rápido:</strong> 800 W úteis de 1 000 W → 80%.</p>`,
    questions: [
      {question:'Um motor recebe 1 000 W e entrega 800 W úteis. Seu rendimento é:',options:['20%','80%','100%','125%','800%'],answer:1,explanation:'η = 800/1 000 = 0,80 = 80%. Os 200 W restantes são perdas, principalmente calor.'},
      {question:'Uma máquina recebe 500 J e perde 100 J. Seu rendimento é:',options:['20%','25%','80%','100%','400%'],answer:2,explanation:'A energia útil é 500 − 100 = 400 J. η = 400/500 = 0,80 = 80%.'},
      {question:'O rendimento de uma máquina real é sempre:',options:['Maior que 100%.','Igual a 100%.','Menor ou igual a 100%.','Nulo.','Igual à potência.'],answer:2,explanation:'As perdas impedem rendimento maior que 100%. Em máquinas reais, η < 1; o valor 100% só seria possível sem perdas.'},
      {question:'Duas etapas têm rendimentos de 50% e 80%. O rendimento global é:',options:['30%','40%','65%','80%','130%'],answer:1,explanation:'Os rendimentos se multiplicam: 0,50 × 0,80 = 0,40 = 40%. Cada etapa reduz a energia disponível.'},
      {question:'Potência e rendimento são conceitos diferentes porque:',options:['Potência mede a rapidez da energia; rendimento mede a fração útil.','Potência é sempre maior que 100%.','Rendimento é medido em watts.','Potência não depende do tempo.','Rendimento é a energia total.'],answer:0,explanation:'Potência é energia por tempo; rendimento é a razão entre a parte útil e a total. Uma máquina pode ser potente e pouco eficiente, ou o contrário.'}
    ]
  },
  'fisica::Energia, Potência e Rendimento::Eficiência Energética em Contexto': {
    intro: 'Eficiência energética vai além de fórmulas: envolve escolhas de equipamentos, hábitos, transporte e construção. Aprenda a comparar soluções pelo serviço prestado.',
    article: `
      <section id="servico"><h2>Eficiência pelo serviço</h2>
      <p>Eficiência energética é obter o mesmo serviço com menos energia. Uma lâmpada LED de 9 W pode iluminar tanto quanto uma incandescente de 60 W; a economia é de 51 W para a mesma função. O critério não é apenas a potência, mas o serviço útil entregue.</p>
      <p>Etiquetas de eficiência classificam aparelhos pelo consumo em condições padronizadas. Elas ajudam a comparar modelos, mas o consumo real depende do uso, da instalação e da manutenção.</p></section>
      <section id="contextos"><h2>Edificações, transporte e indústria</h2>
      <p>Em edificações, isolamento térmico, ventilação natural, iluminação eficiente e aquecimento solar reduzem a demanda. No transporte, motores mais eficientes, veículos mais leves, transporte coletivo e planejamento urbano diminuem o consumo por pessoa. Na indústria, recuperação de calor, motores de alto rendimento e automação reduzem perdas.</p>
      <p>A eficiência não substitui a discussão sobre a quantidade de energia demandada. Um aparelho eficiente usado em excesso ainda consome; por isso, eficiência e suficiência são complementares.</p></section>
      <section id="comparacao"><h2>Comparar alternativas</h2>
      <p>Para comparar, considere o serviço, o tempo de uso, a vida útil e o custo total. Uma lâmpada LED custa mais na compra, mas dura mais e consome menos. Um aparelho antigo pode parecer barato, mas consumir muito ao longo dos anos. A análise do ciclo de vida inclui fabricação, uso e descarte.</p>
      <div class="lesson-note"><strong>Eficiência e potência</strong><p>Um aparelho de maior potência pode ser mais eficiente se realizar mais serviço por unidade de energia. Não compare apenas os watts nominais; compare o serviço entregue e o consumo no uso real.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma lâmpada incandescente de 60 W é substituída por uma LED de 9 W com a mesma iluminação. Qual é a economia percentual?</h3><ol><li>Economia = 60 − 9 = 51 W.</li><li>Fração economizada = 51/60 = 0,85.</li><li>Em porcentagem: 85%.</li></ol><p>A LED consome 85% menos energia para o mesmo serviço. O cálculo considera a potência, não o tempo; a economia de energia será proporcional ao tempo de uso.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um aparelho de 2 000 W usado 1 h por dia consome quanto em 30 dias?</h3><ol><li>P = 2 kW; t = 1 h/dia.</li><li>Consumo diário = 2 kWh.</li><li>Em 30 dias = 60 kWh.</li></ol><p>O consumo mensal é 60 kWh. Substituir por um modelo de 1 000 W com o mesmo serviço reduziria à metade, se o tempo de uso fosse mantido.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Eficiência é serviço útil por energia consumida. Compare aparelhos pelo consumo real e pelo ciclo de vida, não só pela potência. Eficiência reduz a energia necessária, mas não elimina a necessidade de usar menos quando possível.</p></section>`,
    review: `<h2>Revisão · eficiência energética</h2><ul><li>Eficiência é obter o mesmo serviço com menos energia.</li><li>Etiquetas comparam consumo em condições padronizadas.</li><li>Edificações, transporte e indústria têm diferentes estratégias de eficiência.</li><li>Considere ciclo de vida, tempo de uso e serviço entregue.</li><li>Eficiência e suficiência são complementares.</li></ul><p><strong>Teste rápido:</strong> 60 W → 9 W economiza 85% para a mesma iluminação.</p>`,
    questions: [
      {question:'Uma lâmpada de 60 W é substituída por uma de 9 W com a mesma iluminação. A economia de potência é:',options:['9%','15%','51%','85%','91%'],answer:3,explanation:'A economia é 60 − 9 = 51 W. Em relação aos 60 W, 51/60 = 0,85 = 85%.'},
      {question:'Eficiência energética significa:',options:['Usar mais energia para o mesmo serviço.','Obter o mesmo serviço com menos energia.','Aumentar a potência dos aparelhos.','Eliminar todo o consumo.','Usar apenas fontes fósseis.'],answer:1,explanation:'Eficiência é a relação entre serviço útil e energia consumida. Um aparelho eficiente realiza a mesma função com menos energia.'},
      {question:'Para comparar dois aparelhos, é mais adequado considerar:',options:['Apenas a potência nominal.','A cor e o tamanho.','O consumo real, o serviço e o tempo de uso.','Apenas o preço de compra.','Apenas a marca.'],answer:2,explanation:'A comparação deve considerar o serviço entregue, o consumo no uso real, a vida útil e o custo total, não apenas um número isolado.'},
      {question:'Um aparelho de 2 000 W usado 1 h por dia consome, em 30 dias:',options:['2 kWh','30 kWh','60 kWh','600 kWh','2 000 kWh'],answer:2,explanation:'Consumo diário = 2 kW × 1 h = 2 kWh. Em 30 dias: 2 × 30 = 60 kWh.'},
      {question:'Eficiência e suficiência são complementares porque:',options:['A eficiência elimina a necessidade de consumir menos.','A eficiência reduz a energia por serviço, e a suficiência questiona a quantidade de serviço.','As duas significam a mesma coisa.','A suficiência aumenta o desperdício.','A eficiência só se aplica a lâmpadas.'],answer:1,explanation:'Eficiência melhora a conversão de energia em serviço; suficiência reduz a demanda desnecessária. As duas estratégias atuam em frentes diferentes.'}
    ]
  }
};
