// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaGases = {
  'quimica::Estequiometria, Gases e Soluções::Variáveis de Estado': {
    intro: 'Pressão, volume, temperatura e quantidade de matéria descrevem o estado de um gás. Entender cada variável é o alicerce de toda a química de gases.',
    article: `
      <section id="variaveis"><h2>As variáveis de estado</h2>
      <p>O estado de um gás ideal é definido por pressão (P), volume (V), temperatura (T) e quantidade de matéria (n). Alterar uma delas provoca mudanças nas demais.</p>
      <p>Essas variáveis não são independentes: a equação de estado dos gases relaciona todas elas, de modo que conhecer três permite determinar a quarta.</p>
      <p>Em problemas de química, a massa costuma ser convertida em mols, e a temperatura sempre se expressa em kelvin, nunca em Celsius.</p>
      <figure class="visual-block"><figcaption>Variáveis</figcaption><p>P: pressão (atm, mmHg, Pa)</p><p>V: volume (L, mL)</p><p>T: temperatura (K)</p><p>n: quantidade de matéria (mol)</p></figure></section>
      <section id="pressao"><h2>Pressão</h2>
      <p>Pressão é a força exercida por unidade de área. No SI, mede-se em pascal (Pa). Outras unidades comuns: atmosfera (1 atm = 101 325 Pa), milímetros de mercúrio (760 mmHg) e bar.</p>
      <p>O valor 1 atm corresponde a 760 mmHg, definidos pela coluna de mercúrio de 760 mm em um barômetro ao nível do mar.</p>
      <p>Em uma mistura gasosa, a pressão total é a soma das pressões parciais de cada componente, conforme Dalton.</p>
      <div class="lesson-note"><strong>Conversões frequentes</strong><p>1 atm = 760 mmHg ≈ 1,013 × 10⁵ Pa = 1,013 bar. Em problemas com R = 0,082, use pressão em atm e volume em litros.</p></div></section>
      <section id="temperatura"><h2>Temperatura absoluta</h2>
      <p>A temperatura mede a energia cinética média das partículas. Na escala absoluta (kelvin), o zero corresponde ao limite teórico de ausência de movimento térmico.</p>
      <p>A conversão é T(K) = t(°C) + 273,15. Assim, 0 °C = 273 K; 25 °C = 298 K; 100 °C = 373 K; −73 °C = 200 K.</p>
      <p>Usar Celsius nas fórmulas dos gases é erro grave: a proporcionalidade exige uma escala com zero absoluto.</p></section>
      <section id="aplicacao"><h2>Convertendo dados</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um gás está a 27 °C e 1520 mmHg, ocupando 2 L. Converta os dados para o sistema usado com R = 0,082 atm·L/(mol·K).</h3><ol><li>T = 27 + 273 = 300 K.</li><li>P = 1520/760 = 2 atm.</li><li>V = 2 L, já adequado.</li><li>Com esses valores, n = PV/RT = (2 × 2)/(0,082 × 300) ≈ 0,163 mol.</li></ol><p>Converter antes de calcular evita resultados absurdos. Se a pressão fosse mantida em mmHg, o valor de n sairia cerca de 760 vezes maior.</p></div>
      <p>Em laboratório, medidores de pressão e termômetros calibrados garantem a confiabilidade desses dados, que alimentam desde cálculos estequiométricos até controle de reatores.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>P em atm (ou Pa), V em L, T em K, n em mol. 1 atm = 760 mmHg = 1,013 × 10⁵ Pa. T(K) = °C + 273. Converta antes de aplicar fórmulas.</p></section>`,
    review: `<h2>Revisão · variáveis de estado</h2><ul><li>P, V, T e n descrevem o gás.</li><li>1 atm = 760 mmHg.</li><li>T sempre em kelvin.</li><li>T(K) = t(°C) + 273.</li><li>R = 0,082 usa atm, L e K.</li></ul><p><strong>Teste rápido:</strong> 27 °C = 300 K; 1520 mmHg = 2 atm.</p>`,
    questions: [
      {question:'A temperatura usada nas leis dos gases deve ser expressa em:',options:['Celsius','Fahrenheit','kelvin','rankine','qualquer escala'],answer:2,explanation:'As leis exigem escala absoluta, pois a proporcionalidade parte do zero absoluto.'},
      {question:'1 atm equivale a:',options:['100 mmHg','700 mmHg','760 mmHg','1000 mmHg','1 mmHg'],answer:2,explanation:'A pressão de 1 atm corresponde à coluna de 760 mm de mercúrio.'},
      {question:'25 °C correspondem a aproximadamente:',options:['25 K','248 K','273 K','298 K','373 K'],answer:3,explanation:'298 K = 25 + 273.'},
      {question:'A pressão de um gás pode ser expressa em:',options:['mol','litros','pascal','kelvin','gramas'],answer:2,explanation:'Pressão é força por área; pascal é a unidade do SI.'},
      {question:'A quantidade de matéria de um gás é medida em:',options:['gramas','litros','mol','atm','kelvin'],answer:2,explanation:'n representa o número de mols da amostra gasosa.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Transformações Gasosas': {
    intro: 'Isotérmica, isobárica e isocórica: cada transformação mantém uma variável constante e revela uma relação entre as outras.',
    article: `
      <section id="isotermica"><h2>Transformação isotérmica</h2>
      <p>Na isotérmica, a temperatura permanece constante e vale a lei de Boyle: P₁V₁ = P₂V₂. Pressão e volume são inversamente proporcionais.</p>
      <p>Comprimir um gás a temperatura constante reduz o volume na mesma proporção em que a pressão aumenta. Dobrar a pressão reduz o volume à metade.</p>
      <p>O gráfico P versus V é uma hipérbole. Em nível microscópico, as moléculas mantêm a mesma energia cinética média, mas colidem com as paredes com mais frequência quando o volume é menor.</p>
      <figure class="visual-block"><figcaption>Três transformações</figcaption><p>Isotérmica: P₁V₁ = P₂V₂</p><p>Isobárica: V₁/T₁ = V₂/T₂</p><p>Isocórica: P₁/T₁ = P₂/T₂</p><p>Temperatura sempre em kelvin</p></figure></section>
      <section id="isobarica"><h2>Transformação isobárica</h2>
      <p>Na isobárica, a pressão é constante e vale a lei de Charles: V₁/T₁ = V₂/T₂. Volume e temperatura absoluta são diretamente proporcionais.</p>
      <p>Aquecer um gás a pressão constante aumenta seu volume. De 300 K para 600 K, o volume dobra, se a pressão não mudar.</p>
      <p>É o que ocorre com um balão de ar quente: o ar aquecido se expande, diminui sua densidade e o balão sobe. Também explica por que pneus "incham" em dias quentes.</p>
      <div class="lesson-note"><strong>Cuidado com o zero</strong><p>A proporcionalidade só vale em kelvin. Usar Celsius gera resultados sem sentido, como volume negativo ao extrapolar temperaturas baixas.</p></div></section>
      <section id="isocorica"><h2>Transformação isocórica</h2>
      <p>Na isocórica (ou isométrica), o volume é constante e vale a lei de Gay-Lussac: P₁/T₁ = P₂/T₂. Pressão e temperatura absoluta são diretamente proporcionais.</p>
      <p>Um recipiente rígido aquecido tem aumento de pressão proporcional à temperatura. De 300 K para 450 K, a pressão sobe 50%.</p>
      <p>É a razão de nunca aquecer lata de aerossol: o volume é fixo, e o aumento de pressão pode provocar ruptura. O mesmo risco existe em botijões expostos ao sol.</p></section>
      <section id="aplicacao"><h2>Resolvendo transformações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um gás ocupa 4 L a 1 atm e 300 K. Qual o volume a 2 atm e 600 K?</h3><ol><li>Use a lei combinada: P₁V₁/T₁ = P₂V₂/T₂.</li><li>1 × 4 / 300 = 2 × V₂ / 600.</li><li>0,01333 = 2V₂/600 → V₂ = 4 L.</li><li>O volume permanece 4 L.</li></ol><p>A pressão dobrou e a temperatura também, então os efeitos se cancelam. Aplicar as leis separadamente também funciona, desde que se use kelvin em cada etapa.</p></div>
      <p>Esses cálculos são usados no projeto de cilindros, na previsão de comportamento de gases em processos industriais e no estudo da atmosfera.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Isotérmica: PV constante. Isobárica: V/T constante. Isocórica: P/T constante. Combinada: P₁V₁/T₁ = P₂V₂/T₂, sempre em kelvin.</p></section>`,
    review: `<h2>Revisão · transformações</h2><ul><li>Isotérmica: P₁V₁ = P₂V₂.</li><li>Isobárica: V₁/T₁ = V₂/T₂.</li><li>Isocórica: P₁/T₁ = P₂/T₂.</li><li>Combinada: P₁V₁/T₁ = P₂V₂/T₂.</li><li>Temperatura em kelvin sempre.</li></ul><p><strong>Teste rápido:</strong> 4 L a 1 atm e 300 K; 2 atm e 600 K → 4 L.</p>`,
    questions: [
      {question:'Na transformação isotérmica, pressão e volume são:',options:['diretamente proporcionais','inversamente proporcionais','constantes','iguais','independentes'],answer:1,explanation:'A lei de Boyle mostra produto constante: dobrar a pressão reduz o volume à metade.'},
      {question:'A lei de Charles relaciona, a pressão constante:',options:['P e V','V e T','P e T','n e P','V e massa'],answer:1,explanation:'A pressão constante, volume e temperatura absoluta são diretamente proporcionais.'},
      {question:'Em um recipiente rígido aquecido, ocorre transformação:',options:['isotérmica','isobárica','isocórica','adiabática','reversível'],answer:2,explanation:'O volume é constante, então pressão e temperatura variam proporcionalmente.'},
      {question:'Um gás a 300 K é aquecido a 600 K a pressão constante. Seu volume:',options:['dobra','cai à metade','não muda','triplica','quadruplica'],answer:0,explanation:'V/T constante: dobrando T em kelvin, o volume dobra.'},
      {question:'Aquecer uma lata de aerossol é perigoso porque:',options:['o volume aumenta muito','a pressão cresce com o volume fixo','o gás se liquefaz','a temperatura cai','a massa aumenta'],answer:1,explanation:'Com volume constante, o aumento de temperatura eleva a pressão e pode romper o recipiente.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Equação Geral dos Gases': {
    intro: 'A equação geral reúne as três leis parciais em uma só relação. É o atalho para resolver problemas em que nada permanece constante.',
    article: `
      <section id="equacao"><h2>A equação geral</h2>
      <p>A equação geral dos gases ideais reúne Boyle, Charles e Gay-Lussac: P₁V₁/T₁ = P₂V₂/T₂. Vale para uma quantidade fixa de gás, quando apenas P, V e T variam.</p>
      <p>Se uma variável é constante, a equação se reduz a uma das leis parciais. Isso mostra que as três leis são casos particulares de um mesmo modelo.</p>
      <p>A equação também permite comparar estados sem conhecer a quantidade de matéria, o que simplifica muitos exercícios.</p>
      <figure class="visual-block"><figcaption>Da geral à de Clapeyron</figcaption><p>P₁V₁/T₁ = P₂V₂/T₂</p><p>Com n constante: PV/T = constante</p><p>PV = nRT</p><p>R = 0,082 atm·L/(mol·K)</p></figure></section>
      <section id="aplicacao"><h2>Resolvendo com a geral</h2>
      <p>Identifique os dois estados, liste os valores conhecidos, converta as unidades e isole a incógnita. A temperatura sempre em kelvin.</p>
      <p>Exemplo: 2 L a 300 K e 1 atm passam a 4 L e 600 K. Então P₂ = P₁V₁T₂/(T₁V₂) = 1 × 2 × 600/(300 × 4) = 1 atm.</p>
      <p>Quando o volume dobra e a temperatura também, a pressão se mantém — os efeitos se compensam, como na transformação combinada.</p>
      <div class="lesson-note"><strong>Quantidade fixa</strong><p>A equação geral pressupõe que não entra nem sai gás. Se houver adição ou vazamento, é preciso usar PV = nRT em cada estado e comparar as quantidades.</p></div></section>
      <section id="comparacao"><h2>Casos típicos de prova</h2>
      <p>Gás comprimido em seringa com abertura bloqueada: volume diminui, pressão aumenta e a temperatura pode subir — a combinação exige a equação geral.</p>
      <p>Balão que sobe na atmosfera: a pressão externa cai e a temperatura também, mas o volume aumenta ou diminui conforme a intensidade de cada efeito.</p>
      <p>Pneu aquecido em movimento: volume praticamente constante, então a pressão cresce proporcionalmente à temperatura absoluta.</p></section>
      <section id="exemplo"><h2>Um cálculo completo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um gás ocupa 500 mL a 27 °C e 2 atm. Qual a pressão quando o volume passa a 250 mL a −73 °C?</h3><ol><li>T₁ = 27 + 273 = 300 K; T₂ = −73 + 273 = 200 K.</li><li>V₁ = 0,5 L; V₂ = 0,25 L.</li><li>P₂ = P₁V₁T₂/(T₁V₂) = 2 × 0,5 × 200/(300 × 0,25).</li><li>P₂ = 200/75 ≈ 2,67 atm.</li></ol><p>O volume caiu à metade, o que tenderia a dobrar a pressão, mas a temperatura caiu, reduzindo esse efeito. O resultado final é 2,67 atm, e não 4 atm.</p></div>
      <p>Em processos industriais, a equação geral orienta o ajuste de compressores e o controle de reatores onde a temperatura varia durante a operação.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>P₁V₁/T₁ = P₂V₂/T₂ para massa fixa. Converta T para kelvin e unidades de P e V de forma coerente. Se n muda, use PV = nRT.</p></section>`,
    review: `<h2>Revisão · equação geral</h2><ul><li>P₁V₁/T₁ = P₂V₂/T₂.</li><li>Vale para quantidade fixa de gás.</li><li>Reduz-se às leis parciais quando uma variável é constante.</li><li>Temperatura em kelvin.</li><li>Se n varia, use PV = nRT.</li></ul><p><strong>Teste rápido:</strong> 500 mL, 300 K, 2 atm → 250 mL, 200 K = 2,67 atm.</p>`,
    questions: [
      {question:'A equação geral dos gases é:',options:['PV = nRT','P₁V₁/T₁ = P₂V₂/T₂','PV = constante sempre','V/T = P','P₁ + V₁ = P₂ + V₂'],answer:1,explanation:'Relaciona dois estados de uma mesma massa gasosa.'},
      {question:'A equação geral pressupõe que:',options:['a massa varia','a quantidade de gás é constante','a temperatura é constante','o volume é constante','a pressão é nula'],answer:1,explanation:'Ela compara estados de uma mesma amostra, sem entrada ou saída de gás.'},
      {question:'Se a temperatura de um gás dobra e o volume permanece constante, a pressão:',options:['cai à metade','dobra','não muda','quadruplica','zera'],answer:1,explanation:'Com V constante, P e T são diretamente proporcionais em kelvin.'},
      {question:'Nas leis dos gases, a temperatura deve ser usada em:',options:['°C','°F','K','qualquer escala','escala Rankine apenas'],answer:2,explanation:'A proporcionalidade exige escala absoluta, o kelvin.'},
      {question:'Um gás a 2 atm e 300 K ocupa 3 L. Se a temperatura cair para 150 K com o mesmo volume, a pressão será:',options:['0,5 atm','1 atm','2 atm','4 atm','6 atm'],answer:1,explanation:'P₂ = P₁T₂/T₁ = 2 × 150/300 = 1 atm.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Equação de Clapeyron': {
    intro: 'PV = nRT é a equação de estado dos gases ideais. Ela conecta pressão, volume, temperatura e quantidade de matéria em uma única expressão.',
    article: `
      <section id="equacao"><h2>A equação de estado</h2>
      <p>A equação de Clapeyron, PV = nRT, descreve o comportamento de um gás ideal. R é a constante universal dos gases, com valor 0,082 atm·L/(mol·K).</p>
      <p>No SI, R = 8,314 J/(mol·K), o que exige pressão em pascal e volume em metros cúbicos. A escolha do valor de R depende das unidades usadas.</p>
      <p>A equação permite calcular qualquer das quatro variáveis conhecendo as outras três. Com massa, usa-se n = m/M.</p>
      <figure class="visual-block"><figcaption>Constantes e condições</figcaption><p>R = 0,082 atm·L/(mol·K)</p><p>R = 8,314 J/(mol·K)</p><p>CNTP: 273 K e 1 atm → 22,4 L/mol</p><p>25 °C e 1 atm → 24,5 L/mol</p></figure></section>
      <section id="uso"><h2>Usando a equação</h2>
      <p>Para achar o volume de 2 mols de gás a 300 K e 2 atm: V = nRT/P = 2 × 0,082 × 300/2 = 24,6 L.</p>
      <p>Para achar a massa: n = PV/RT e depois m = n × M. É o caminho usual quando se mede P, V e T de uma amostra desconhecida.</p>
      <p>Também é possível obter a densidade: d = PM/(RT). Gases mais pesados têm maior densidade nas mesmas condições, o que explica a posição do CO₂ no fundo de recipientes abertos.</p>
      <div class="lesson-note"><strong>Gás ideal é modelo</strong><p>Gases reais se aproximam do ideal em baixa pressão e alta temperatura. Em pressões elevadas, forças intermoleculares e volume próprio das moléculas causam desvios.</p></div></section>
      <section id="densidade"><h2>Densidade e massa molar</h2>
      <p>Substituindo n = m/M em PV = nRT, obtém-se d = m/V = PM/RT. Com isso, a massa molar de um gás pode ser determinada experimentalmente.</p>
      <p>Exemplo: um gás com d = 1,96 g/L a 1 atm e 273 K tem M = dRT/P = 1,96 × 0,082 × 273/1 ≈ 43,9 g/mol — compatível com CO₂ (44 g/mol).</p>
      <p>Essa técnica é usada para identificar gases desconhecidos e para verificar a pureza de amostras em laboratório.</p></section>
      <section id="aplicacao"><h2>Um cálculo com Clapeyron</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual a massa de O₂ (32 g/mol) contida em um cilindro de 20 L a 2 atm e 300 K?</h3><ol><li>n = PV/RT = (2 × 20)/(0,082 × 300).</li><li>n = 40/24,6 ≈ 1,63 mol.</li><li>m = n × M = 1,63 × 32 ≈ 52 g.</li><li>Nas CNTP, esses 1,63 mol ocupariam 36,5 L.</li></ol><p>Comparar as condições ajuda a conferir: a 300 K e 2 atm, o volume molar é menor que 22,4 L, de modo que 20 L contêm menos de 1 mol se a pressão fosse 1 atm.</p></div>
      <p>Em respiradores e mergulho, a equação orienta o cálculo da autonomia dos cilindros e da pressão segura em diferentes profundidades.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>PV = nRT. R = 0,082 com atm e L; R = 8,314 com Pa e m³. d = PM/RT. n = m/M. CNTP: 22,4 L/mol. Gás real desvia em alta pressão e baixa temperatura.</p></section>`,
    review: `<h2>Revisão · Clapeyron</h2><ul><li>PV = nRT.</li><li>R = 0,082 atm·L/(mol·K).</li><li>n = m/M.</li><li>d = PM/RT.</li><li>CNTP: 22,4 L/mol.</li></ul><p><strong>Teste rápido:</strong> 2 mols a 300 K e 2 atm ocupam 24,6 L.</p>`,
    questions: [
      {question:'A equação de Clapeyron é:',options:['PV = nRT','P/V = nR','PV = T','P + V = nRT','P = nV'],answer:0,explanation:'Relaciona pressão, volume, quantidade de matéria e temperatura absoluta.'},
      {question:'O valor de R em atm·L/(mol·K) é:',options:['8,314','0,082','1,0','22,4','273'],answer:1,explanation:'Com pressão em atm e volume em litros, usa-se R = 0,082.'},
      {question:'2 mols de gás a 300 K e 2 atm ocupam aproximadamente:',options:['12,3 L','22,4 L','24,6 L','44,8 L','49,2 L'],answer:2,explanation:'V = nRT/P = (2 × 0,082 × 300)/2 = 24,6 L.'},
      {question:'A densidade de um gás ideal é dada por:',options:['d = PM/RT','d = RT/PM','d = M/RT','d = P/RT','d = nRT'],answer:0,explanation:'Substituindo n = m/M na equação de Clapeyron, chega-se a d = PM/RT.'},
      {question:'Um gás real se aproxima do comportamento ideal quando:',options:['a pressão é alta','a temperatura é baixa','a pressão é baixa e a temperatura alta','o volume é pequeno','há muitas colisões'],answer:2,explanation:'Nessas condições, as interações intermoleculares e o volume das moléculas são menos significativos.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Misturas Gasosas': {
    intro: 'Em uma mistura gasosa, cada gás contribui com sua pressão parcial. A lei de Dalton e a fração molar explicam desde o ar que respiramos até a anestesia.',
    article: `
      <section id="dalton"><h2>Lei de Dalton</h2>
      <p>A pressão total de uma mistura de gases que não reagem é a soma das pressões parciais: P_total = P₁ + P₂ + … + Pₙ.</p>
      <p>Pressão parcial é a pressão que o gás exerceria se ocupasse sozinho todo o volume, na mesma temperatura. Cada componente se comporta como se os outros não estivessem presentes.</p>
      <p>A pressão parcial depende da fração molar (x), definida como n_i/n_total. Assim, P_i = x_i × P_total.</p>
      <figure class="visual-block"><figcaption>Relações da mistura</figcaption><p>P_total = ΣP_i</p><p>x_i = n_i / n_total</p><p>P_i = x_i · P_total</p><p>Σx_i = 1</p></figure></section>
      <section id="ar"><h2>O ar atmosférico</h2>
      <p>O ar seco tem aproximadamente 78% de N₂, 21% de O₂ e 1% de Ar, em volume (e em mols, para gases ideais). A 1 atm, as pressões parciais são 0,78 atm, 0,21 atm e 0,01 atm.</p>
      <p>Em grandes altitudes, a pressão total cai e a pressão parcial de O₂ diminui, dificultando a oxigenação do sangue — base do mal de montanha.</p>
      <p>Em ambientes hiperbáricos, como câmaras de mergulho, o aumento da pressão parcial de gases exige controle rigoroso para evitar toxicidade.</p>
      <div class="lesson-note"><strong>Fração em volume = fração molar</strong><p>Para gases ideais, a proporção em volume é igual à proporção em mols. Por isso a composição do ar em % vol. coincide com a % mol.</p></div></section>
      <section id="umidade"><h2>Pressão de vapor e umidade</h2>
      <p>O vapor de água também exerce pressão parcial. A umidade relativa é a razão entre a pressão parcial do vapor e a pressão máxima de vapor na temperatura, expressa em porcentagem.</p>
      <p>Quando o ar resfria, a pressão máxima de vapor cai; ao atingir a saturação, o vapor condensa — origem do orvalho e da neblina.</p>
      <p>Em sistemas fechados, a pressão de vapor de um líquido depende só da temperatura, e não do volume do recipiente.</p></section>
      <section id="aplicacao"><h2>Calculando pressões parciais</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma mistura contém 2 mols de N₂ e 3 mols de O₂ a 2 atm. Calcule as pressões parciais.</h3><ol><li>n_total = 5 mol.</li><li>x(N₂) = 2/5 = 0,4; x(O₂) = 3/5 = 0,6.</li><li>P(N₂) = 0,4 × 2 = 0,8 atm.</li><li>P(O₂) = 0,6 × 2 = 1,2 atm.</li></ol><p>A soma confere com a total: 0,8 + 1,2 = 2 atm. Se a temperatura ou o volume mudarem, a proporção entre as pressões parciais se mantém, pois depende apenas da composição.</p></div>
      <p>Em anestesia, a dose é controlada pela pressão parcial do agente no alvéolo, e não apenas pela porcentagem na mistura — o que explica ajustes em altitudes elevadas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>P_total = ΣP_i. x_i = n_i/n_total. P_i = x_i·P_total. No ar, N₂ ≈ 78% e O₂ ≈ 21%. Fração em volume equivale a fração molar.</p></section>`,
    review: `<h2>Revisão · misturas gasosas</h2><ul><li>Lei de Dalton: soma das parciais.</li><li>x_i = n_i/n_total.</li><li>P_i = x_i × P_total.</li><li>Ar: 78% N₂, 21% O₂.</li><li>Soma das frações molares = 1.</li></ul><p><strong>Teste rápido:</strong> 2 mol N₂ + 3 mol O₂ a 2 atm → 0,8 atm e 1,2 atm.</p>`,
    questions: [
      {question:'A lei de Dalton afirma que a pressão total de uma mistura gasosa é:',options:['a média das parciais','a soma das pressões parciais','o produto das parciais','sempre 1 atm','a maior pressão parcial'],answer:1,explanation:'Cada gás contribui com sua pressão parcial, e a total é a soma.'},
      {question:'Em uma mistura de 3 mols de N₂ e 1 mol de H₂, a fração molar de N₂ é:',options:['0,25','0,33','0,5','0,75','3'],answer:3,explanation:'x = 3/4 = 0,75.'},
      {question:'A pressão parcial de O₂ no ar a 1 atm, considerando 21% em mol, é:',options:['0,021 atm','0,21 atm','0,79 atm','1 atm','21 atm'],answer:1,explanation:'P = 0,21 × 1 atm = 0,21 atm.'},
      {question:'Em grandes altitudes, a dificuldade de respirar se explica pela:',options:['menor fração de O₂','menor pressão parcial de O₂','maior umidade','maior temperatura','presença de CO'],answer:1,explanation:'A proporção de O₂ é a mesma, mas a pressão total menor reduz sua pressão parcial.'},
      {question:'A soma das frações molares de todos os componentes de uma mistura é:',options:['0','0,5','1','100','depende da pressão'],answer:2,explanation:'As frações representam partes do total, portanto somam 1.'}
    ]
  }
};
