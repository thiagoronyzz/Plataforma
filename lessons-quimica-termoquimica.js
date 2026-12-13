// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaTermoquimica = {
  'quimica::Termoquímica, Cinética e Equilíbrio::Reações Exotérmicas e Endotérmicas': {
    intro: 'Toda reação química envolve troca de energia com o ambiente. Exotérmicas liberam calor; endotérmicas absorvem. Reconhecer isso é o ponto de partida da termoquímica.',
    article: `
      <section id="conceito"><h2>Energia nas reações</h2>
      <p>Reações químicas rompem ligações nos reagentes e formam novas ligações nos produtos. Romper exige energia; formar libera energia. O balanço entre os dois define se a reação libera ou absorve calor.</p>
      <p>Por convenção, a variação de entalpia (ΔH) é a energia trocada a pressão constante. ΔH negativo indica liberação de calor; ΔH positivo, absorção.</p>
      <p>Termoquímica estuda essas trocas, sempre considerando o sistema (reagentes e produtos) e a vizinhança (ambiente). A energia total se conserva.</p>
      <figure class="visual-block"><figcaption>Sinais de ΔH</figcaption><p>Exotérmica: ΔH < 0, libera calor</p><p>Endotérmica: ΔH > 0, absorve calor</p><p>Reagentes → produtos</p><p>Entalpia em kJ/mol</p></figure></section>
      <section id="exotermica"><h2>Reações exotérmicas</h2>
      <p>Nas exotérmicas, a entalpia dos produtos é menor que a dos reagentes. A diferença é liberada como calor, elevando a temperatura do ambiente.</p>
      <p>Exemplos: combustão do metano (ΔH = −890 kJ/mol), neutralização de ácido forte com base forte (ΔH ≈ −57 kJ/mol) e a respiração celular.</p>
      <p>Ao escrever a equação, o calor pode aparecer nos produtos: CH₄ + 2O₂ → CO₂ + 2H₂O + 890 kJ. Também se usa ΔH = −890 kJ/mol ao lado.</p>
      <div class="lesson-note"><strong>Sinal e quantidade</strong><p>O sinal indica o sentido da troca; o módulo, quanto. Dizer que uma reação “libera −890 kJ” é redundante: o correto é liberar 890 kJ, com ΔH = −890 kJ/mol.</p></div></section>
      <section id="endotermica"><h2>Reações endotérmicas</h2>
      <p>Nas endotérmicas, os produtos têm entalpia maior que os reagentes e o sistema absorve calor da vizinhança, que esfria.</p>
      <p>Exemplos: fotossíntese, decomposição do calcário (CaCO₃ → CaO + CO₂, ΔH = +178 kJ/mol) e a dissolução de nitrato de amônio em água, usada em bolsas de gelo instantâneo.</p>
      <p>Essas reações costumam precisar de aquecimento contínuo para ocorrer. Sem fornecimento de energia, tendem a não prosseguir.</p></section>
      <section id="aplicacao"><h2>Identificando o tipo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Ao dissolver NH₄NO₃ em água, a temperatura do recipiente cai de 25 °C para 8 °C. Classifique o processo e o sinal de ΔH.</h3><ol><li>A temperatura da vizinhança diminui.</li><li>Isso indica absorção de calor pelo sistema.</li><li>Processo endotérmico, com ΔH positivo.</li><li>O sistema ganha energia; a vizinhança perde.</li></ol><p>Se a temperatura subisse, seria exotérmico. A leitura do termômetro é o critério experimental mais simples para identificar o tipo de reação.</p></div>
      <p>Em embalagens autoativáveis, essa propriedade é explorada comercialmente: compressas quentes usam reações exotérmicas, como a cristalização de acetato de sódio.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Exotérmica: libera calor, ΔH negativo, ambiente esquenta. Endotérmica: absorve calor, ΔH positivo, ambiente esfria. Romper ligações consome; formar libera.</p></section>`,
    review: `<h2>Revisão · reações e calor</h2><ul><li>ΔH negativo: exotérmica.</li><li>ΔH positivo: endotérmica.</li><li>Combustão e neutralização são exotérmicas.</li><li>Fotossíntese e calcinação são endotérmicas.</li><li>Termômetro indica o tipo pelo aquecimento ou resfriamento.</li></ul><p><strong>Teste rápido:</strong> NH₄NO₃ em água esfria o meio → endotérmica, ΔH > 0.</p>`,
    questions: [
      {question:'Uma reação que libera calor para o ambiente é classificada como:',options:['endotérmica','exotérmica','isotérmica','reversível','catalítica'],answer:1,explanation:'A exotérmica transfere energia ao ambiente, com ΔH negativo.'},
      {question:'Em uma reação endotérmica, o valor de ΔH é:',options:['negativo','zero','positivo','sempre igual a 1','indeterminado'],answer:2,explanation:'O sistema absorve energia, então a entalpia dos produtos é maior: ΔH > 0.'},
      {question:'A combustão do metano (ΔH = −890 kJ/mol) é:',options:['endotérmica','exotérmica','neutra','de análise','de dissolução'],answer:1,explanation:'ΔH negativo indica liberação de 890 kJ por mol de metano queimado.'},
      {question:'Ao dissolver nitrato de amônio em água, a temperatura cai. O processo é:',options:['exotérmico','endotérmico','isotérmico','de neutralização','de combustão'],answer:1,explanation:'A queda de temperatura revela absorção de calor pelo sistema.'},
      {question:'A fotossíntese é um processo:',options:['exotérmico','endotérmico','sem troca de energia','de combustão','de neutralização'],answer:1,explanation:'Ela absorve energia luminosa e armazena energia química nos produtos, com ΔH positivo.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Entalpia e Variação de Entalpia': {
    intro: 'Entalpia representa a energia interna trocada a pressão constante. A variação ΔH mede o calor envolvido em uma reação.',
    article: `
      <section id="entalpia"><h2>O conceito de entalpia</h2>
      <p>Entalpia (H) é a soma da energia interna com o produto pressão por volume: H = U + PV. Não se mede o valor absoluto, apenas a variação.</p>
      <p>A <strong>variação de entalpia</strong> é ΔH = H_produtos − H_reagentes. Em reações a pressão constante, ΔH é igual ao calor trocado com a vizinhança.</p>
      <p>Se os produtos têm menos entalpia que os reagentes, ΔH é negativo e houve liberação de calor. Se têm mais, ΔH é positivo e houve absorção.</p>
      <figure class="visual-block"><figcaption>Leitura de ΔH</figcaption><p>ΔH = H_p − H_r</p><p>ΔH < 0: exotérmica</p><p>ΔH > 0: endotérmica</p><p>ΔH depende da quantidade de matéria</p></figure></section>
      <section id="estado"><h2>H depende do estado físico</h2>
      <p>A entalpia depende do estado de agregação: água líquida e vapor têm entalpias diferentes. Por isso, equações termoquímicas indicam os estados: H₂(g), H₂O(l), H₂O(v).</p>
      <p>Vaporizar 1 mol de água exige 44 kJ a 25 °C. Formar água como vapor libera menos energia que formar água líquida, diferença igual a esse valor.</p>
      <p>Também importa a variedade alotrópica: grafita e diamante têm entalpias diferentes. Os valores tabelados adotam formas padrão a 25 °C e 1 atm.</p>
      <div class="lesson-note"><strong>Condições padrão</strong><p>O estado padrão é a forma mais estável da substância a 1 bar (ou 1 atm, na convenção antiga) e temperatura especificada, geralmente 25 °C. Não é o mesmo que CNTP.</p></div></section>
      <section id="proporcional"><h2>Proporcionalidade e coeficientes</h2>
      <p>ΔH é proporcional à quantidade de matéria. A equação H₂ + ½O₂ → H₂O (l) tem ΔH = −286 kJ/mol de água; para 2H₂ + O₂ → 2H₂O, ΔH = −572 kJ.</p>
      <p>Ao inverter uma equação, o sinal de ΔH inverte. Ao multiplicar os coeficientes, ΔH é multiplicado pelo mesmo fator.</p>
      <p>Essas regras permitem combinar equações, o que é a base da lei de Hess para cálculos indiretos.</p></section>
      <section id="aplicacao"><h2>Calculando ΔH</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dada N₂ + 3H₂ → 2NH₃ com ΔH = −92 kJ, qual o ΔH para 4NH₃ → 2N₂ + 6H₂?</h3><ol><li>A equação dada forma 2 mols de NH₃ com −92 kJ.</li><li>A nova equação é a inversa, multiplicada por 2.</li><li>Inverter: +92 kJ para 2NH₃ → N₂ + 3H₂.</li><li>Multiplicar por 2: +184 kJ para 4NH₃ → 2N₂ + 6H₂.</li></ol><p>O processo é endotérmico no sentido inverso, o que faz sentido: decompor amônia exige a energia antes liberada na síntese.</p></div>
      <p>Na indústria, conhecer ΔH dimensiona trocadores de calor e define se o reator precisa de aquecimento ou resfriamento para manter a temperatura de operação.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>ΔH = H_p − H_r. Negativo: exotérmica; positivo: endotérmica. Depende do estado físico e da quantidade. Inverter troca o sinal; multiplicar multiplica ΔH.</p></section>`,
    review: `<h2>Revisão · entalpia</h2><ul><li>ΔH = H_produtos − H_reagentes.</li><li>Só a variação é mensurável.</li><li>Estado físico altera a entalpia.</li><li>Inverter a equação inverte o sinal de ΔH.</li><li>Multiplicar coeficientes multiplica ΔH.</li></ul><p><strong>Teste rápido:</strong> N₂ + 3H₂ → 2NH₃ (−92 kJ) invertida e dobrada dá +184 kJ.</p>`,
    questions: [
      {question:'A variação de entalpia é calculada por:',options:['H_reagentes − H_produtos','H_produtos − H_reagentes','P × V','m × c × ΔT','ΔH = 0 sempre'],answer:1,explanation:'ΔH mede a diferença entre produtos e reagentes.'},
      {question:'Um ΔH negativo indica reação:',options:['endotérmica','exotérmica','sem troca de calor','reversível','catalisada'],answer:1,explanation:'Os produtos têm menor entalpia e o excesso é liberado como calor.'},
      {question:'Ao inverter uma equação termoquímica, o valor de ΔH:',options:['dobra','não muda','troca de sinal','vira zero','divide por 2'],answer:2,explanation:'Se a reação libera calor no sentido direto, absorve no sentido inverso.'},
      {question:'Por que as equações termoquímicas indicam o estado físico?',options:['para balancear','porque a entalpia depende do estado','para indicar cor','porque muda a massa','por convenção estética'],answer:1,explanation:'Água líquida e vapor têm entalpias diferentes, o que altera o ΔH.'},
      {question:'Se 2H₂ + O₂ → 2H₂O tem ΔH = −572 kJ, então H₂ + ½O₂ → H₂O tem ΔH igual a:',options:['−286 kJ','−572 kJ','+286 kJ','+572 kJ','−1144 kJ'],answer:0,explanation:'Dividindo os coeficientes por 2, o ΔH também é dividido por 2.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Gráficos de Energia': {
    intro: 'Diagramas de energia tornam visível a diferença entre reagentes e produtos. Saber lê-los resolve questões de termoquímica sem contas longas.',
    article: `
      <section id="diagrama"><h2>Como é um diagrama de energia</h2>
      <p>No eixo vertical fica a entalpia (H) e no horizontal, o caminho da reação. Os reagentes aparecem à esquerda e os produtos à direita, cada nível indicando a entalpia daquela espécie.</p>
      <p>A distância vertical entre os dois níveis é o ΔH. Se os produtos estão abaixo, ΔH é negativo; se acima, positivo.</p>
      <p>O pico entre eles representa a energia de ativação, a barreira que as moléculas precisam superar para reagir. Sem essa energia mínima, a colisão não gera produtos.</p>
      <figure class="visual-block"><figcaption>Elementos do gráfico</figcaption><p>Eixo y: entalpia H</p><p>Reagentes à esquerda, produtos à direita</p><p>ΔH: diferença entre os níveis</p><p>Pico: energia de ativação</p></figure></section>
      <section id="exo"><h2>Gráfico de reação exotérmica</h2>
      <p>Na exotérmica, os produtos ficam em nível inferior. A seta desce dos reagentes aos produtos, indicando liberação de energia.</p>
      <p>A energia de ativação é a altura do pico em relação aos reagentes. Depois do pico, o sistema desce a um nível mais baixo, liberando o excedente.</p>
      <p>Mesmo sendo favorável, a reação pode não ocorrer espontaneamente à temperatura ambiente se a barreira for alta — é o caso de muitos combustíveis, que só queimam com ignição.</p>
      <div class="lesson-note"><strong>Catalisador não muda ΔH</strong><p>O catalisador reduz a energia de ativação, tornando o caminho mais fácil, mas não altera os níveis de reagentes e produtos. Portanto, não muda ΔH nem o rendimento final.</p></div></section>
      <section id="endo"><h2>Gráfico de reação endotérmica</h2>
      <p>Na endotérmica, os produtos ficam em nível superior. O sistema absorve a diferença de energia da vizinhança para completar a transformação.</p>
      <p>A energia de ativação é medida do nível dos reagentes ao pico; o ΔH, da diferença entre produtos e reagentes. Em gráficos assim, o pico é ainda mais alto que os produtos.</p>
      <p>Decomposições térmicas seguem esse padrão: CaCO₃ → CaO + CO₂ exige cerca de 178 kJ por mol e precisa de forno em alta temperatura.</p></section>
      <section id="aplicacao"><h2>Lendo o gráfico</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um diagrama, os reagentes estão em 200 kJ, o pico em 260 kJ e os produtos em 150 kJ. Determine ΔH e a energia de ativação.</h3><ol><li>ΔH = 150 − 200 = −50 kJ.</li><li>Reação exotérmica, pois ΔH é negativo.</li><li>Energia de ativação = 260 − 200 = 60 kJ.</li><li>A energia liberada total é 50 kJ por mol.</li></ol><p>Se um catalisador baixasse o pico para 230 kJ, a ativação cairia para 30 kJ, mas ΔH continuaria −50 kJ. Essa distinção é cobrada com frequência.</p></div>
      <p>Diagramas de energia também aparecem em estudos de mecanismos, mostrando etapas intermediárias e a etapa determinante da velocidade da reação.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>ΔH é a diferença entre os níveis de produtos e reagentes. Pico indica energia de ativação. Exotérmica desce, endotérmica sobe. Catalisador reduz o pico, não o ΔH.</p></section>`,
    review: `<h2>Revisão · gráficos de energia</h2><ul><li>Eixo y: entalpia.</li><li>ΔH = H_produtos − H_reagentes.</li><li>Pico = energia de ativação.</li><li>Catalisador baixa o pico, não altera ΔH.</li><li>Exotérmica: produtos abaixo dos reagentes.</li></ul><p><strong>Teste rápido:</strong> reagentes 200 kJ, produtos 150 kJ → ΔH = −50 kJ.</p>`,
    questions: [
      {question:'Em um diagrama de energia, a diferença de nível entre produtos e reagentes representa:',options:['a energia de ativação','o ΔH','a entropia','a constante de equilíbrio','a massa'],answer:1,explanation:'O ΔH é a variação de entalpia entre os dois estados.'},
      {question:'O pico do diagrama corresponde à:',options:['energia de ativação','entalpia dos produtos','energia de ligação','constante de velocidade','variação de massa'],answer:0,explanation:'É a barreira energética mínima para que a reação ocorra.'},
      {question:'Um catalisador, no diagrama de energia:',options:['aumenta o ΔH','diminui o ΔH','reduz a energia de ativação sem alterar ΔH','elimina os produtos','inverte os níveis'],answer:2,explanation:'Ele oferece um caminho alternativo com menor barreira, sem mudar os estados inicial e final.'},
      {question:'Em uma reação endotérmica, os produtos aparecem:',options:['abaixo dos reagentes','acima dos reagentes','no mesmo nível','no pico','fora do gráfico'],answer:1,explanation:'Com ΔH positivo, a entalpia dos produtos é maior.'},
      {question:'Se os reagentes estão em 300 kJ e os produtos em 420 kJ, o ΔH é:',options:['−120 kJ','+120 kJ','+720 kJ','−720 kJ','zero'],answer:1,explanation:'ΔH = 420 − 300 = +120 kJ, caracterizando processo endotérmico.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Lei de Hess': {
    intro: 'A lei de Hess permite calcular ΔH de reações que não ocorrem diretamente, somando etapas conhecidas. A entalpia é função de estado.',
    article: `
      <section id="principio"><h2>Entalpia é função de estado</h2>
      <p>A entalpia depende apenas do estado inicial e final, não do caminho percorrido. Essa é a base da lei de Hess, proposta em 1840: o ΔH de uma reação é a soma dos ΔH das etapas em que ela pode ser dividida.</p>
      <p>É análoga a uma viagem: a diferença de altitude entre duas cidades é a mesma, seja qual for o trajeto. O que importa é o ponto de partida e o de chegada.</p>
      <p>Por isso, um ΔH desconhecido pode ser obtido combinando equações conhecidas, desde que a soma resulte na equação desejada.</p>
      <figure class="visual-block"><figcaption>Regras de manipulação</figcaption><p>Inverter equação: troca o sinal de ΔH</p><p>Multiplicar coeficientes: multiplica ΔH</p><p>Somar equações: somam-se os ΔH</p><p>Substâncias que aparecem dos dois lados se cancelam</p></figure></section>
      <section id="metodo"><h2>Método de resolução</h2>
      <p>Primeiro, escreva a equação-alvo. Depois, ajuste cada equação dada (invertendo, multiplicando) para que os reagentes e produtos coincidam com a alvo.</p>
      <p>Some as equações, cancelando espécies que aparecem nos dois lados, e some os ΔH com os respectivos sinais e fatores. Confira se a soma reproduz exatamente a equação-alvo.</p>
      <p>Um erro comum é inverter a equação e esquecer de trocar o sinal. Outro é multiplicar os coeficientes sem multiplicar o ΔH.</p>
      <div class="lesson-note"><strong>Por que é útil</strong><p>Muitas reações são difíceis de medir diretamente, como a formação do CO a partir do carbono. Combinando combustões conhecidas, chega-se ao valor sem experimento direto.</p></div></section>
      <section id="exemplo"><h2>Uma aplicação clássica</h2>
      <p>Para obter C(graf) + ½O₂ → CO, usam-se: C + O₂ → CO₂ (ΔH = −394 kJ) e CO + ½O₂ → CO₂ (ΔH = −283 kJ).</p>
      <p>Invertendo a segunda: CO₂ → CO + ½O₂ com ΔH = +283 kJ. Somando com a primeira, CO₂ se cancela e resta C + ½O₂ → CO.</p>
      <p>O ΔH final é −394 + 283 = −111 kJ/mol. O valor é coerente: a combustão incompleta libera menos energia que a completa.</p></section>
      <section id="aplicacao"><h2>Aplicando a lei de Hess</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dadas: (1) H₂ + ½O₂ → H₂O(l), ΔH = −286 kJ; (2) H₂O₂(l) → H₂O(l) + ½O₂, ΔH = −99 kJ. Calcule o ΔH de H₂ + O₂ → H₂O₂(l).</h3><ol><li>A equação-alvo tem H₂O₂ como produto, então invertemos (2): H₂O(l) + ½O₂ → H₂O₂(l), ΔH = +99 kJ.</li><li>Somamos com (1): H₂ + ½O₂ → H₂O(l).</li><li>A água se cancela: resta H₂ + O₂ → H₂O₂(l).</li><li>ΔH = −286 + 99 = −187 kJ.</li></ol><p>A formação do peróxido libera menos energia que a da água, o que explica sua reatividade: ele tende a se decompor formando água e oxigênio.</p></div>
      <p>Na engenharia, a lei de Hess permite estimar calores de reação para processos industriais sem executar cada combinação experimentalmente.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Entalpia é função de estado. Some etapas com seus ΔH. Inverter troca o sinal; multiplicar multiplica o ΔH. Cancele as espécies comuns e confira a equação final.</p></section>`,
    review: `<h2>Revisão · lei de Hess</h2><ul><li>ΔH depende só dos estados inicial e final.</li><li>ΔH total = soma dos ΔH das etapas.</li><li>Inverter equação troca o sinal.</li><li>Multiplicar coeficientes multiplica ΔH.</li><li>C(graf) + ½O₂ → CO: ΔH = −111 kJ.</li></ul><p><strong>Teste rápido:</strong> −286 + 99 = −187 kJ para formar H₂O₂ a partir de H₂ e O₂.</p>`,
    questions: [
      {question:'A lei de Hess se baseia no fato de que a entalpia é:',options:['função de estado','dependente do caminho','sempre positiva','constante','igual ao calor de ativação'],answer:0,explanation:'Depende apenas dos estados inicial e final, não do caminho da reação.'},
      {question:'Ao inverter uma equação em um cálculo de Hess, deve-se:',options:['manter o ΔH','trocar o sinal do ΔH','dobrar o ΔH','dividir o ΔH por 2','zerar o ΔH'],answer:1,explanation:'O sentido inverso tem variação de entalpia de sinal contrário.'},
      {question:'Se uma equação é multiplicada por 3, seu ΔH:',options:['não muda','é dividido por 3','é multiplicado por 3','troca de sinal','vira zero'],answer:2,explanation:'ΔH é proporcional à quantidade de matéria, então acompanha o fator.'},
      {question:'Dadas C + O₂ → CO₂ (−394 kJ) e CO + ½O₂ → CO₂ (−283 kJ), o ΔH de C + ½O₂ → CO é:',options:['−677 kJ','−111 kJ','+111 kJ','−394 kJ','+677 kJ'],answer:1,explanation:'−394 + 283 = −111 kJ, invertendo a segunda equação.'},
      {question:'A lei de Hess é útil principalmente porque:',options:['dispensa balanceamento','permite obter ΔH de reações difíceis de medir','calcula massas molares','determina pH','mede volumes'],answer:1,explanation:'Combina reações conhecidas para chegar ao valor de uma reação não medida diretamente.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Energia de Ligação e Cálculo de ΔH': {
    intro: 'Calcular ΔH pela energia de ligação é somar o que se gasta para romper e o que se libera ao formar. É um método direto e muito cobrado em provas.',
    article: `
      <section id="conceito"><h2>Energia de ligação</h2>
      <p>Energia de ligação é a energia necessária para romper 1 mol de determinada ligação, em fase gasosa. Quanto mais forte a ligação, maior a energia e mais estável a molécula.</p>
      <p>Valores típicos: H–H = 436 kJ/mol; Cl–Cl = 243 kJ/mol; H–Cl = 431 kJ/mol; C–H = 413 kJ/mol; O=O = 498 kJ/mol; C=O em CO₂ = 799 kJ/mol.</p>
      <p>Romper ligações é sempre endotérmico (ΔH positivo); formar ligações é exotérmico (ΔH negativo). O sinal do balanço final decide o caráter da reação.</p>
      <figure class="visual-block"><figcaption>Balanço de ligações</figcaption><p>ΔH = Σ(energia das ligações rompidas)</p><p>− Σ(energia das ligações formadas)</p><p>Romper: absorve</p><p>Formar: libera</p></figure></section>
      <section id="calculo"><h2>Como calcular</h2>
      <p>Escreva a estrutura de cada substância, conte as ligações rompidas nos reagentes e as formadas nos produtos, multiplique pelas energias e aplique a fórmula.</p>
      <p>Para H₂ + Cl₂ → 2HCl: rompem 1 H–H (436) e 1 Cl–Cl (243), total 679 kJ; formam 2 H–Cl (2 × 431 = 862 kJ). ΔH = 679 − 862 = −183 kJ.</p>
      <p>O resultado exotérmico é coerente: a molécula de HCl é mais estável que os gases separados, e a reação libera calor.</p>
      <div class="lesson-note"><strong>Use dados em fase gasosa</strong><p>A energia de ligação é definida para espécies gasosas. Se água for formada como líquido, é preciso considerar a condensação (cerca de −44 kJ/mol), o que exige dado adicional.</p></div></section>
      <section id="estruturas"><h2>Contando ligações com estruturas</h2>
      <p>No metano CH₄, há 4 ligações C–H. Na combustão CH₄ + 2O₂ → CO₂ + 2H₂O, rompem-se 4 C–H e 2 O=O; formam-se 2 C=O (no CO₂) e 4 O–H (nas duas águas).</p>
      <p>Cálculo: rompidas = 4(413) + 2(498) = 1 652 + 996 = 2 648 kJ; formadas = 2(799) + 4(463) = 1 598 + 1 852 = 3 450 kJ.</p>
      <p>ΔH = 2 648 − 3 450 = −802 kJ/mol. O valor aproximado confere com o dado experimental (−890 kJ/mol), com diferença devida a valores médios de ligação.</p></section>
      <section id="aplicacao"><h2>Aplicando o método</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Calcule o ΔH da reação N₂ + 3H₂ → 2NH₃, sabendo N≡N = 945 kJ/mol, H–H = 436 kJ/mol e N–H = 391 kJ/mol.</h3><ol><li>Rompem: 1 N≡N (945) + 3 H–H (3 × 436 = 1 308) = 2 253 kJ.</li><li>Formam: 2NH₃ têm 6 ligações N–H = 6 × 391 = 2 346 kJ.</li><li>ΔH = 2 253 − 2 346 = −93 kJ.</li><li>Reação exotérmica, coerente com o valor experimental de −92 kJ/mol.</li></ol><p>A proximidade com o dado real mostra que valores médios de ligação são uma boa aproximação para reações em fase gasosa.</p></div>
      <p>Esse método é usado em química computacional e na avaliação preliminar de rotas industriais, antes de medidas calorimétricas precisas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>ΔH = energia das ligações rompidas − energia das formadas. Romper absorve; formar libera. Conte as ligações pelas estruturas e multiplique pelos valores médios.</p></section>`,
    review: `<h2>Revisão · energia de ligação</h2><ul><li>Energia para romper 1 mol de ligação gasosa.</li><li>Romper: endotérmico; formar: exotérmico.</li><li>ΔH = rompidas − formadas.</li><li>H₂ + Cl₂ → 2HCl: ΔH = −183 kJ.</li><li>Valores médios dão boa aproximação.</li></ul><p><strong>Teste rápido:</strong> N₂ + 3H₂ → 2NH₃: 2 253 − 2 346 = −93 kJ.</p>`,
    questions: [
      {question:'A energia de ligação é a energia necessária para:',options:['formar 1 mol de ligação','romper 1 mol de ligação em fase gasosa','fundir um sólido','dissolver um sal','ionizar um átomo'],answer:1,explanation:'É definida como a energia para romper um mol de ligações no estado gasoso.'},
      {question:'No cálculo de ΔH por energias de ligação, usa-se:',options:['formadas − rompidas','rompidas − formadas','apenas as rompidas','apenas as formadas','a soma das duas'],answer:1,explanation:'Gasta-se energia para romper e libera-se ao formar; o balanço é rompidas menos formadas.'},
      {question:'Para H₂ + Cl₂ → 2HCl, com H–H = 436, Cl–Cl = 243 e H–Cl = 431 kJ/mol, o ΔH é:',options:['−183 kJ','+183 kJ','−679 kJ','+862 kJ','−862 kJ'],answer:0,explanation:'(436 + 243) − 2(431) = 679 − 862 = −183 kJ.'},
      {question:'Romper ligações químicas é um processo:',options:['exotérmico','endotérmico','isotérmico','espontâneo sempre','nuclear'],answer:1,explanation:'É necessário fornecer energia para separar os átomos ligados.'},
      {question:'Na combustão do metano, o número de ligações C=O formadas é:',options:['1','2','3','4','8'],answer:1,explanation:'Forma-se 1 mol de CO₂, e cada molécula tem duas ligações C=O: total de 2 ligações formadas.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Entalpia de Formação e Combustão': {
    intro: 'Entalpias padrão de formação e de combustão são os dados tabelados mais usados em termoquímica. Com elas, calcula-se o ΔH de quase qualquer reação.',
    article: `
      <section id="formacao"><h2>Entalpia padrão de formação</h2>
      <p>Entalpia padrão de formação (ΔH°f) é a variação de entalpia na formação de 1 mol da substância a partir de seus elementos, em suas formas mais estáveis, no estado padrão.</p>
      <p>Por definição, a entalpia de formação de substâncias simples na forma padrão é zero: O₂(g), H₂(g), C(grafita), N₂(g), Fe(s).</p>
      <p>Exemplos: H₂O(l): −286 kJ/mol; CO₂(g): −394 kJ/mol; CH₄(g): −75 kJ/mol; NH₃(g): −46 kJ/mol; C₂H₅OH(l): −278 kJ/mol.</p>
      <figure class="visual-block"><figcaption>Fórmulas</figcaption><p>ΔH = ΣΔH°f(produtos) − ΣΔH°f(reagentes)</p><p>Elementos na forma padrão: ΔH°f = 0</p><p>Combustão: sempre exotérmica</p><p>ΔH°c da água não se define</p></figure></section>
      <section id="combustao"><h2>Entalpia de combustão</h2>
      <p>Entalpia padrão de combustão (ΔH°c) é o calor liberado na combustão completa de 1 mol da substância, com O₂, formando CO₂(g) e H₂O(l) como produtos de referência.</p>
      <p>Valores: metano −890 kJ/mol; etanol −1 367 kJ/mol; octano −5 471 kJ/mol; hidrogênio −286 kJ/mol (formando água líquida).</p>
      <p>Comparar combustíveis por grama é mais justo que por mol: o hidrogênio libera 143 kJ/g, o metano 55,6 kJ/g e o etanol 29,7 kJ/g. Por isso o H₂ é atrativo como combustível.</p>
      <div class="lesson-note"><strong>Cuidado com a referência</strong><p>Se a água for gasosa, o calor liberado é menor em 44 kJ/mol. Ler o estado físico nos dados é essencial para acertar a alternativa.</p></div></section>
      <section id="calculo"><h2>Calculando com dados tabelados</h2>
      <p>Aplica-se ΔH = ΣΔH°f(produtos) − ΣΔH°f(reagentes), multiplicando cada valor pelo coeficiente da equação balanceada.</p>
      <p>Para CH₄ + 2O₂ → CO₂ + 2H₂O(l): produtos = −394 + 2(−286) = −966; reagentes = −75 + 0 = −75; ΔH = −966 − (−75) = −891 kJ/mol.</p>
      <p>O resultado coincide com o valor experimental de combustão do metano, o que valida o uso das entalpias de formação.</p></section>
      <section id="aplicacao"><h2>Aplicando os dados</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Calcule o ΔH da combustão do etanol: C₂H₅OH(l) + 3O₂ → 2CO₂ + 3H₂O(l), com ΔH°f: etanol −278, CO₂ −394, água −286 kJ/mol.</h3><ol><li>Produtos: 2(−394) + 3(−286) = −788 − 858 = −1 646 kJ.</li><li>Reagentes: −278 + 0 = −278 kJ.</li><li>ΔH = −1 646 − (−278) = −1 368 kJ/mol.</li><li>Por grama (46 g/mol): 1 368/46 ≈ 29,7 kJ/g.</li></ol><p>O etanol libera menos energia por grama que a gasolina (cerca de 44 kJ/g), o que explica o maior consumo em veículos movidos a etanol.</p></div>
      <p>Esses cálculos orientam a escolha de combustíveis, o dimensionamento de caldeiras e a análise do poder calorífico de biomassas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>ΔH°f de elementos na forma padrão = 0. ΔH = Σprodutos − Σreagentes. Combustão de referência gera CO₂(g) e H₂O(l). Compare combustíveis por grama, não por mol.</p></section>`,
    review: `<h2>Revisão · formação e combustão</h2><ul><li>ΔH°f: formação de 1 mol a partir dos elementos.</li><li>Elementos na forma padrão têm ΔH°f = 0.</li><li>ΔH = Σprodutos − Σreagentes.</li><li>Combustão libera calor (ΔH negativo).</li><li>H₂: 143 kJ/g; metano 55,6 kJ/g; etanol 29,7 kJ/g.</li></ul><p><strong>Teste rápido:</strong> combustão do metano: −966 − (−75) = −891 kJ/mol.</p>`,
    questions: [
      {question:'A entalpia padrão de formação do O₂(g) é:',options:['−286 kJ/mol','−394 kJ/mol','0','+44 kJ/mol','−890 kJ/mol'],answer:2,explanation:'Substâncias simples na forma mais estável, no estado padrão, têm entalpia de formação zero.'},
      {question:'O cálculo de ΔH a partir de entalpias de formação usa:',options:['Σreagentes − Σprodutos','Σprodutos − Σreagentes','apenas os reagentes','apenas os produtos','a média das entalpias'],answer:1,explanation:'ΔH = soma das entalpias de formação dos produtos menos a dos reagentes.'},
      {question:'Na combustão completa de um hidrocarboneto, os produtos de referência são:',options:['CO e H₂','CO₂ e H₂O(l)','C e H₂','CO₂ e H₂O(g)','apenas CO₂'],answer:1,explanation:'A entalpia padrão de combustão considera CO₂ gasoso e água líquida.'},
      {question:'Se a água fosse considerada gasosa, o calor liberado na combustão seria:',options:['maior','menor','igual','zero','negativo'],answer:1,explanation:'Vaporizar a água consome 44 kJ/mol, reduzindo o calor liberado.'},
      {question:'O combustível que libera mais energia por grama, entre os citados, é:',options:['etanol','metano','hidrogênio','octano','carvão'],answer:2,explanation:'O hidrogênio libera cerca de 143 kJ/g, o maior valor por unidade de massa.'}
    ]
  }
};
