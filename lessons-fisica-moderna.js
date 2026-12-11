// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaModerna = {
  'fisica::Física Moderna::Relatividade Restrita': {
    intro: 'A velocidades próximas da luz, tempo e espaço deixam de ser absolutos. Aprenda os postulados de Einstein, a dilatação do tempo e a contração do comprimento.',
    article: `
      <section id="postulados"><h2>Os postulados</h2>
      <p>A relatividade restrita, de 1905, parte de dois postulados: as leis da física são as mesmas em todos os referenciais inerciais e a velocidade da luz no vácuo é a mesma para todos os observadores, independentemente do movimento da fonte ou do observador.</p>
      <p>O segundo postulado contraria a intuição clássica de soma de velocidades. Se você corre em direção a um feixe de luz, não o vê mais rápido: a luz continua a 3,0 × 10⁸ m/s. Isso exige rever os conceitos de tempo e espaço.</p>
      <figure class="visual-block"><figcaption>Relatividade restrita</figcaption><p>c é a mesma para todos os inerciais</p><p>γ = 1 ÷ √(1 − v²/c²)</p><p>Dilatação do tempo: Δt = γ·Δt<sub>0</sub></p><p>Contração: L = L<sub>0</sub> ÷ γ</p></figure></section>
      <section id="tempo"><h2>Dilatação do tempo</h2>
      <p>Um relógio em movimento em relação a um observador parece andar mais devagar. Se Δt<sub>0</sub> é o tempo próprio, medido no referencial do relógio, o observador vê Δt = γ·Δt<sub>0</sub>, com γ = 1/√(1 − v²/c²).</p>
      <p>Para velocidades cotidianas, γ é praticamente 1 e o efeito é imperceptível. Para v = 0,8c, γ ≈ 1,67; para 0,99c, γ ≈ 7,1. À medida que v se aproxima de c, γ cresce sem limite.</p></section>
      <section id="comprimento"><h2>Contração do comprimento</h2>
      <p>Um objeto em movimento é medido como mais curto na direção do movimento: L = L<sub>0</sub>/γ, em que L<sub>0</sub> é o comprimento próprio. As dimensões perpendiculares ao movimento não mudam.</p>
      <p>A simultaneidade também é relativa: dois eventos simultâneos em um referencial podem não ser em outro. Tempo e espaço deixam de ser absolutos e passam a formar um espaço-tempo unificado.</p>
      <div class="lesson-note"><strong>Nada supera a luz</strong><p>Ao acelerar um corpo com massa, sua energia cresce e a velocidade se aproxima de c, mas nunca a alcança. A velocidade da luz é o limite para transporte de informação e matéria.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é o fator γ para v = 0,8c?</h3><ol><li>v/c = 0,8.</li><li>1 − v²/c² = 1 − 0,64 = 0,36.</li><li>γ = 1/√0,36 = 1/0,6 ≈ 1,67.</li></ol><p>Um intervalo de 1 s no referencial do corpo é medido como cerca de 1,67 s por um observador externo.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma nave de 100 m de comprimento próprio viaja a 0,8c. Qual é seu comprimento medido da Terra?</h3><ol><li>γ ≈ 1,67.</li><li>L = L<sub>0</sub>/γ.</li><li>L = 100/1,67 ≈ 60 m.</li></ol><p>A nave parece ter 60 m na direção do movimento. A contração é real no sentido de que medições de comprimento dependem do referencial.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>c é constante para todos os inerciais. γ = 1/√(1 − v²/c²). Tempo dilata: Δt = γΔt<sub>0</sub>. Comprimento contrai: L = L<sub>0</sub>/γ. Nada com massa atinge c.</p></section>`,
    review: `<h2>Revisão · relatividade restrita</h2><ul><li>Leis físicas iguais em referenciais inerciais.</li><li>c é a mesma para todos.</li><li>γ = 1/√(1 − v²/c²).</li><li>Dilatação do tempo e contração do comprimento.</li><li>Nenhuma massa atinge a velocidade da luz.</li></ul><p><strong>Teste rápido:</strong> v = 0,8c → γ ≈ 1,67.</p>`,
    questions: [
      {question:'Um dos postulados da relatividade restrita afirma que a velocidade da luz no vácuo:',options:['Depende do movimento da fonte.','É a mesma para todos os referenciais inerciais.','Só é constante para observadores em repouso.','Pode ser superada por naves rápidas.','Varia com a cor da luz.'],answer:1,explanation:'O segundo postulado estabelece que c é invariante para todos os observadores inerciais, independentemente do movimento da fonte.'},
      {question:'O fator de Lorentz para v = 0,8c é aproximadamente:',options:['1,0','1,25','1,67','2,5','5,0'],answer:2,explanation:'γ = 1/√(1 − 0,64) = 1/0,6 ≈ 1,67.'},
      {question:'A dilatação do tempo implica que um relógio em movimento, visto por um observador externo, anda:',options:['Mais rápido.','Mais devagar.','Igual.','Para trás.','Sem marcar horas.'],answer:1,explanation:'Δt = γΔt0, com γ maior que 1. O tempo medido pelo observador externo é maior, então o relógio parece mais lento.'},
      {question:'Uma nave de 100 m de comprimento próprio a 0,8c é medida por um observador externo com aproximadamente:',options:['40 m','60 m','100 m','167 m','250 m'],answer:1,explanation:'L = L0/γ = 100/1,67 ≈ 60 m. A contração ocorre na direção do movimento.'},
      {question:'Nenhum corpo com massa pode atingir a velocidade da luz porque:',options:['Falta tecnologia.','A energia necessária tende ao infinito quando v se aproxima de c.','A massa se torna negativa.','O tempo para.','A gravidade impede.'],answer:1,explanation:'A energia relativística cresce sem limite com γ. Acelerar uma massa até c exigiria energia infinita.'}
    ]
  },
  'fisica::Física Moderna::Equivalência Massa-Energia': {
    intro: 'Massa e energia são formas diferentes da mesma grandeza. Aprenda a equação E = mc², o defeito de massa e por que reações nucleares liberam tanta energia.',
    article: `
      <section id="equacao"><h2>A equação de Einstein</h2>
      <p>A relatividade estabelece que massa e energia são equivalentes, relacionadas por E = m·c². Como c² é enorme (9 × 10¹⁶ m²/s²), uma pequena massa corresponde a uma energia gigantesca.</p>
      <p>Um grama de massa equivale a 9 × 10¹³ J, energia comparável à de várias bombas convencionais. Um quilograma equivale a 9 × 10¹⁶ J, suficiente para abastecer uma cidade por muito tempo, se pudesse ser convertido integralmente.</p>
      <figure class="visual-block"><figcaption>Massa e energia</figcaption><p>E = m·c²</p><p>1 g ↔ 9 × 10¹³ J</p><p>Defeito de massa: Δm = m<sub>reagentes</sub> − m<sub>produtos</sub></p><p>Energia liberada: E = Δm·c²</p></figure></section>
      <section id="defeito"><h2>Defeito de massa</h2>
      <p>Em reações nucleares, a massa total dos produtos é ligeiramente menor que a dos reagentes. Essa diferença, o defeito de massa, aparece como energia liberada: E = Δm·c².</p>
      <p>Nas reações químicas, o defeito é minúsculo e a energia liberada vem de rearranjos eletrônicos. Nas nucleares, as forças envolvidas são muito mais intensas e a fração de massa convertida é maior.</p></section>
      <section id="sol"><h2>O Sol e as estrelas</h2>
      <p>O Sol produz energia pela fusão de hidrogênio em hélio. A cada segundo, cerca de 4 milhões de toneladas de massa se convertem em energia, mantendo a luminosidade solar.</p>
      <p>Mesmo assim, o Sol perde uma fração ínfima de sua massa total. A equivalência massa-energia explica por que estrelas podem brilhar por bilhões de anos.</p>
      <div class="lesson-note"><strong>Massa não desaparece</strong><p>Na conversão, a massa não “desaparece”: ela se transforma em energia, que se manifesta como radiação e calor. A energia total do sistema se conserva.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é a energia equivalente a 1 g de massa?</h3><ol><li>m = 1 × 10⁻³ kg.</li><li>E = m·c² = 1 × 10⁻³ × (3,0 × 10⁸)².</li><li>E = 9,0 × 10¹³ J.</li></ol><p>São 90 trilhões de joules. Por isso a energia nuclear é tão concentrada em comparação com combustíveis químicos.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Em uma reação nuclear, 0,002 kg de massa se converte em energia. Quanta energia é liberada?</h3><ol><li>E = Δm·c².</li><li>E = 0,002 × 9,0 × 10¹⁶.</li><li>E = 1,8 × 10¹⁴ J.</li></ol><p>São 1,8 × 10¹⁴ J. A pequena massa convertida gera energia equivalente à queima de milhares de toneladas de carvão.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>E = m·c². Massa e energia são equivalentes. Defeito de massa gera energia nas reações nucleares. O Sol brilha pela fusão de hidrogênio em hélio.</p></section>`,
    review: `<h2>Revisão · massa e energia</h2><ul><li>E = m·c².</li><li>1 g equivale a 9 × 10¹³ J.</li><li>Defeito de massa: Δm entre reagentes e produtos.</li><li>Energia liberada: E = Δm·c².</li><li>Sol: fusão de hidrogênio em hélio.</li></ul><p><strong>Teste rápido:</strong> 1 g → 9 × 10¹³ J.</p>`,
    questions: [
      {question:'A equação que relaciona massa e energia é:',options:['E = m·c','E = m·c²','E = m·c/2','E = m²·c','E = m/c²'],answer:1,explanation:'E = mc². Como c² é enorme, pequenas massas correspondem a grandes energias.'},
      {question:'A energia equivalente a 1 g de massa é aproximadamente:',options:['9 × 10⁹ J','9 × 10¹¹ J','9 × 10¹³ J','9 × 10¹⁵ J','9 × 10¹⁷ J'],answer:2,explanation:'E = 10⁻³ × 9 × 10¹⁶ = 9 × 10¹³ J.'},
      {question:'O defeito de massa em uma reação nuclear corresponde à:',options:['Massa ganha pelos produtos.','Diferença de massa convertida em energia.','Massa do nêutron.','Massa do elétron.','Massa perdida por atrito.'],answer:1,explanation:'A soma das massas dos produtos é menor que a dos reagentes. A diferença aparece como energia, E = Δmc².'},
      {question:'A energia do Sol é produzida principalmente por:',options:['Combustão química de hidrogênio.','Fusão de hidrogênio em hélio.','Fissão de urânio.','Decaimento radioativo do ferro.','Atrito entre camadas.'],answer:1,explanation:'No núcleo solar, prótons se fundem formando hélio, liberando energia conforme E = Δmc².'},
      {question:'Em uma reação nuclear que converte 0,002 kg em energia, a energia liberada é:',options:['1,8 × 10¹² J','1,8 × 10¹³ J','1,8 × 10¹⁴ J','1,8 × 10¹⁶ J','1,8 × 10¹⁷ J'],answer:2,explanation:'E = 0,002 × 9 × 10¹⁶ = 1,8 × 10¹⁴ J.'}
    ]
  },
  'fisica::Física Moderna::Modelo Atômico e Quantização': {
    intro: 'Os elétrons ocupam níveis de energia bem definidos. Aprenda a evolução dos modelos atômicos, a quantização de Bohr e o papel dos fótons nas transições.',
    article: `
      <section id="modelos"><h2>Evolução dos modelos</h2>
      <p>Thomson propôs o modelo do “pudim de passas”, com elétrons imersos em uma massa positiva. Rutherford, ao observar partículas alfa desviadas por uma folha de ouro, concluiu que a maior parte da massa e a carga positiva estão concentradas em um núcleo pequeno.</p>
      <p>O modelo de Rutherford tinha um problema: elétrons orbitando deveriam irradiar energia e cair no núcleo. Bohr resolveu isso propondo órbitas estacionárias, com energia quantizada.</p>
      <figure class="visual-block"><figcaption>Átomo de Bohr</figcaption><p>Elétrons em níveis de energia definidos</p><p>Transição: ΔE = h·f</p><p>h = 6,63 × 10⁻³⁴ J·s</p><p>Absorção: elétron sobe de nível</p><p>Emissão: elétron desce e libera fóton</p></figure></section>
      <section id="quantizacao"><h2>Quantização de energia</h2>
      <p>No modelo de Bohr, o elétron só pode ocupar determinados níveis de energia. Para passar de um nível a outro, absorve ou emite energia em quantidade bem definida: ΔE = h·f, em que h é a constante de Planck.</p>
      <p>Ao receber energia, o elétron sobe para um nível mais alto (excitação). Ao voltar, emite um fóton com energia igual à diferença entre os níveis. As cores das lâmpadas de descarga e dos fogos de artifício vêm dessas transições.</p></section>
      <section id="espectros"><h2>Espectros</h2>
      <p>Cada elemento tem um conjunto próprio de níveis de energia e, portanto, um espectro de linhas característico. Ao analisar a luz de uma estrela, os astrônomos identificam os elementos presentes pelas linhas de absorção.</p>
      <p>O modelo de Bohr funciona bem para o hidrogênio, mas não explica átomos mais complexos. A mecânica quântica posterior substituiu as órbitas por orbitais, regiões de probabilidade.</p>
      <div class="lesson-note"><strong>Energia é quantizada</strong><p>No mundo atômico, a energia não varia de forma contínua: ela é trocada em “pacotes”, os quanta. Essa ideia, proposta por Planck e aplicada por Einstein e Bohr, fundou a física quântica.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um fóton tem frequência 5,0 × 10¹⁴ Hz. Qual é sua energia?</h3><ol><li>E = h·f.</li><li>E = 6,63 × 10⁻³⁴ × 5,0 × 10¹⁴.</li><li>E ≈ 3,3 × 10⁻¹⁹ J.</li></ol><p>A energia é cerca de 3,3 × 10⁻¹⁹ J, equivalente a aproximadamente 2,1 eV. É a ordem de energia das transições eletrônicas no átomo.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que o espectro de um elemento é formado por linhas discretas?</h3><ol><li>Os níveis de energia do átomo são quantizados.</li><li>As transições ocorrem apenas entre níveis permitidos.</li><li>Cada transição corresponde a uma frequência específica.</li></ol><p>Cada linha do espectro é uma transição entre dois níveis. O conjunto de linhas identifica o elemento como uma “impressão digital” atômica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Thomson, Rutherford e Bohr marcaram a evolução dos modelos. Bohr: níveis quantizados e órbitas estacionárias. Transições emitem ou absorvem ΔE = hf. Cada elemento tem espectro característico.</p></section>`,
    review: `<h2>Revisão · modelo atômico</h2><ul><li>Thomson: pudim de passas.</li><li>Rutherford: núcleo pequeno e denso.</li><li>Bohr: níveis de energia quantizados.</li><li>ΔE = h·f.</li><li>Cada elemento tem espectro próprio.</li></ul><p><strong>Teste rápido:</strong> f = 5 × 10¹⁴ Hz → E ≈ 3,3 × 10⁻¹⁹ J.</p>`,
    questions: [
      {question:'O experimento de Rutherford com partículas alfa revelou que o átomo:',options:['É maciço e uniforme.','Tem um núcleo pequeno, denso e positivo.','Não tem núcleo.','É formado só por elétrons.','Tem carga negativa no centro.'],answer:1,explanation:'A maioria das partículas passava, mas algumas eram desviadas fortemente, indicando um núcleo pequeno e positivo.'},
      {question:'No modelo de Bohr, os elétrons:',options:['Podem ter qualquer energia.','Ocupam níveis de energia definidos.','Caem no núcleo rapidamente.','Não existem.','Giram em espirais.'],answer:1,explanation:'Bohr propôs órbitas estacionárias com energias quantizadas, evitando o colapso previsto pela eletrodinâmica clássica.'},
      {question:'A energia de um fóton é dada por:',options:['E = h/f','E = h·f','E = f/h','E = h·f²','E = h + f'],answer:1,explanation:'E = hf, com h = 6,63 × 10⁻³⁴ J·s. A energia cresce com a frequência.'},
      {question:'Um fóton de 5,0 × 10¹⁴ Hz tem energia de aproximadamente:',options:['3,3 × 10⁻²⁰ J','3,3 × 10⁻¹⁹ J','3,3 × 10⁻¹⁸ J','3,3 × 10⁻¹⁷ J','3,3 × 10⁻¹⁵ J'],answer:1,explanation:'E = 6,63 × 10⁻³⁴ × 5,0 × 10¹⁴ ≈ 3,3 × 10⁻¹⁹ J.'},
      {question:'A emissão de luz por um átomo ocorre quando o elétron:',options:['Sobe de nível, absorvendo energia.','Desce de nível, liberando energia.','Permanece no mesmo nível.','Se divide.','Perde massa.'],answer:1,explanation:'Ao descer para um nível de menor energia, o elétron emite um fóton com energia igual à diferença entre os níveis.'}
    ]
  },
  'fisica::Física Moderna::Efeito Fotoelétrico': {
    intro: 'Luz acima de certa frequência arranca elétrons de um metal, independentemente da intensidade. Aprenda a equação de Einstein e o conceito de função trabalho.',
    article: `
      <section id="fenomeno"><h2>O fenômeno</h2>
      <p>Quando luz incide sobre uma placa metálica, elétrons podem ser ejetados. Esse é o efeito fotoelétrico. Experimentalmente, observa-se que existe uma frequência mínima para que o efeito ocorra: abaixo dela, nenhum elétron é arrancado, por mais intensa que seja a luz.</p>
      <p>Acima da frequência mínima, a energia dos elétrons emitidos depende da frequência, e não da intensidade. A intensidade controla apenas o número de elétrons por segundo. Esses fatos não se explicam pela teoria ondulatória clássica.</p>
      <figure class="visual-block"><figcaption>Efeito fotoelétrico</figcaption><p>E<sub>fóton</sub> = h·f</p><p>h·f = φ + E<sub>c,máx</sub></p><p>φ: função trabalho do metal</p><p>Frequência de corte: φ = h·f<sub>0</sub></p></figure></section>
      <section id="einstein"><h2>A explicação de Einstein</h2>
      <p>Einstein propôs que a luz é formada por quanta de energia, os fótons, cada um com energia hf. Um fóton é absorvido por um único elétron, que precisa vencer a energia de ligação ao metal, a função trabalho φ.</p>
      <p>O excesso se torna energia cinética máxima: hf = φ + E<sub>c,máx</sub>. Se hf é menor que φ, o elétron não é arrancado, mesmo com muitos fótons. Por isso a frequência tem papel decisivo.</p></section>
      <section id="corte"><h2>Frequência de corte</h2>
      <p>A frequência de corte f<sub>0</sub> é a mínima que provoca o efeito: hf<sub>0</sub> = φ. Para o sódio, a função trabalho é cerca de 2,3 eV; para o potássio, 2,2 eV; para metais com ligação mais forte, φ é maior.</p>
      <p>O elétron-volt (eV) é uma unidade conveniente: 1 eV ≈ 1,6 × 10⁻¹⁹ J. A função trabalho costuma ser dada em eV, o que facilita comparar com a energia dos fótons.</p>
      <div class="lesson-note"><strong>Intensidade não aumenta a energia individual</strong><p>Luz mais intensa tem mais fótons, não fótons mais energéticos. Por isso aumentar a intensidade não permite arrancar elétrons se a frequência está abaixo do corte.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um metal tem função trabalho de 2,0 eV. Um fóton de 3,0 eV incide sobre ele. Qual é a energia cinética máxima do elétron emitido?</h3><ol><li>hf = φ + E<sub>c,máx</sub>.</li><li>3,0 = 2,0 + E<sub>c,máx</sub>.</li><li>E<sub>c,máx</sub> = 1,0 eV.</li></ol><p>O elétron sai com 1,0 eV de energia cinética. Se o fóton tivesse 1,5 eV, não haveria emissão.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Qual é a frequência de corte para um metal com φ = 2,0 eV?</h3><ol><li>φ = 2,0 × 1,6 × 10⁻¹⁹ = 3,2 × 10⁻¹⁹ J.</li><li>f<sub>0</sub> = φ/h = 3,2 × 10⁻¹⁹ ÷ 6,63 × 10⁻³⁴.</li><li>f<sub>0</sub> ≈ 4,8 × 10¹⁴ Hz.</li></ol><p>Essa frequência está na faixa do azul. Luz vermelha, de frequência menor, não arranca elétrons desse metal.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Luz é composta de fótons de energia hf. Efeito fotoelétrico: hf = φ + E<sub>c,máx</sub>. Existe frequência de corte, dada por φ = hf<sub>0</sub>. A intensidade altera o número de elétrons, não sua energia.</p></section>`,
    review: `<h2>Revisão · efeito fotoelétrico</h2><ul><li>Luz arranca elétrons acima de uma frequência mínima.</li><li>Fóton: E = hf.</li><li>hf = φ + E<sub>c,máx</sub>.</li><li>φ é a função trabalho.</li><li>1 eV ≈ 1,6 × 10⁻¹⁹ J.</li></ul><p><strong>Teste rápido:</strong> φ = 2 eV, fóton de 3 eV → E<sub>c</sub> = 1 eV.</p>`,
    questions: [
      {question:'No efeito fotoelétrico, elétrons são ejetados quando a luz tem:',options:['Qualquer frequência.','Frequência acima de um valor mínimo.','Intensidade suficientemente alta, independentemente da frequência.','Polarização circular.','Comprimento de onda muito longo.'],answer:1,explanation:'Existe uma frequência de corte. Abaixo dela, nem luz muito intensa arranca elétrons.'},
      {question:'A equação de Einstein para o efeito fotoelétrico é:',options:['hf = φ − Ec','hf = φ + Ec,max','hf = φ·Ec','Ec = hf + φ','φ = hf + Ec'],answer:1,explanation:'A energia do fóton se divide entre vencer a função trabalho e fornecer energia cinética ao elétron.'},
      {question:'Um metal tem φ = 2,0 eV e recebe fótons de 3,0 eV. A energia cinética máxima é:',options:['0,5 eV','1,0 eV','2,0 eV','3,0 eV','5,0 eV'],answer:1,explanation:'Ec,max = hf − φ = 3,0 − 2,0 = 1,0 eV.'},
      {question:'Aumentar a intensidade da luz, mantendo a frequência acima do corte, faz:',options:['A energia de cada elétron aumentar.','O número de elétrons emitidos aumentar.','A frequência de corte diminuir.','O efeito cessar.','A função trabalho aumentar.'],answer:1,explanation:'Mais intensidade significa mais fótons por segundo. Isso aumenta a quantidade de elétrons, mas não a energia individual.'},
      {question:'A função trabalho de um metal é:',options:['A energia cinética máxima.','A energia mínima para arrancar um elétron do metal.','A frequência da luz.','A carga do elétron.','A constante de Planck.'],answer:1,explanation:'φ é a energia de ligação do elétron ao metal. O fóton precisa ter energia pelo menos igual a φ para provocar emissão.'}
    ]
  },
  'fisica::Física Moderna::Dualidade Onda-Partícula': {
    intro: 'A luz e a matéria apresentam comportamento ondulatório e corpuscular, dependendo do experimento. Aprenda o comprimento de onda de de Broglie e o princípio da complementaridade.',
    article: `
      <section id="luz"><h2>A luz: onda e partícula</h2>
      <p>Fenômenos como interferência e difração mostram que a luz se comporta como onda. Já o efeito fotoelétrico e o efeito Compton mostram que ela troca energia em pacotes, como partículas.</p>
      <p>A dualidade não significa que a luz “escolhe” ser uma coisa ou outra: os dois modelos são complementares. O experimento determina qual descrição é adequada para explicar o resultado observado.</p>
      <figure class="visual-block"><figcaption>Dualidade</figcaption><p>Luz: onda e fóton</p><p>de Broglie: λ = h ÷ p</p><p>p = m·v</p><p>Elétrons produzem padrões de interferência</p></figure></section>
      <section id="materia"><h2>A matéria também é onda</h2>
      <p>De Broglie propôs que toda partícula com momento p tem um comprimento de onda associado: λ = h/p = h/(m·v). Quanto maior a massa ou a velocidade, menor o comprimento de onda.</p>
      <p>Para objetos cotidianos, λ é absurdamente pequeno e o comportamento ondulatório é indetectável. Para elétrons, λ é da ordem de nanômetros, comparável ao espaçamento atômico, o que permite difração e interferência.</p></section>
      <section id="experimentos"><h2>Evidências experimentais</h2>
      <p>Experimentos com elétrons passando por duas fendas produzem padrões de interferência, confirmando a natureza ondulatória da matéria. Ao mesmo tempo, cada elétron é detectado como um ponto no anteparo, revelando o aspecto corpuscular.</p>
      <p>Essa dualidade é usada em microscópios eletrônicos, que aproveitam o pequeno comprimento de onda dos elétrons para obter resolução muito maior que a da luz visível.</p>
      <div class="lesson-note"><strong>Complementaridade</strong><p>Não se observa onda e partícula simultaneamente no mesmo experimento. Aspectos ondulatórios e corpusculares são complementares: cada arranjo experimental revela um deles.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é o comprimento de onda de um elétron (m = 9,1 × 10⁻³¹ kg) a 1,0 × 10⁶ m/s?</h3><ol><li>p = m·v = 9,1 × 10⁻³¹ × 1,0 × 10⁶ = 9,1 × 10⁻²⁵ kg·m/s.</li><li>λ = h/p = 6,63 × 10⁻³⁴ ÷ 9,1 × 10⁻²⁵.</li><li>λ ≈ 7,3 × 10⁻¹⁰ m.</li></ol><p>O comprimento de onda é cerca de 0,73 nm, comparável a distâncias atômicas, o que permite difração em cristais.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que uma bola de futebol não apresenta comportamento ondulatório perceptível?</h3><ol><li>A massa é grande, cerca de 0,4 kg.</li><li>O momento é grande e λ = h/p é minúsculo.</li><li>O comprimento de onda fica muito menor que qualquer obstáculo disponível.</li></ol><p>Com λ extremamente pequeno, os efeitos de difração são indetectáveis. A dualidade existe, mas é irrelevante na escala macroscópica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Luz e matéria têm aspectos ondulatório e corpuscular. λ = h/(mv). Quanto maior a massa, menor o comprimento de onda. Elétrons difratam como ondas. Os aspectos são complementares.</p></section>`,
    review: `<h2>Revisão · dualidade</h2><ul><li>Luz: onda e fóton.</li><li>de Broglie: λ = h/(mv).</li><li>Elétrons produzem interferência.</li><li>Objetos macroscópicos têm λ desprezível.</li><li>Ondas e partículas são complementares.</li></ul><p><strong>Teste rápido:</strong> elétron a 10⁶ m/s → λ ≈ 0,73 nm.</p>`,
    questions: [
      {question:'O comprimento de onda de de Broglie é dado por:',options:['λ = h·p','λ = h/p','λ = p/h','λ = h·p²','λ = m·v/h'],answer:1,explanation:'λ = h/p = h/(mv). Partículas com maior momento têm comprimento de onda menor.'},
      {question:'A difração de elétrons por um cristal evidencia que a matéria:',options:['É sempre corpuscular.','Tem comportamento ondulatório.','Não tem massa.','Viaja à velocidade da luz.','É indivisível.'],answer:1,explanation:'A formação de padrões de difração é característica de ondas. Elétrons exibem esse comportamento em escala adequada.'},
      {question:'O comprimento de onda de uma bola de futebol em movimento é:',options:['Da ordem de metros.','Da ordem de nanômetros.','Extremamente pequeno, praticamente indetectável.','Igual ao da luz.','Zero.'],answer:2,explanation:'λ = h/(mv) é muito pequeno para massas macroscópicas, tornando os efeitos ondulatórios inobserváveis.'},
      {question:'Um elétron a 1,0 × 10⁶ m/s tem comprimento de onda de aproximadamente:',options:['7,3 × 10⁻¹² m','7,3 × 10⁻¹⁰ m','7,3 × 10⁻⁸ m','7,3 × 10⁻⁶ m','7,3 × 10⁻⁴ m'],answer:1,explanation:'λ = 6,63 × 10⁻³⁴/(9,1 × 10⁻³¹ × 10⁶) ≈ 7,3 × 10⁻¹⁰ m, ou 0,73 nm.'},
      {question:'A complementaridade, na dualidade onda-partícula, significa que:',options:['A luz é apenas onda.','Os aspectos ondulatório e corpuscular não aparecem simultaneamente no mesmo experimento.','A matéria não tem massa.','A luz viaja mais rápido que c.','As ondas são partículas.'],answer:1,explanation:'Cada arranjo experimental revela um aspecto. Ondas e partículas são descrições complementares de uma mesma realidade quântica.'}
    ]
  },
  'fisica::Física Moderna::Radioatividade': {
    intro: 'Núcleos instáveis emitem radiação e se transformam. Aprenda os tipos de decaimento, a meia-vida e como a radioatividade é usada na medicina e na datação.',
    article: `
      <section id="emissoes"><h2>Tipos de radiação</h2>
      <p>A radiação alfa é formada por núcleos de hélio (2 prótons e 2 nêutrons), tem alto poder ionizante e baixo poder de penetração: é barrada por uma folha de papel. A radiação beta consiste em elétrons (ou pósitrons) emitidos pelo núcleo, com poder de penetração médio.</p>
      <p>A radiação gama é eletromagnética, de alta energia, sem carga e sem massa. Penetra mais profundamente e exige blindagem de chumbo ou concreto. Cada tipo altera o núcleo de forma diferente.</p>
      <figure class="visual-block"><figcaption>Radioatividade</figcaption><p>Alfa: núcleo de hélio</p><p>Beta: elétron ou pósitron</p><p>Gama: fóton de alta energia</p><p>Meia-vida: N = N<sub>0</sub> ÷ 2<sup>n</sup></p><p>n = t ÷ T<sub>1/2</sub></p></figure></section>
      <section id="decaimento"><h2>Decaimento</h2>
      <p>No decaimento alfa, o núcleo perde 2 prótons e 2 nêutrons: o número atômico diminui 2 e o número de massa diminui 4. No beta menos, um nêutron se transforma em próton, emitindo elétron e antineutrino: o número atômico aumenta 1.</p>
      <p>A emissão gama geralmente acompanha outros decaimentos, pois o núcleo excitado libera energia sem mudar a composição. As leis de conservação de carga e de número de massa guiam o balanceamento das equações nucleares.</p></section>
      <section id="meia-vida"><h2>Meia-vida</h2>
      <p>A meia-vida T<sub>1/2</sub> é o tempo necessário para que metade dos núcleos de uma amostra decaia. Após n meias-vidas, resta N = N<sub>0</sub>/2<sup>n</sup>, com n = t/T<sub>1/2</sub>. O decaimento é exponencial.</p>
      <p>Cada isótopo tem sua meia-vida: o carbono-14 tem cerca de 5 730 anos, o urânio-238, 4,5 bilhões de anos, e o iodo-131, 8 dias. Essa propriedade permite datação e aplicações médicas.</p>
      <div class="lesson-note"><strong>Meia-vida não é vida média</strong><p>Meia-vida é o tempo para metade da amostra decair. Não significa que todos os núcleos durem esse tempo: o decaimento é probabilístico e individual.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma amostra de 80 mg de iodo-131 (T<sub>1/2</sub> = 8 dias) é guardada por 24 dias. Quanto resta?</h3><ol><li>n = 24/8 = 3 meias-vidas.</li><li>N = 80 ÷ 2³.</li><li>N = 80 ÷ 8 = 10 mg.</li></ol><p>Restam 10 mg. A cada 8 dias, a quantidade cai à metade: 40 mg, 20 mg e 10 mg.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um núcleo de urânio-238 emite uma partícula alfa. Qual é o novo número de massa e o novo número atômico?</h3><ol><li>Alfa: perde 4 unidades de massa e 2 de número atômico.</li><li>238 − 4 = 234.</li><li>92 − 2 = 90.</li></ol><p>O núcleo resultante é tório-234, com 90 prótons. A conservação de carga e de massa é respeitada.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Alfa: núcleo de hélio; beta: elétron; gama: fóton. Alfa reduz Z em 2 e A em 4; beta menos aumenta Z em 1. N = N<sub>0</sub>/2<sup>n</sup>, com n = t/T<sub>1/2</sub>.</p></section>`,
    review: `<h2>Revisão · radioatividade</h2><ul><li>Alfa: pouco penetrante, muito ionizante.</li><li>Beta: elétron nuclear.</li><li>Gama: radiação eletromagnética.</li><li>Meia-vida: metade da amostra decai.</li><li>N = N<sub>0</sub>/2<sup>n</sup>.</li></ul><p><strong>Teste rápido:</strong> 80 mg após 3 meias-vidas → 10 mg.</p>`,
    questions: [
      {question:'A radiação alfa é constituída por:',options:['Elétrons.','Núcleos de hélio.','Fótons.','Prótons isolados.','Nêutrons isolados.'],answer:1,explanation:'A partícula alfa é um núcleo de hélio, com 2 prótons e 2 nêutrons. É pouco penetrante e muito ionizante.'},
      {question:'No decaimento beta menos, o número atômico do núcleo:',options:['Diminui 2.','Diminui 1.','Permanece igual.','Aumenta 1.','Aumenta 4.'],answer:3,explanation:'Um nêutron se transforma em próton, emitindo elétron e antineutrino. O número de prótons aumenta 1.'},
      {question:'Uma amostra de 80 mg de iodo-131 (T1/2 = 8 dias) após 24 dias terá:',options:['40 mg','20 mg','10 mg','5 mg','0 mg'],answer:2,explanation:'24 dias = 3 meias-vidas. N = 80/2³ = 80/8 = 10 mg.'},
      {question:'A radiação gama é:',options:['Um núcleo de hélio.','Um elétron.','Radiação eletromagnética de alta energia.','Um próton.','Um neutrino.'],answer:2,explanation:'Gama é radiação eletromagnética, sem massa e sem carga, com alto poder de penetração.'},
      {question:'A meia-vida de um isótopo é o tempo necessário para:',options:['Toda a amostra decair.','Metade dos núcleos da amostra decair.','O núcleo ficar estável.','A massa dobrar.','A radiação cessar completamente.'],answer:1,explanation:'Por definição, em uma meia-vida a quantidade de núcleos radioativos se reduz à metade. O processo continua depois disso.'}
    ]
  },
  'fisica::Física Moderna::Fissão e Fusão Nuclear': {
    intro: 'Fissão divide núcleos pesados; fusão une núcleos leves. Ambas liberam energia pelo defeito de massa. Aprenda os processos, as reações em cadeia e as aplicações.',
    article: `
      <section id="fissao"><h2>Fissão nuclear</h2>
      <p>Na fissão, um núcleo pesado, como o urânio-235, absorve um nêutron e se divide em núcleos menores, liberando energia e mais nêutrons. Cada evento libera cerca de 200 MeV, muito mais que qualquer reação química.</p>
      <p>Os nêutrons liberados podem provocar novas fissões, gerando uma reação em cadeia. Em um reator, o processo é controlado por barras absorvedoras e moderadores; em uma bomba, ocorre de forma descontrolada.</p>
      <figure class="visual-block"><figcaption>Fissão e fusão</figcaption><p>Fissão: núcleo pesado se divide</p><p>Fusão: núcleos leves se unem</p><p>Energia: E = Δm·c²</p><p>Fissão do U-235: cerca de 200 MeV</p><p>Fusão no Sol: hidrogênio em hélio</p></figure></section>
      <section id="fusao"><h2>Fusão nuclear</h2>
      <p>Na fusão, núcleos leves se unem formando um núcleo mais estável, com liberação de energia. No Sol, prótons se fundem em hélio por meio de uma cadeia de reações, convertendo massa em energia.</p>
      <p>A fusão libera mais energia por unidade de massa que a fissão, mas exige temperaturas altíssimas para vencer a repulsão elétrica entre núcleos. Reatores de fusão controlada ainda são um desafio tecnológico.</p></section>
      <section id="energia"><h2>De onde vem a energia</h2>
      <p>Núcleos intermediários são mais estáveis: a energia de ligação por núcleon é máxima em torno do ferro. Dividir núcleos muito pesados ou unir núcleos muito leves aumenta a estabilidade e libera energia.</p>
      <p>A energia liberada corresponde ao defeito de massa: a massa dos produtos é menor que a dos reagentes, e a diferença aparece como energia cinética e radiação, conforme E = Δm·c².</p>
      <div class="lesson-note"><strong>Fissão e fusão não são opostas em tudo</strong><p>Ambas liberam energia, mas em sentidos opostos da tabela periódica: a fissão parte de núcleos pesados; a fusão, de leves. As duas buscam maior estabilidade nuclear.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que a fissão do urânio-235 libera energia?</h3><ol><li>O núcleo de urânio é muito pesado e pouco estável.</li><li>Ao se dividir, forma núcleos com maior energia de ligação por núcleon.</li><li>A massa total dos produtos é menor que a inicial.</li></ol><p>A diferença de massa se converte em energia, cerca de 200 MeV por núcleo fissionado — suficiente para aquecer água e gerar vapor em usinas.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que a fusão é difícil de reproduzir na Terra?</h3><ol><li>Núcleos positivos se repelem eletricamente.</li><li>É preciso alta temperatura e pressão para aproximá-los.</li><li>O plasma precisa ser confinado sem tocar as paredes.</li></ol><p>No Sol, a gravidade fornece confinamento. Na Terra, usam-se campos magnéticos ou lasers, mas manter a reação estável por tempo suficiente ainda é desafiador.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Fissão: núcleo pesado se divide e libera nêutrons, permitindo reação em cadeia. Fusão: núcleos leves se unem, como no Sol. Ambas liberam energia pelo defeito de massa, E = Δmc².</p></section>`,
    review: `<h2>Revisão · fissão e fusão</h2><ul><li>Fissão: U-235 absorve nêutron e se divide.</li><li>Reação em cadeia libera mais nêutrons.</li><li>Fusão: núcleos leves se unem.</li><li>Sol: fusão de hidrogênio em hélio.</li><li>Energia vem do defeito de massa.</li></ul><p><strong>Teste rápido:</strong> fissão do U-235 libera cerca de 200 MeV.</p>`,
    questions: [
      {question:'Na fissão nuclear, um núcleo pesado:',options:['Se une a outro.','Se divide, liberando energia e nêutrons.','Emite apenas luz.','Perde elétrons.','Torna-se mais pesado.'],answer:1,explanation:'A fissão divide o núcleo em fragmentos menores, liberando energia e nêutrons que podem propagar a reação.'},
      {question:'A fusão nuclear ocorre quando:',options:['Núcleos pesados se dividem.','Núcleos leves se unem formando um mais estável.','Elétrons se combinam.','Átomos perdem massa.','Nêutrons são absorvidos sem reação.'],answer:1,explanation:'Na fusão, núcleos leves se unem. É o processo que alimenta o Sol e as estrelas.'},
      {question:'A energia liberada em fissão e fusão vem:',options:['Da quebra de ligações químicas.','Do defeito de massa, conforme E = Δmc².','Do atrito nuclear.','Da emissão de elétrons.','Da gravidade apenas.'],answer:1,explanation:'A massa dos produtos é menor que a dos reagentes. A diferença se converte em energia segundo E = Δmc².'},
      {question:'Em um reator nuclear, a reação em cadeia é controlada por:',options:['Aumento da temperatura apenas.','Barras absorvedoras de nêutrons e moderadores.','Ímãs permanentes.','Filtros de luz.','Adição de elétrons.'],answer:1,explanation:'Barras de controle absorvem nêutrons, regulando o número de fissões. Moderadores reduzem a velocidade dos nêutrons.'},
      {question:'A fusão controlada na Terra é difícil porque:',options:['Libera pouca energia.','Os núcleos se repelem e exigem temperaturas altíssimas.','Não há hidrogênio disponível.','Produz apenas radiação gama.','Não pode ocorrer em laboratório.'],answer:1,explanation:'A repulsão elétrica entre núcleos exige temperaturas e pressões extremas para que a fusão ocorra de forma sustentada.'}
    ]
  }
};
