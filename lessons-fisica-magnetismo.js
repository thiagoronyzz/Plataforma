// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaMagnetismo = {
  'fisica::Magnetismo e Eletromagnetismo::Ímãs e Campo Magnético': {
    intro: 'Ímãs atraem e repelem sem contato, por meio de um campo. Aprenda a descrever polos, linhas de campo magnético e o comportamento de bússolas e materiais ferromagnéticos.',
    article: `
      <section id="polos"><h2>Polos magnéticos</h2>
      <p>Todo ímã tem dois polos, norte e sul. Polos iguais se repelem; polos diferentes se atraem. A força diminui com a distância e é mais intensa perto dos polos, onde o campo magnético é mais forte.</p>
      <p>Não existem polos magnéticos isolados: ao dividir um ímã, cada pedaço continua com um norte e um sul. Essa é uma diferença fundamental em relação às cargas elétricas, que podem ser positivas ou negativas isoladamente.</p>
      <figure class="visual-block"><figcaption>Campo magnético</figcaption><p>Polos iguais se repelem; diferentes se atraem</p><p>Linhas de campo saem do norte e entram no sul</p><p>Densidade de linhas indica intensidade</p><p>Unidade de B: tesla (T)</p></figure></section>
      <section id="campo"><h2>Linhas de campo magnético</h2>
      <p>O campo magnético é representado por linhas que saem do polo norte e entram no polo sul, fora do ímã. Dentro do ímã, as linhas continuam do sul para o norte, fechando o circuito. A concentração das linhas indica a intensidade do campo.</p>
      <p>Uma bússola se alinha com o campo local: sua ponta norte aponta no sentido das linhas. Perto de um ímã, a agulha se orienta de acordo com o campo resultante, não apenas com o campo terrestre.</p></section>
      <section id="terra"><h2>O campo magnético da Terra</h2>
      <p>A Terra se comporta como um grande ímã, com o polo sul magnético próximo ao norte geográfico. Por isso a ponta norte da bússola aponta para o norte geográfico: ela é atraída pelo polo sul magnético terrestre.</p>
      <p>O campo terrestre protege o planeta do vento solar e forma a magnetosfera. Sua intensidade é pequena, da ordem de 10⁻⁵ T, mas suficiente para orientar bússolas e para o comportamento de animais migratórios.</p>
      <div class="lesson-note"><strong>Campo não é força</strong><p>O campo magnético descreve o espaço ao redor do ímã; a força aparece quando outro material magnético ou uma carga em movimento está nesse campo. Um ímã parado não “gasta” campo por estar isolado.</p></div></section>
      <section id="materiais"><h2>Materiais magnéticos</h2>
      <p>Materiais ferromagnéticos, como ferro, níquel e cobalto, são fortemente atraídos por ímãs e podem ser magnetizados. Neles, os domínios magnéticos se alinham sob a ação de um campo externo.</p>
      <p>Materiais paramagnéticos são fracamente atraídos; diamagnéticos são fracamente repelidos. O alumínio e o cobre, por exemplo, não são atraídos de forma perceptível por um ímã comum, mas respondem a campos intensos.</p></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma bússola é aproximada de um ímã. O que acontece com a agulha?</h3><ol><li>A agulha é um pequeno ímã, com norte e sul.</li><li>O campo do ímã se soma ao campo terrestre no local.</li><li>A agulha se alinha com o campo resultante.</li></ol><p>A bússola deixa de apontar para o norte geográfico e se orienta conforme o campo predominante. Perto do polo do ímã, a orientação pode se inverter.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um ímã é cortado ao meio. O que ocorre com os polos?</h3><ol><li>Não há como separar norte e sul.</li><li>Cada metade se torna um novo ímã completo.</li><li>Os dois novos ímãs têm norte e sul.</li></ol><p>Os polos magnéticos sempre aparecem aos pares. Isso indica que o magnetismo está ligado a correntes microscópicas, não a cargas magnéticas isoladas.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Polos iguais se repelem, diferentes se atraem. Linhas de campo saem do norte e entram no sul. Não existem polos isolados. Bússolas se alinham ao campo local. Ferro, níquel e cobalto são ferromagnéticos.</p></section>`,
    review: `<h2>Revisão · ímãs e campo</h2><ul><li>Dois polos: norte e sul.</li><li>Polos iguais se repelem; diferentes se atraem.</li><li>Linhas saem do norte e entram no sul.</li><li>Não existem monopólos magnéticos.</li><li>Bússola se alinha com o campo local.</li></ul><p><strong>Teste rápido:</strong> ao dividir um ímã, surgem dois novos ímãs completos.</p>`,
    questions: [
      {question:'Dois polos magnéticos de mesmo nome, aproximados, tendem a:',options:['Atrair-se.','Repelir-se.','Anular-se.','Virar um polo único.','Perder o campo.'],answer:1,explanation:'Polos iguais se repelem; polos diferentes se atraem. A regra é análoga à das cargas elétricas.'},
      {question:'As linhas de campo magnético, fora do ímã, saem do polo:',options:['Sul e entram no norte.','Norte e entram no sul.','Norte e saem pelo sul.','Sul e saem pelo norte.','Centro e vão para os dois polos.'],answer:1,explanation:'Convenciona-se que, fora do ímã, as linhas saem do norte e entram no sul, fechando-se no interior.'},
      {question:'Ao cortar um ímã ao meio, obtêm-se:',options:['Um polo norte e um polo sul isolados.','Dois ímãs completos, cada um com norte e sul.','Dois materiais sem magnetismo.','Um ímã com apenas um polo.','Pedaços que se repelem sempre.'],answer:1,explanation:'Não existem monopólos magnéticos. Cada metade reorganiza seus domínios e se torna um novo ímã completo.'},
      {question:'Uma bússola aponta aproximadamente para o norte geográfico porque:',options:['O polo norte magnético terrestre está no norte geográfico.','O polo sul magnético terrestre está próximo ao norte geográfico.','A Terra não tem campo magnético.','A agulha é atraída pela gravidade.','O ar empurra a agulha.'],answer:1,explanation:'A ponta norte da bússola é atraída pelo polo sul magnético da Terra, que fica próximo ao norte geográfico.'},
      {question:'Materiais ferromagnéticos, como o ferro, caracterizam-se por:',options:['Não interagir com ímãs.','Ser fortemente atraídos e poderem ser magnetizados.','Repelir todos os ímãs.','Ter apenas polos sul.','Anular o campo magnético.'],answer:1,explanation:'No ferro, níquel e cobalto, os domínios magnéticos se alinham com o campo externo, gerando atração forte e possibilidade de magnetização.'}
    ]
  },
  'fisica::Magnetismo e Eletromagnetismo::Campo Magnético de Correntes Elétricas': {
    intro: 'Toda corrente elétrica cria campo magnético. Aprenda a regra da mão direita e as expressões para fio reto, espira e solenoide.',
    article: `
      <section id="oersted"><h2>A descoberta de Oersted</h2>
      <p>Em 1820, Oersted observou que uma bússola se desviava quando próxima de um fio percorrido por corrente. Isso mostrou que correntes elétricas criam campo magnético — a base do eletromagnetismo.</p>
      <p>O campo magnético de um fio reto forma circunferências ao redor do fio. O sentido é dado pela regra da mão direita: com o polegar no sentido da corrente, os dedos indicam o sentido das linhas de campo.</p>
      <figure class="visual-block"><figcaption>Campo de correntes</figcaption><p>Fio reto: B = μ<sub>0</sub>·i ÷ (2π·d)</p><p>Espira: B = μ<sub>0</sub>·i ÷ (2R)</p><p>Solenoide: B = μ<sub>0</sub>·n·i</p><p>μ<sub>0</sub> = 4π × 10⁻⁷ T·m/A</p><p>Regra da mão direita para o sentido</p></figure></section>
      <section id="fio"><h2>Fio reto</h2>
      <p>O módulo do campo a uma distância d de um fio reto longo é B = μ<sub>0</sub>·i/(2π·d), em que μ<sub>0</sub> é a permeabilidade magnética do vácuo, 4π × 10⁻⁷ T·m/A. O campo diminui com o inverso da distância e é proporcional à corrente.</p>
      <p>Dobrar a corrente dobra o campo; dobrar a distância reduz o campo à metade. O campo é mais intenso perto do fio, o que explica a atração de limalhas de ferro ao redor de um condutor.</p></section>
      <section id="espira-solenoide"><h2>Espira e solenoide</h2>
      <p>No centro de uma espira circular de raio R, o campo é B = μ<sub>0</sub>·i/(2R). No interior de um solenoide longo, o campo é aproximadamente uniforme e vale B = μ<sub>0</sub>·n·i, em que n é o número de espiras por metro.</p>
      <p>O solenoide concentra o campo no interior, comportando-se como um ímã. É a base dos eletroímãs, dos relés e dos motores elétricos. Aumentar a corrente, o número de espiras ou inserir um núcleo de ferro intensifica o campo.</p>
      <div class="lesson-note"><strong>Direção e sentido do campo</strong><p>No fio reto, as linhas são circunferências perpendiculares ao fio. Na espira e no solenoide, o campo no centro é perpendicular ao plano da espira, com sentido dado pela regra da mão direita.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é o campo a 0,1 m de um fio reto percorrido por 10 A?</h3><ol><li>B = μ<sub>0</sub>·i/(2π·d).</li><li>B = (4π × 10⁻⁷ × 10) ÷ (2π × 0,1).</li><li>B = (2 × 10⁻⁶) ÷ 0,1 = 2 × 10⁻⁵ T.</li></ol><p>O campo é 2 × 10⁻⁵ T, cerca de metade do campo magnético terrestre. O sentido segue a regra da mão direita.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um solenoide tem 1 000 espiras por metro e é percorrido por 2 A. Qual é o campo no interior?</h3><ol><li>B = μ<sub>0</sub>·n·i.</li><li>B = 4π × 10⁻⁷ × 1 000 × 2.</li><li>B ≈ 2,5 × 10⁻³ T.</li></ol><p>O campo é cerca de 2,5 mT, bem maior que o de um fio único. O núcleo de ferro pode ampliá-lo ainda mais.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Corrente cria campo magnético. Fio reto: B = μ<sub>0</sub>i/(2πd). Espira: B = μ<sub>0</sub>i/(2R). Solenoide: B = μ<sub>0</sub>ni. Use a regra da mão direita para o sentido.</p></section>`,
    review: `<h2>Revisão · campo de correntes</h2><ul><li>Oersted: corrente cria campo magnético.</li><li>Fio reto: B = μ<sub>0</sub>i/(2πd).</li><li>Espira: B = μ<sub>0</sub>i/(2R).</li><li>Solenoide: B = μ<sub>0</sub>ni.</li><li>μ<sub>0</sub> = 4π × 10⁻⁷ T·m/A.</li></ul><p><strong>Teste rápido:</strong> 10 A a 0,1 m → 2 × 10⁻⁵ T.</p>`,
    questions: [
      {question:'O experimento de Oersted mostrou que:',options:['Ímãs criam corrente elétrica.','Correntes elétricas criam campo magnético.','Cargas em repouso criam campo magnético.','O campo magnético é nulo em fios.','A bússola não sofre influência elétrica.'],answer:1,explanation:'A agulha se desviou perto de um fio com corrente, evidenciando que correntes geram campo magnético.'},
      {question:'O campo a 0,1 m de um fio reto com 10 A é:',options:['2 × 10⁻⁷ T','2 × 10⁻⁶ T','2 × 10⁻⁵ T','2 × 10⁻⁴ T','2 × 10⁻³ T'],answer:2,explanation:'B = μ0i/(2πd) = (4π × 10⁻⁷ × 10)/(2π × 0,1) = 2 × 10⁻⁵ T.'},
      {question:'Ao dobrar a distância de um ponto a um fio reto com corrente, o campo magnético:',options:['Dobra.','Quadruplica.','Cai à metade.','Cai a um quarto.','Permanece igual.'],answer:2,explanation:'B é inversamente proporcional a d. Dobrar a distância reduz o campo à metade.'},
      {question:'No interior de um solenoide longo, o campo magnético depende de:',options:['Apenas do raio do solenoide.','Da corrente e do número de espiras por metro.','Apenas do comprimento do fio.','Da carga das espiras.','Da resistência do fio apenas.'],answer:1,explanation:'B = μ0ni. O campo depende da corrente e da densidade de espiras; para um solenoide longo, não depende do raio.'},
      {question:'A regra da mão direita, com o polegar no sentido da corrente em um fio reto, indica:',options:['O sentido da força elétrica.','O sentido das linhas de campo magnético.','A direção da corrente.','O valor da resistência.','O sentido da gravidade.'],answer:1,explanation:'Com o polegar na corrente, os dedos curvados indicam o sentido das linhas de campo, que formam circunferências ao redor do fio.'}
    ]
  },
  'fisica::Magnetismo e Eletromagnetismo::Força Magnética sobre Cargas em Movimento': {
    intro: 'Cargas em movimento sofrem força em campos magnéticos. Aprenda a calcular F = qvB sen θ, a usar a regra da mão direita e a entender o movimento circular resultante.',
    article: `
      <section id="forca"><h2>Força sobre carga em movimento</h2>
      <p>Uma carga q que se move com velocidade v em um campo magnético B sofre força de módulo F = |q|·v·B·sen θ, em que θ é o ângulo entre v e B. A força é perpendicular ao plano formado por v e B.</p>
      <p>Se a carga se move paralelamente ao campo, θ = 0 ou 180°, e a força é nula. A força é máxima quando a velocidade é perpendicular ao campo, com sen θ = 1. Cargas em repouso não sofrem força magnética.</p>
      <figure class="visual-block"><figcaption>Força magnética</figcaption><p>F = |q|·v·B·sen θ</p><p>Regra da mão direita para cargas positivas</p><p>Cargas negativas: sentido oposto</p><p>Movimento circular: r = m·v ÷ (|q|·B)</p><p>Força perpendicular à velocidade: não realiza trabalho</p></figure></section>
      <section id="regra"><h2>Regra da mão direita</h2>
      <p>Para carga positiva, aponte os dedos no sentido da velocidade e feche-os no sentido do campo; o polegar indica a força. Outra versão: polegar na velocidade, dedos na direção do campo, palma empurrando no sentido da força.</p>
      <p>Para carga negativa, o sentido da força é oposto ao obtido pela regra. Elétrons e prótons com a mesma velocidade em um mesmo campo sofrem forças em sentidos contrários.</p></section>
      <section id="movimento"><h2>Movimento circular</h2>
      <p>Quando a velocidade é perpendicular ao campo, a força magnética é centrípeta e a carga descreve movimento circular uniforme. Igualando qvB = mv²/r, obtém-se r = mv/(qB). O período é T = 2πm/(qB), independente da velocidade.</p>
      <p>Esse princípio é usado em espectrômetros de massa, que separam íons pela razão massa/carga, e em aceleradores de partículas. A força magnética não altera a energia cinética, pois é perpendicular ao movimento.</p>
      <div class="lesson-note"><strong>Força perpendicular não realiza trabalho</strong><p>Como a força magnética é sempre perpendicular à velocidade, o trabalho por ela realizado é nulo. A carga mantém o módulo da velocidade e apenas muda de direção.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma carga de 1,6 × 10⁻¹⁹ C entra perpendicularmente em um campo de 0,5 T com velocidade 2 × 10⁶ m/s. Qual é a força?</h3><ol><li>F = q·v·B·sen 90°.</li><li>F = 1,6 × 10⁻¹⁹ × 2 × 10⁶ × 0,5.</li><li>F = 1,6 × 10⁻¹³ N.</li></ol><p>A força é 1,6 × 10⁻¹³ N, perpendicular à velocidade e ao campo. O sentido depende do sinal da carga.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um próton (m = 1,67 × 10⁻²⁷ kg) com a mesma velocidade e campo do exemplo anterior descreve uma circunferência. Qual é o raio?</h3><ol><li>r = m·v/(q·B).</li><li>r = (1,67 × 10⁻²⁷ × 2 × 10⁶) ÷ (1,6 × 10⁻¹⁹ × 0,5).</li><li>r ≈ 4,2 × 10⁻² m = 4,2 cm.</li></ol><p>O raio é cerca de 4,2 cm. Quanto maior a massa ou a velocidade, maior o raio; quanto maior o campo ou a carga, menor o raio.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>F = |q|vB sen θ, perpendicular a v e B. Carga negativa inverte o sentido. Movimento circular: r = mv/(qB). A força magnética não realiza trabalho e não altera a energia cinética.</p></section>`,
    review: `<h2>Revisão · força sobre cargas</h2><ul><li>F = |q|vB sen θ.</li><li>Força perpendicular a v e B.</li><li>Carga negativa: sentido oposto.</li><li>v paralela a B: força nula.</li><li>Raio da trajetória circular: r = mv/(qB).</li></ul><p><strong>Teste rápido:</strong> q = 1,6 × 10⁻¹⁹ C, v = 2 × 10⁶ m/s, B = 0,5 T → F = 1,6 × 10⁻¹³ N.</p>`,
    questions: [
      {question:'Uma carga de 1,6 × 10⁻¹⁹ C entra perpendicularmente em um campo de 0,5 T a 2 × 10⁶ m/s. A força magnética é:',options:['1,6 × 10⁻¹⁵ N','1,6 × 10⁻¹⁴ N','1,6 × 10⁻¹³ N','1,6 × 10⁻¹² N','1,6 × 10⁻¹¹ N'],answer:2,explanation:'F = qvB = 1,6 × 10⁻¹⁹ × 2 × 10⁶ × 0,5 = 1,6 × 10⁻¹³ N.'},
      {question:'A força magnética sobre uma carga em movimento é:',options:['Paralela à velocidade.','Paralela ao campo.','Perpendicular à velocidade e ao campo.','Sempre nula.','Radial e no sentido do campo.'],answer:2,explanation:'A força é perpendicular ao plano de v e B, conforme a regra da mão direita.'},
      {question:'Uma carga que se move paralelamente às linhas de campo magnético sofre força:',options:['Máxima.','Igual a qvB.','Nula.','Igual ao peso.','Perpendicular ao campo.'],answer:2,explanation:'Com θ = 0 ou 180°, sen θ = 0 e a força é nula. A força é máxima quando v é perpendicular a B.'},
      {question:'No movimento circular de uma carga em campo magnético uniforme, o raio é:',options:['r = qB/(mv)','r = mv/(qB)','r = qvB','r = m/(qBv)','r = vB/(mq)'],answer:1,explanation:'Igualando a força magnética à centrípeta, qvB = mv²/r, obtém-se r = mv/(qB).'},
      {question:'A força magnética não altera a energia cinética da carga porque:',options:['É sempre nula.','É perpendicular à velocidade e não realiza trabalho.','Tem o mesmo sentido da velocidade.','Anula a massa.','Depende do campo elétrico.'],answer:1,explanation:'Trabalho é força na direção do deslocamento. Como a força é perpendicular à velocidade, o trabalho é nulo e o módulo da velocidade não muda.'}
    ]
  },
  'fisica::Magnetismo e Eletromagnetismo::Força Magnética sobre Condutores com Corrente': {
    intro: 'Um fio percorrido por corrente em um campo magnético sofre força. Aprenda a calcular F = BiL sen θ, a determinar seu sentido e a analisar a interação entre fios paralelos.',
    article: `
      <section id="forca"><h2>Força sobre um condutor</h2>
      <p>Um condutor retilíneo de comprimento L, percorrido por corrente i e imerso em um campo magnético B, sofre força de módulo F = B·i·L·sen θ, em que θ é o ângulo entre o condutor e o campo. A força é perpendicular ao fio e ao campo.</p>
      <p>Quando o fio é perpendicular ao campo, a força é máxima: F = B·i·L. Quando é paralelo ao campo, a força é nula. Essa força é a base dos motores elétricos e dos alto-falantes.</p>
      <figure class="visual-block"><figcaption>Força em condutor</figcaption><p>F = B·i·L·sen θ</p><p>Perpendicular ao fio e ao campo</p><p>Regra da mão direita</p><p>Fios paralelos com correntes no mesmo sentido: atraem</p><p>Sentidos opostos: repelem</p></figure></section>
      <section id="sentido"><h2>Sentido da força</h2>
      <p>Use a regra da mão direita: aponte os dedos no sentido da corrente, feche-os na direção do campo e o polegar indicará a força. Outra versão usa o polegar na corrente, os dedos no campo e a palma no sentido da força.</p>
      <p>A inversão da corrente ou do campo inverte a força. Se ambos forem invertidos, a força mantém o sentido. Motores aproveitam essa alternância para produzir rotação contínua.</p></section>
      <section id="fios"><h2>Força entre fios paralelos</h2>
      <p>Dois fios paralelos percorridos por correntes se atraem quando as correntes têm o mesmo sentido e se repelem quando têm sentidos opostos. Cada fio cria campo magnético que atua sobre o outro.</p>
      <p>A força por unidade de comprimento é F/L = μ<sub>0</sub>·i<sub>1</sub>·i<sub>2</sub>/(2π·d). Essa relação foi usada historicamente para definir o ampère, antes da redefinição das unidades do SI.</p>
      <div class="lesson-note"><strong>Força perpendicular ao fio</strong><p>A força magnética sobre o condutor é perpendicular ao fio, não ao longo dele. Por isso ela pode mover o fio lateralmente ou gerar torque em uma espira, mas não o estica na direção da corrente.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um fio de 0,2 m, percorrido por 4 A, está perpendicular a um campo de 0,5 T. Qual é a força?</h3><ol><li>F = B·i·L·sen 90°.</li><li>F = 0,5 × 4 × 0,2.</li><li>F = 0,4 N.</li></ol><p>A força é 0,4 N, perpendicular ao fio e ao campo. Se a corrente dobrasse, a força também dobraria.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Dois fios paralelos, separados por 0,1 m, conduzem 10 A cada, no mesmo sentido. Qual é a força por metro e o tipo de interação?</h3><ol><li>F/L = μ<sub>0</sub>·i<sub>1</sub>·i<sub>2</sub>/(2π·d).</li><li>F/L = (4π × 10⁻⁷ × 100) ÷ (2π × 0,1).</li><li>F/L = 2 × 10⁻⁴ N/m.</li></ol><p>A força é de atração, pois as correntes têm o mesmo sentido. O valor é pequeno, típico das forças magnéticas entre condutores comuns.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>F = BiL sen θ, perpendicular ao fio e ao campo. Regra da mão direita para o sentido. Correntes paralelas no mesmo sentido se atraem; em sentidos opostos, se repelem. F/L = μ<sub>0</sub>i<sub>1</sub>i<sub>2</sub>/(2πd).</p></section>`,
    review: `<h2>Revisão · força em condutores</h2><ul><li>F = BiL sen θ.</li><li>Força máxima com fio perpendicular ao campo.</li><li>Sentido pela regra da mão direita.</li><li>Correntes no mesmo sentido: atração.</li><li>F/L = μ<sub>0</sub>i<sub>1</sub>i<sub>2</sub>/(2πd).</li></ul><p><strong>Teste rápido:</strong> B = 0,5 T, i = 4 A, L = 0,2 m → F = 0,4 N.</p>`,
    questions: [
      {question:'Um fio de 0,2 m com 4 A está perpendicular a um campo de 0,5 T. A força é:',options:['0,04 N','0,1 N','0,4 N','4 N','40 N'],answer:2,explanation:'F = BiL = 0,5 × 4 × 0,2 = 0,4 N. Com o fio perpendicular, sen 90° = 1.'},
      {question:'Se o fio for paralelo às linhas de campo, a força magnética será:',options:['Máxima.','Igual a BiL.','Nula.','Igual ao peso.','Perpendicular ao campo.'],answer:2,explanation:'Com o fio paralelo ao campo, θ = 0 ou 180° e sen θ = 0. A força é nula.'},
      {question:'Dois fios paralelos com correntes no mesmo sentido:',options:['Repelem-se.','Atraem-se.','Não interagem.','Anulam o campo.','Giram em torno do eixo.'],answer:1,explanation:'Cada fio cria campo que atua sobre o outro. Com correntes no mesmo sentido, a força é de atração.'},
      {question:'A força magnética sobre um condutor com corrente é:',options:['Paralela ao fio.','Paralela ao campo.','Perpendicular ao fio e ao campo.','Sempre nula.','No sentido da corrente.'],answer:2,explanation:'A força é perpendicular ao plano formado pelo fio e pelo campo, de acordo com a regra da mão direita.'},
      {question:'Dois fios paralelos separados por 0,1 m conduzem 10 A cada, no mesmo sentido. A força por metro é:',options:['2 × 10⁻⁶ N/m','2 × 10⁻⁵ N/m','2 × 10⁻⁴ N/m','2 × 10⁻³ N/m','2 × 10⁻² N/m'],answer:2,explanation:'F/L = μ0i1i2/(2πd) = (4π × 10⁻⁷ × 100)/(2π × 0,1) = 2 × 10⁻⁴ N/m.'}
    ]
  },
  'fisica::Magnetismo e Eletromagnetismo::Indução Eletromagnética': {
    intro: 'A variação do fluxo magnético gera tensão elétrica. Aprenda a lei de Faraday, a lei de Lenz e o surgimento de corrente induzida em espiras e condutores em movimento.',
    article: `
      <section id="fluxo"><h2>Fluxo magnético</h2>
      <p>O fluxo magnético através de uma superfície plana de área A é Φ = B·A·cos θ, em que θ é o ângulo entre o campo e a normal à superfície. A unidade é o weber (Wb): 1 Wb = 1 T·m².</p>
      <p>O fluxo é máximo quando o campo é perpendicular à superfície, com cos θ = 1, e nulo quando o campo é paralelo à superfície. Variar B, A ou a orientação altera o fluxo.</p>
      <figure class="visual-block"><figcaption>Indução</figcaption><p>Φ = B·A·cos θ</p><p>Faraday: ε = ΔΦ ÷ Δt</p><p>Lenz: a corrente induzida se opõe à variação do fluxo</p><p>Condutor em movimento: ε = B·L·v</p></figure></section>
      <section id="faraday"><h2>Lei de Faraday</h2>
      <p>A lei de Faraday estabelece que a força eletromotriz induzida é igual à taxa de variação do fluxo magnético: ε = ΔΦ/Δt (em módulo). Quanto mais rápida a variação, maior a tensão induzida.</p>
      <p>Isso explica o funcionamento de geradores, dínamos e transformadores. Mover um ímã para dentro e para fora de uma bobina gera corrente alternada, pois o fluxo aumenta e diminui ciclicamente.</p></section>
      <section id="lenz"><h2>Lei de Lenz</h2>
      <p>A corrente induzida tem sentido tal que seu próprio campo magnético se opõe à variação do fluxo que a gerou. Se o fluxo aumenta, a corrente cria campo contrário; se diminui, cria campo no mesmo sentido, tentando mantê-lo.</p>
      <p>A lei de Lenz é uma consequência da conservação da energia: se a corrente induzida ajudasse a variação, seria possível obter energia sem fonte. É por isso que mover um ímã contra a oposição magnética exige trabalho.</p>
      <div class="lesson-note"><strong>Fluxo constante não gera fem</strong><p>Um ímã parado dentro de uma bobina não induz corrente, mesmo que o fluxo seja grande. O que importa é a variação do fluxo, não seu valor absoluto.</p></div></section>
      <section id="movimento"><h2>Condutor em movimento</h2>
      <p>Uma barra condutora de comprimento L que se move com velocidade v perpendicularmente a um campo B gera fem induzida ε = B·L·v. As cargas livres da barra sofrem força magnética e se separam, criando uma diferença de potencial.</p>
      <p>Se a barra faz parte de um circuito fechado, circula corrente induzida. A potência dissipada vem do trabalho mecânico necessário para manter o movimento, coerente com a conservação da energia.</p></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O fluxo magnético através de uma espira varia de 0 a 0,2 Wb em 0,1 s. Qual é a fem induzida?</h3><ol><li>ε = ΔΦ/Δt.</li><li>ε = 0,2 ÷ 0,1.</li><li>ε = 2 V.</li></ol><p>A fem induzida é 2 V. Se a variação ocorresse em 0,4 s, a fem seria 0,5 V.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma barra de 0,4 m se move a 5 m/s perpendicularmente a um campo de 0,5 T. Qual é a fem induzida?</h3><ol><li>ε = B·L·v.</li><li>ε = 0,5 × 0,4 × 5.</li><li>ε = 1 V.</li></ol><p>A fem é 1 V. Dobrar a velocidade ou o campo dobraria a tensão induzida.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Φ = BA cos θ, em weber. Faraday: ε = ΔΦ/Δt. Lenz: a corrente induzida se opõe à variação do fluxo. Barra em movimento: ε = BLv. Fluxo constante não gera fem.</p></section>`,
    review: `<h2>Revisão · indução</h2><ul><li>Φ = BA cos θ, em Wb.</li><li>ε = ΔΦ/Δt.</li><li>Lenz: oposição à variação do fluxo.</li><li>Barra em movimento: ε = BLv.</li><li>Fluxo constante não induz fem.</li></ul><p><strong>Teste rápido:</strong> ΔΦ = 0,2 Wb em 0,1 s → ε = 2 V.</p>`,
    questions: [
      {question:'O fluxo magnético através de uma espira varia 0,2 Wb em 0,1 s. A fem induzida é:',options:['0,02 V','0,2 V','2 V','20 V','200 V'],answer:2,explanation:'ε = ΔΦ/Δt = 0,2/0,1 = 2 V. A fem é proporcional à rapidez da variação do fluxo.'},
      {question:'A lei de Faraday relaciona a fem induzida com:',options:['A carga da espira.','A taxa de variação do fluxo magnético.','A resistência do fio.','A corrente constante.','O número de cargas em repouso.'],answer:1,explanation:'A fem induzida é igual à taxa de variação do fluxo magnético. Sem variação, não há fem.'},
      {question:'A lei de Lenz afirma que a corrente induzida:',options:['Aumenta a variação do fluxo.','Opõe-se à variação do fluxo que a gerou.','Independe do fluxo.','Só existe em corrente contínua.','Elimina o campo magnético.'],answer:1,explanation:'A corrente induzida cria campo que se opõe à variação do fluxo, consequência da conservação da energia.'},
      {question:'Uma barra de 0,4 m se move a 5 m/s perpendicularmente a um campo de 0,5 T. A fem induzida é:',options:['0,1 V','0,5 V','1 V','2 V','10 V'],answer:2,explanation:'ε = BLv = 0,5 × 0,4 × 5 = 1 V.'},
      {question:'Um ímã parado dentro de uma bobina não induz corrente porque:',options:['O fluxo é nulo.','O fluxo não varia.','A bobina não tem espiras.','A corrente é alternada.','O campo é uniforme.'],answer:1,explanation:'A indução depende da variação do fluxo. Com o ímã parado, o fluxo é constante e a fem induzida é nula.'}
    ]
  },
  'fisica::Magnetismo e Eletromagnetismo::Transformadores': {
    intro: 'Transformadores alteram tensões alternadas por indução. Aprenda a relação de espiras, a conservação de potência e por que a transmissão em alta tensão reduz perdas.',
    article: `
      <section id="funcionamento"><h2>Como funciona um transformador</h2>
      <p>Um transformador tem dois enrolamentos em torno de um núcleo de ferro: o primário e o secundário. A corrente alternada no primário cria fluxo variável no núcleo, que induz fem no secundário. Só funciona com corrente alternada, pois é necessária variação de fluxo.</p>
      <p>A relação entre as tensões depende do número de espiras: U<sub>1</sub>/U<sub>2</sub> = N<sub>1</sub>/N<sub>2</sub>. Se o secundário tem mais espiras, a tensão aumenta (transformador elevador); se tem menos, a tensão diminui (abaixador).</p>
      <figure class="visual-block"><figcaption>Transformador ideal</figcaption><p>U<sub>1</sub> ÷ U<sub>2</sub> = N<sub>1</sub> ÷ N<sub>2</sub></p><p>P<sub>1</sub> = P<sub>2</sub> (ideal)</p><p>U<sub>1</sub>·i<sub>1</sub> = U<sub>2</sub>·i<sub>2</sub></p><p>Elevador: N<sub>2</sub> maior que N<sub>1</sub></p><p>Abaixador: N<sub>2</sub> menor que N<sub>1</sub></p></figure></section>
      <section id="potencia"><h2>Conservação de potência</h2>
      <p>Em um transformador ideal, a potência de entrada é igual à de saída: U<sub>1</sub>·i<sub>1</sub> = U<sub>2</sub>·i<sub>2</sub>. Se a tensão é elevada, a corrente é reduzida na mesma proporção, e vice-versa.</p>
      <p>Na prática, há perdas por efeito Joule nos enrolamentos e por histerese e correntes parasitas no núcleo. O rendimento de transformadores de potência costuma ser alto, acima de 95%.</p></section>
      <section id="transmissao"><h2>Transmissão de energia</h2>
      <p>Nas linhas de transmissão, elevar a tensão reduz a corrente para a mesma potência. Como a perda por efeito Joule é P = R·i², correntes menores reduzem muito as perdas. Por isso a energia é transmitida em alta tensão e abaixada perto dos consumidores.</p>
      <p>Se a tensão é multiplicada por 10, a corrente cai a um décimo e a perda cai a um centésimo, para a mesma resistência de linha. O transformador é essencial para viabilizar esse transporte eficiente.</p>
      <div class="lesson-note"><strong>Transformador não gera energia</strong><p>Ele troca tensão por corrente. A potência de saída nunca supera a de entrada. Um transformador que promete “energia grátis” violaria a conservação da energia.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um transformador tem 100 espiras no primário e 500 no secundário, com entrada de 110 V. Qual é a tensão de saída?</h3><ol><li>U<sub>1</sub>/U<sub>2</sub> = N<sub>1</sub>/N<sub>2</sub>.</li><li>110/U<sub>2</sub> = 100/500.</li><li>U<sub>2</sub> = 110 × 5 = 550 V.</li></ol><p>A tensão sobe para 550 V: é um transformador elevador. A corrente no secundário será menor que no primário.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Se o primário do transformador anterior recebe 2 A, qual é a corrente no secundário?</h3><ol><li>U<sub>1</sub>·i<sub>1</sub> = U<sub>2</sub>·i<sub>2</sub>.</li><li>110 × 2 = 550 × i<sub>2</sub>.</li><li>i<sub>2</sub> = 220 ÷ 550 = 0,4 A.</li></ol><p>A corrente cai de 2 A para 0,4 A. A potência de 220 W se conserva no transformador ideal.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>U<sub>1</sub>/U<sub>2</sub> = N<sub>1</sub>/N<sub>2</sub>. Ideal: U<sub>1</sub>i<sub>1</sub> = U<sub>2</sub>i<sub>2</sub>. Elevador aumenta tensão e reduz corrente; abaixador faz o contrário. Alta tensão na transmissão reduz perdas por efeito Joule.</p></section>`,
    review: `<h2>Revisão · transformadores</h2><ul><li>Só funcionam com corrente alternada.</li><li>U<sub>1</sub>/U<sub>2</sub> = N<sub>1</sub>/N<sub>2</sub>.</li><li>Ideal: P<sub>1</sub> = P<sub>2</sub>.</li><li>Elevador: mais espiras no secundário.</li><li>Alta tensão reduz perdas na transmissão.</li></ul><p><strong>Teste rápido:</strong> 100 para 500 espiras com 110 V → 550 V.</p>`,
    questions: [
      {question:'Um transformador tem 100 espiras no primário e 500 no secundário, com 110 V na entrada. A saída é:',options:['22 V','110 V','220 V','550 V','5 500 V'],answer:3,explanation:'U1/U2 = N1/N2 → 110/U2 = 100/500 → U2 = 550 V. É um elevador de tensão.'},
      {question:'Um transformador só funciona com corrente alternada porque:',options:['A corrente contínua é mais fraca.','É necessária variação de fluxo para induzir fem.','O núcleo de ferro não conduz corrente contínua.','A tensão contínua é sempre maior.','A corrente alternada não gera campo.'],answer:1,explanation:'A indução exige variação de fluxo. Na corrente contínua, o fluxo é constante e não há fem induzida no secundário.'},
      {question:'Em um transformador ideal, se a tensão dobra, a corrente:',options:['Dobra.','Quadruplica.','Cai à metade.','Permanece igual.','Torna-se nula.'],answer:2,explanation:'A potência se conserva: U1i1 = U2i2. Dobrar a tensão reduz a corrente à metade.'},
      {question:'A transmissão de energia em alta tensão é vantajosa porque:',options:['Aumenta a resistência da linha.','Reduz a corrente e, portanto, as perdas por efeito Joule.','Elimina a necessidade de transformadores.','Aumenta a potência disponível.','Diminui a tensão nos consumidores.'],answer:1,explanation:'Para a mesma potência, tensão maior implica corrente menor. Como as perdas são Ri², elas caem com o quadrado da redução da corrente.'},
      {question:'Um transformador elevador tem:',options:['Menos espiras no secundário.','Mais espiras no secundário.','Espiras iguais nos dois enrolamentos.','Apenas um enrolamento.','Núcleo de madeira.'],answer:1,explanation:'U2 é proporcional a N2. Para elevar a tensão, o secundário precisa ter mais espiras que o primário.'}
    ]
  }
};
