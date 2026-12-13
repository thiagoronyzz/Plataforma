// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaTrigonometrica = {
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Funções Seno, Cosseno e Tangente': {
    intro: 'Seno e cosseno descrevem posições no ciclo trigonométrico; a tangente relaciona as duas. Entenda os sinais, os valores notáveis e as relações fundamentais.',
    article: `
      <section id="ciclo"><h2>O ciclo trigonométrico</h2>
      <p>No ciclo de raio 1 centrado na origem, um ângulo α é medido a partir do eixo x positivo, no sentido anti-horário. O ponto correspondente tem coordenadas (cos α, sen α). Essa é a definição que vale para qualquer ângulo, não só os agudos.</p>
      <p>Ao dar uma volta completa, 360° ou 2π radianos, o ponto retorna ao início: as funções são periódicas. Por isso sen(α + 360°) = sen α e cos(α + 360°) = cos α.</p>
      <p>A relação fundamental vem do teorema de Pitágoras aplicado ao ciclo: sen²α + cos²α = 1. Ela permite obter um dos valores quando se conhece o outro e o quadrante.</p>
      <figure class="visual-block"><figcaption>Valores notáveis</figcaption><p>30° (π/6): sen 1/2, cos √3/2, tg √3/3</p><p>45° (π/4): sen √2/2, cos √2/2, tg 1</p><p>60° (π/3): sen √3/2, cos 1/2, tg √3</p><p>0°, 90°, 180°, 270°: valores 0, ±1</p></figure></section>
      <section id="quadrantes"><h2>Sinais e quadrantes</h2>
      <p>O sinal de cada função depende do quadrante. No primeiro, todas são positivas. No segundo, apenas o seno é positivo. No terceiro, apenas a tangente. No quarto, apenas o cosseno.</p>
      <p>Um macete é lembrar da ordem “todas, seno, tangente, cosseno” ao percorrer os quadrantes. Outro é olhar as coordenadas: seno é a altura e cosseno é o deslocamento horizontal.</p>
      <p>Ângulos simétricos têm valores iguais em módulo. sen 150° = sen 30° = 1/2, mas cos 150° = −cos 30° = −√3/2. Reconhecer a simetria reduz a memorização.</p>
      <div class="lesson-note"><strong>Tangente</strong><p>A tangente é tg α = sen α ÷ cos α. Ela não existe quando cos α = 0, isto é, em 90° e 270° (π/2 e 3π/2). Seu período é 180°, menor que o das outras duas funções.</p></div></section>
      <section id="radianos"><h2>Graus e radianos</h2>
      <p>Em matemática, é comum medir ângulos em radianos: uma volta completa é 2π. Assim, 180° = π, 90° = π/2, 60° = π/3, 45° = π/4 e 30° = π/6.</p>
      <p>Para converter, use a proporção 180° ↔ π. Multiplicar graus por π/180 dá radianos; multiplicar radianos por 180/π dá graus.</p>
      <p>A vantagem dos radianos é que o comprimento do arco no ciclo de raio 1 é numericamente igual ao ângulo. Isso simplifica fórmulas de derivadas e de movimento circular.</p></section>
      <section id="aplicacao"><h2>Calculando valores</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Calcule sen 210°, cos 210° e tg 210°.</h3><ol><li>210° está no terceiro quadrante e equivale a 180° + 30°.</li><li>No terceiro quadrante, seno e cosseno são negativos: sen 210° = −1/2 e cos 210° = −√3/2.</li><li>A tangente é positiva no terceiro quadrante: tg 210° = (−1/2) ÷ (−√3/2) = 1/√3 = √3/3.</li><li>Conferência pela relação fundamental: (1/2)² + (√3/2)² = 1/4 + 3/4 = 1.</li></ol><p>Os valores absolutos são os mesmos de 30°; o que muda é o sinal, determinado pelo quadrante.</p></div>
      <p>Se sen α = 3/5 e α está no segundo quadrante, então cos²α = 1 − 9/25 = 16/25 e cos α = −4/5, pois no segundo quadrante o cosseno é negativo. A tangente seria (3/5) ÷ (−4/5) = −3/4.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>No ciclo unitário, o ponto é (cos α, sen α) e vale sen²α + cos²α = 1. Sinais por quadrante: todas, seno, tangente, cosseno. tg α = sen α ÷ cos α, indefinida em 90° e 270°.</p></section>`,
    review: `<h2>Revisão · seno, cosseno e tangente</h2><ul><li>Ponto do ciclo: (cos α, sen α); raio 1.</li><li>sen²α + cos²α = 1.</li><li>Valores notáveis de 30°, 45° e 60°.</li><li>Sinais: 1º todas; 2º seno; 3º tangente; 4º cosseno.</li><li>tg α = sen α ÷ cos α; período π.</li></ul><p><strong>Teste rápido:</strong> sen 210° = −1/2, cos 210° = −√3/2 e tg 210° = √3/3.</p>`,
    questions: [
      {question:'O valor de sen 30° é:',options:['√3/2','1/2','√2/2','1','0'],answer:1,explanation:'Para 30° (π/6), sen = 1/2 e cos = √3/2.'},
      {question:'No segundo quadrante, as funções positivas são:',options:['seno e cosseno','apenas o seno','apenas a tangente','seno e tangente','apenas o cosseno'],answer:1,explanation:'No segundo quadrante, a altura (seno) é positiva e o deslocamento horizontal (cosseno) é negativo; a tangente também é negativa.'},
      {question:'A relação fundamental da trigonometria é:',options:['sen α + cos α = 1','sen²α + cos²α = 1','sen²α − cos²α = 1','tg α = sen α · cos α','sen α = cos α'],answer:1,explanation:'Vem do teorema de Pitágoras no ciclo unitário: sen²α + cos²α = 1.'},
      {question:'A tangente NÃO está definida para:',options:['0° e 180°','90° e 270°','30° e 150°','45° e 225°','60° e 240°'],answer:1,explanation:'tg α = sen α ÷ cos α; em 90° e 270° o cosseno vale 0, então a tangente não existe.'},
      {question:'Se sen α = 3/5 e α está no segundo quadrante, então cos α é:',options:['4/5','−4/5','3/5','−3/5','−3/4'],answer:1,explanation:'cos²α = 1 − 9/25 = 16/25, então cos α = ±4/5. No segundo quadrante o cosseno é negativo: −4/5.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Gráficos das Funções Trigonométricas': {
    intro: 'As funções trigonométricas são periódicas. Aprenda a ler período, amplitude e deslocamentos — e a esboçar gráficos sem tabelas enormes.',
    article: `
      <section id="seno"><h2>Gráfico do seno e do cosseno</h2>
      <p>O gráfico de y = sen x é uma onda que passa pela origem, atinge o máximo 1 em 90°, volta a zero em 180°, chega ao mínimo −1 em 270° e retorna a zero em 360°. Depois, repete o padrão.</p>
      <p>O gráfico de y = cos x tem a mesma forma, deslocado: começa em 1 (máximo), zera em 90°, atinge −1 em 180° e volta a 1 em 360°. Em outras palavras, cos x = sen(x + 90°).</p>
      <p>Ambas têm imagem [−1, 1], amplitude 1 (metade da distância entre máximo e mínimo) e período 2π ou 360°. O período é o menor intervalo em que o padrão se repete.</p>
      <figure class="visual-block"><figcaption>Elementos do gráfico</figcaption><p>Imagem: [−1, 1]; amplitude 1</p><p>Período de sen e cos: 2π</p><p>Período de tg: π</p><p>y = A sen(Bx + C) + D: amplitude |A|, período 2π/|B|</p></figure></section>
      <section id="tangente"><h2>Gráfico da tangente</h2>
      <p>A tangente tem período π e não tem amplitude limitada: seus valores vão de −∞ a +∞. Há assíntotas verticais em 90°, 270° e em todos os ângulos da forma 90° + k · 180°.</p>
      <p>Entre duas assíntotas, a curva sobe continuamente de −∞ a +∞, passando por zero nos múltiplos de 180°. Por isso não se fala em máximo ou mínimo da tangente.</p>
      <p>Em aplicações, a tangente aparece em cálculos de inclinação, altura de rampas e ângulos de visão, em que a razão entre catetos é o dado disponível.</p></section>
      <section id="transformacoes"><h2>Amplitude, período e deslocamentos</h2>
      <p>Em y = A · sen(Bx + C) + D, cada parâmetro altera o gráfico de um jeito: |A| é a amplitude, 2π/|B| é o período, −C/B é o deslocamento horizontal e D é o deslocamento vertical.</p>
      <p>Exemplo: y = 2 sen(3x). A amplitude é 2, então a imagem é [−2, 2]; o período é 2π/3. A curva completa um ciclo a cada 120°, em vez de 360°.</p>
      <p>Se somarmos uma constante, como y = sen x + 1, a imagem passa a [0, 2]: o gráfico inteiro sobe uma unidade, mas o período e a amplitude permanecem.</p>
      <div class="lesson-note"><strong>Período e frequência</strong><p>Quanto maior |B|, menor o período: a onda fica “comprimida”. Em fenômenos periódicos, a frequência é o inverso do período — mais ciclos por unidade de tempo.</p></div></section>
      <section id="aplicacao"><h2>Interpretando gráficos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Determine amplitude, período e imagem de y = 3 sen(2x). Em que valores x atinge o máximo?</h3><ol><li>Amplitude: |3| = 3, então a imagem é [−3, 3].</li><li>Período: 2π ÷ 2 = π (180°).</li><li>O seno atinge 1 quando 2x = π/2 + 2kπ, ou seja, x = π/4 + kπ.</li><li>Nesses valores, y = 3.</li></ol><p>Em um intervalo de 0 a 2π, a função completa dois ciclos e atinge o máximo em x = π/4 e x = 5π/4.</p></div>
      <p>Modelos como y = 10 + 5 sen(πt/6) descrevem temperaturas ao longo do dia: média 10, variação de 5, período de 12 horas. Ler os parâmetros é mais rápido que montar tabela de valores.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>sen e cos: imagem [−1, 1], período 2π. tg: período π, sem amplitude, com assíntotas. Em y = A sen(Bx + C) + D, amplitude |A|, período 2π/|B| e deslocamento D na vertical.</p></section>`,
    review: `<h2>Revisão · gráficos trigonométricos</h2><ul><li>sen: passa pela origem; cos: começa no máximo.</li><li>Imagem [−1, 1] e período 2π para sen e cos.</li><li>tg: período π, imagem ℝ, assíntotas em 90° + k·180°.</li><li>y = A sen(Bx + C) + D: amplitude |A|, período 2π/|B|.</li><li>Somar D desloca a imagem verticalmente.</li></ul><p><strong>Teste rápido:</strong> y = 3 sen 2x tem amplitude 3, período π e imagem [−3, 3].</p>`,
    questions: [
      {question:'O período da função y = sen x é:',options:['π/2','π','2π','4π','1'],answer:2,explanation:'Seno e cosseno completam um ciclo a cada 2π radianos (360°).'},
      {question:'O período de y = tg x é:',options:['π/2','π','2π','4π','não existe'],answer:1,explanation:'A tangente repete seu padrão a cada π radianos (180°).'},
      {question:'Em y = 3 sen(2x), a amplitude e o período são, respectivamente:',options:['3 e 2π','3 e π','6 e π','2 e 3π','3 e π/2'],answer:1,explanation:'Amplitude = |3| = 3; período = 2π ÷ 2 = π.'},
      {question:'A imagem da função y = sen x + 1 é:',options:['[−1, 1]','[0, 2]','[1, 2]','[−2, 0]','ℝ'],answer:1,explanation:'O seno varia de −1 a 1; somando 1, a imagem passa a [0, 2].'},
      {question:'O gráfico de y = cos x em relação ao de y = sen x é:',options:['idêntico','deslocado de 90°','deslocado de 180°','invertido verticalmente','com período diferente'],answer:1,explanation:'cos x = sen(x + 90°); o gráfico do cosseno é o do seno deslocado 90° para a esquerda.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Equações Trigonométricas': {
    intro: 'Equações trigonométricas têm infinitas soluções por causa da periodicidade. Aprenda a escrever a solução geral e a restringir ao intervalo pedido.',
    article: `
      <section id="geral"><h2>Por que há infinitas soluções</h2>
      <p>Como seno e cosseno se repetem a cada volta, uma equação como sen x = 1/2 tem soluções em todos os ciclos. A solução geral é escrita com um número inteiro k, que representa as voltas adicionais.</p>
      <p>Para sen x = 1/2, os ângulos no primeiro ciclo são 30° (π/6) e 150° (5π/6) — o seno é positivo no primeiro e no segundo quadrantes. A solução geral é x = π/6 + 2kπ ou x = 5π/6 + 2kπ, com k inteiro.</p>
      <p>Para cos x = 1/2, as soluções no ciclo são 60° e 300°: x = ±π/3 + 2kπ. Já para tg x = 1, a solução é x = π/4 + kπ, porque o período da tangente é π.</p>
      <figure class="visual-block"><figcaption>Soluções gerais</figcaption><p>sen x = 1/2 → x = π/6 + 2kπ ou 5π/6 + 2kπ</p><p>cos x = 1/2 → x = ±π/3 + 2kπ</p><p>tg x = 1 → x = π/4 + kπ</p><p>k ∈ ℤ</p></figure></section>
      <section id="intervalo"><h2>Restringindo ao intervalo</h2>
      <p>Quando o enunciado pede soluções em [0, 2π], substituímos valores de k e mantemos apenas os que caem no intervalo. Para sen x = 1/2, as soluções são π/6 e 5π/6.</p>
      <p>Em [0, 4π], aparecem também π/6 + 2π = 13π/6 e 5π/6 + 2π = 17π/6. O número de soluções cresce proporcionalmente ao tamanho do intervalo.</p>
      <p>Quando a equação envolve funções compostas, como sen(2x) = 1/2, resolvemos primeiro para 2x e depois dividimos por 2, ajustando o intervalo com cuidado.</p></section>
      <section id="algebricas"><h2>Equações que viram algébricas</h2>
      <p>Muitas equações trigonométricas se reduzem a uma equação do segundo grau na função. Em 2 sen²x − sen x − 1 = 0, tomamos t = sen x e obtemos 2t² − t − 1 = 0, com raízes t = 1 e t = −1/2.</p>
      <p>Depois, resolvemos sen x = 1 (x = π/2 + 2kπ) e sen x = −1/2 (x = 7π/6 + 2kπ ou 11π/6 + 2kπ). Cada valor de t gera sua própria família de soluções.</p>
      <p>É essencial descartar valores de t fora de [−1, 1], pois seno e cosseno não assumem valores maiores que 1 em módulo. Se a equação fornecer t = 2, não há solução real para aquela parte.</p>
      <div class="lesson-note"><strong>Confira na circunferência</strong><p>Antes de escrever a solução, localize os ângulos no ciclo. Isso evita erros de quadrante e ajuda a decidir se há duas famílias de soluções (seno e cosseno) ou apenas uma (tangente).</p></div></section>
      <section id="aplicacao"><h2>Resolvendo equações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva 2 cos x − 1 = 0 no intervalo [0, 2π].</h3><ol><li>Isolando: cos x = 1/2.</li><li>O cosseno é positivo no primeiro e no quarto quadrantes.</li><li>Os ângulos são 60° = π/3 e 300° = 5π/3.</li><li>Soluções no intervalo: x = π/3 e x = 5π/3.</li></ol><p>Conferindo: cos(π/3) = 1/2 e cos(5π/3) = 1/2. A solução geral seria x = ±π/3 + 2kπ, que no intervalo dado fornece exatamente esses dois valores.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Resolva sen(2x) = √3/2 em [0, 2π].</h3><ol><li>sen θ = √3/2 ocorre em θ = π/3 e θ = 2π/3.</li><li>Logo 2x = π/3 + 2kπ ou 2x = 2π/3 + 2kπ.</li><li>x = π/6 + kπ ou x = π/3 + kπ.</li><li>No intervalo [0, 2π]: π/6, 7π/6, π/3 e 4π/3.</li></ol><p>São quatro soluções, porque o argumento 2x percorre duas voltas completas quando x vai de 0 a 2π.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Escreva a solução geral com k inteiro e restrinja ao intervalo pedido. Equações quadráticas na função geram famílias separadas. Descarte valores fora de [−1, 1].</p></section>`,
    review: `<h2>Revisão · equações trigonométricas</h2><ul><li>Periodicidade gera famílias de soluções com k ∈ ℤ.</li><li>sen x = 1/2: π/6 + 2kπ e 5π/6 + 2kπ.</li><li>cos x = 1/2: ±π/3 + 2kπ.</li><li>tg x = 1: π/4 + kπ.</li><li>Restrinja ao intervalo substituindo valores de k.</li></ul><p><strong>Teste rápido:</strong> 2 cos x − 1 = 0 em [0, 2π] → x = π/3 e 5π/3.</p>`,
    questions: [
      {question:'As soluções de sen x = 1/2, em geral, são:',options:['x = π/6 + 2kπ apenas','x = π/6 + 2kπ ou 5π/6 + 2kπ','x = π/3 + 2kπ','x = ±π/6 + kπ','x = π/2 + kπ'],answer:1,explanation:'O seno é positivo no 1º e no 2º quadrantes: 30° e 150° no primeiro ciclo, repetidos a cada volta.'},
      {question:'As soluções de tg x = 1 são:',options:['x = π/4 + 2kπ','x = π/4 + kπ','x = ±π/4 + 2kπ','x = π/2 + kπ','x = 3π/4 + 2kπ'],answer:1,explanation:'A tangente tem período π, então basta somar kπ a partir de π/4.'},
      {question:'Resolvendo 2 cos x − 1 = 0 em [0, 2π], as soluções são:',options:['π/6 e 5π/6','π/3 e 5π/3','π/3 e 2π/3','π/2 e 3π/2','apenas π/3'],answer:1,explanation:'cos x = 1/2 em 60° (π/3) e 300° (5π/3).'},
      {question:'Na equação sen(2x) = √3/2 em [0, 2π], quantas soluções existem?',options:['1','2','3','4','6'],answer:3,explanation:'2x percorre duas voltas; as soluções são π/6, 7π/6, π/3 e 4π/3: quatro valores.'},
      {question:'Na equação 2 sen²x − sen x − 1 = 0, os valores possíveis para sen x são:',options:['1 e −1/2','1 e 1/2','−1 e 1/2','2 e −1','apenas 1'],answer:0,explanation:'Com t = sen x, 2t² − t − 1 = 0 tem raízes t = 1 e t = −1/2, ambos dentro de [−1, 1].'}
    ]
  }
};
