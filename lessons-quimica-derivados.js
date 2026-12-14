// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaDerivados = {
  'quimica::Ligações, Reações e Funções Inorgânicas::Linguagem Química: Fórmulas, Símbolos e Equações': {
    intro: 'A química tem escrita própria: fórmulas, símbolos de estado físico e setas. Ler essa linguagem é condição para entender qualquer reação.',
    article: `
      <section id="formulas"><h2>Fórmulas</h2>
      <p>A fórmula molecular informa quantos átomos de cada elemento há na substância: H₂O, CO₂, C₆H₁₂O₆. O índice subscrito multiplica apenas o elemento anterior; o coeficiente, colocado antes, multiplica a molécula inteira: 3 H₂O são 6 átomos de H e 3 de O.</p>
      <p>A fórmula estrutural mostra as ligações (H—O—H); a eletrônica (Lewis) mostra os pares de elétrons. Íons são indicados com carga: Na⁺, Cl⁻, Ca²⁺, SO₄²⁻.</p></section>
      <section id="simbolos"><h2>Símbolos de estado e de reação</h2>
      <p>Entre parênteses, indica-se o estado físico: (s) sólido, (l) líquido, (g) gás, (aq) dissolvido em água. Exemplo: NaCl(s) → Na⁺(aq) + Cl⁻(aq).</p>
      <p>A seta → indica reação direta; ⇌, equilíbrio; ↓, precipitado; ↑, gás liberado. Sobre a seta podem aparecer condições: temperatura (Δ), catalisador ou solvente.</p></section>
      <section id="equacoes"><h2>Escrever e balancear</h2>
      <p>Uma equação só está pronta quando o número de átomos de cada elemento é igual nos dois lados — Lei de Lavoisier. Balanceie por tentativa, começando por metais, depois ametais, hidrogênio e oxigênio.</p>
      <p>Exemplo: CH₄ + O₂ → CO₂ + H₂O. Há 4 H à esquerda, logo 2 H₂O; ficam 4 O à direita, logo 2 O₂: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Confira: C 1/1, H 4/4, O 4/4.</p>
      <figure class="visual-block"><figcaption>Leitura de uma equação</figcaption><p>2 H₂(g) + O₂(g) → 2 H₂O(l)</p><p>Coeficiente 2: duas moléculas de H₂</p><p>Índice 2: dois átomos de H por molécula</p><p>(g)/(l): estados físicos</p></figure></section>`,
    review: `<h2>Revisão · linguagem química</h2><ul><li>Índice multiplica o elemento; coeficiente multiplica a molécula.</li><li>(s), (l), (g), (aq) indicam estado físico.</li><li>→ reação direta; ⇌ equilíbrio; ↓ precipitado; ↑ gás.</li><li>Balancear = igualar átomos dos dois lados.</li></ul><p><strong>Teste rápido:</strong> 3 H₂O tem 6 átomos de hidrogênio.</p>`,
    questions: [
      {question:'Em 3 H₂O, o número total de átomos de hidrogênio é:',options:['2','3','5','6','9'],answer:3,explanation:'3 moléculas × 2 átomos de H = 6.'},
      {question:'A notação (aq) indica substância:',options:['sólida','gasosa','dissolvida em água','pura líquida','em equilíbrio'],answer:2,explanation:'(aq) significa aquoso, dissolvido em água.'},
      {question:'A equação CH₄ + 2 O₂ → CO₂ + 2 H₂O está balanceada porque:',options:['tem dois reagentes','o número de átomos de cada elemento é igual nos dois lados','há gás carbônico','usa coeficientes inteiros','a soma dos índices é par'],answer:1,explanation:'O balanceamento exige conservação de átomos: C 1/1, H 4/4, O 4/4.'},
      {question:'O símbolo ⇌ em uma equação indica:',options:['reação completa','equilíbrio químico','precipitação','liberação de gás','ausência de reação'],answer:1,explanation:'⇌ representa reação reversível em equilíbrio.'},
      {question:'Na fórmula Ca₃(PO₄)₂, o número de átomos de oxigênio é:',options:['4','6','8','10','12'],answer:2,explanation:'O grupo (PO₄) aparece duas vezes: 2 × 4 = 8 átomos de oxigênio.'}
    ]
  },
  'quimica::Química Ambiental::Tratamento de Água e Efluentes': {
    intro: 'Entre o rio e a torneira há etapas químicas e físicas. Entender coagulação, filtração e desinfecção explica por que a água tratada é segura — e o que o esgoto exige.',
    article: `
      <section id="eta"><h2>Estação de tratamento de água</h2>
      <p>A água captada recebe coagulante — sulfato de alumínio ou cloreto férrico — que desestabiliza partículas suspensas. Com cal, ajusta-se o pH para formar flocos: é a floculação.</p>
      <p>Depois vêm a decantação (os flocos sedimentam), a filtração em areia e carvão e a desinfecção com cloro, ozônio ou luz ultravioleta. Fluoretação previne cárie. O cloro deixa residual que protege a água na rede.</p></section>
      <section id="ete"><h2>Tratamento de esgoto</h2>
      <p>O tratamento é dividido em níveis. <strong>Preliminar:</strong> gradeamento e remoção de areia. <strong>Primário:</strong> decantação, removendo sólidos suspensos. <strong>Secundário:</strong> microrganismos consomem matéria orgânica (lodo ativado, filtro biológico). <strong>Terciário:</strong> remoção de nutrientes, patógenos ou poluentes específicos.</p>
      <p>O parâmetro que mede matéria orgânica é a DBO (demanda bioquímica de oxigênio): quanto maior, mais oxigênio os microrganismos consomem e maior o risco de asfixia da vida aquática.</p></section>
      <section id="impacto"><h2>Do esgoto ao rio</h2>
      <p>Esgoto sem tratamento lança carga orgânica e nutrientes, provocando eutrofização: excesso de nitrogênio e fósforo, proliferação de algas, queda de oxigênio e morte de peixes. Também carrega patógenos e metais.</p>
      <p>Soluções combinam coleta, tratamento e reuso. O lodo do tratamento pode virar biogás e fertilizante, desde que controlados contaminantes — exemplo de resíduo que se converte em insumo.</p></section>`,
    review: `<h2>Revisão · água e efluentes</h2><ul><li>ETA: coagulação, floculação, decantação, filtração, desinfecção.</li><li>Cloro deixa residual protetor na rede.</li><li>ETE: preliminar, primário, secundário, terciário.</li><li>DBO alta indica muita matéria orgânica.</li></ul><p><strong>Teste rápido:</strong> eutrofização decorre de excesso de nutrientes, sobretudo N e P.</p>`,
    questions: [
      {question:'O sulfato de alumínio é usado na ETA principalmente para:',options:['desinfetar','coagular partículas e formar flocos','fluoretar','corrigir a cor','remover metais pesados'],answer:1,explanation:'O coagulante desestabiliza partículas, permitindo a formação de flocos.'},
      {question:'A etapa em que microrganismos consomem matéria orgânica é o tratamento:',options:['preliminar','primário','secundário','terciário','de desinfecção'],answer:2,explanation:'No tratamento secundário, o consórcio biológico degrada a matéria orgânica.'},
      {question:'DBO elevada em um corpo d’água indica:',options:['água potável','muita matéria orgânica e risco de queda de oxigênio','ausência de vida','excesso de oxigênio','pH neutro'],answer:1,explanation:'Mais matéria orgânica implica maior consumo de oxigênio pelos decompositores.'},
      {question:'A eutrofização é provocada principalmente por excesso de:',options:['oxigênio','nitrogênio e fósforo','cloro','cálcio','areia'],answer:1,explanation:'Nutrientes em excesso causam proliferação de algas e queda de oxigênio.'},
      {question:'Manter cloro residual na rede de distribuição serve para:',options:['dar sabor','proteger contra contaminação ao longo da rede','aumentar a dureza','reduzir o pH','remover flúor'],answer:1,explanation:'O residual protege a água contra contaminação posterior ao tratamento.'}
    ]
  },
  'quimica::Química Ambiental::Química Verde e Processos Industriais': {
    intro: 'Produzir com menos resíduo é decisão química, não só ambiental. Economia atômica, catálise e escolha de solvente mostram como medir e melhorar um processo.',
    article: `
      <section id="principios"><h2>Prevenir, não remediar</h2>
      <p>A química verde propõe doze princípios. Os centrais: prevenir resíduos em vez de tratá-los; maximizar a incorporação de átomos dos reagentes ao produto; usar rotas com substâncias menos tóxicas; preferir catálise a reagentes estequiométricos; economizar energia; usar matérias-primas renováveis.</p>
      <p>Também orientam o desenho: produtos que se degradem após o uso, análise em tempo real para evitar excesso de reagente e prevenção de acidentes.</p></section>
      <section id="economia"><h2>Economia atômica</h2>
      <p>Economia atômica (EA) = massa molar do produto desejado ÷ soma das massas molares dos reagentes. Mede quanto da massa de reagente virou produto.</p>
      <p>Exemplo: na síntese em que 100 g de reagentes geram 60 g de produto e 40 g de subproduto, EA = 60%. Uma rota alternativa com EA = 90% gera dez vezes menos resíduo para a mesma quantidade de produto.</p></section>
      <section id="industria"><h2>Casos industriais</h2>
      <p>O processo de contato para ácido sulfúrico usa catalisador de vanádio (V₂O₅) para acelerar a oxidação do SO₂, reduzindo energia e aumentando rendimento. A produção de amônia pelo processo Haber-Bosch usa catalisador de ferro e alta pressão; consome muita energia, mas sustenta a produção de fertilizantes.</p>
      <p>Substituir solventes clorados por água ou fluidos supercríticos, recuperar calor e reaproveitar catalisadores são decisões que reduzem custo e emissão. Indicadores como intensidade de carbono e geração de resíduo por tonelada tornam a comparação objetiva.</p></section>`,
    review: `<h2>Revisão · química verde</h2><ul><li>Prevenir resíduo é melhor que tratá-lo.</li><li>Economia atômica mede a massa de reagente que vira produto.</li><li>Catálise reduz energia e aumenta rendimento.</li><li>Solvente e fonte de energia pesam no impacto do processo.</li></ul><p><strong>Teste rápido:</strong> EA = massa do produto ÷ massa total de reagentes.</p>`,
    questions: [
      {question:'Economia atômica de 60% significa que:',options:['60% dos reagentes viraram o produto desejado','60% do produto é impuro','o rendimento foi de 40%','o processo consome 60% de energia','60% do catalisador foi recuperado'],answer:0,explanation:'EA mede a fração da massa de reagentes incorporada ao produto desejado.'},
      {question:'O uso de catalisador em processos industriais contribui para a química verde porque:',options:['aumenta a massa de resíduo','reduz a energia necessária e melhora o rendimento','elimina a necessidade de controle','substitui a estequiometria','aumenta a toxicidade'],answer:1,explanation:'Catálise reduz barreira energética, poupando energia e evitando excesso de reagente.'},
      {question:'A ordem de prioridade proposta pela química verde é:',options:['tratar o resíduo antes de gerá-lo','prevenir a geração de resíduo','queimar resíduos','diluir resíduos','exportar resíduos'],answer:1,explanation:'Prevenir é o primeiro princípio; tratar é solução posterior.'},
      {question:'O processo de contato usa V₂O₅ como:',options:['reagente estequiométrico','catalisador','solvente','produto','combustível'],answer:1,explanation:'O pentóxido de vanádio catalisa a oxidação do SO₂.'},
      {question:'Substituir solvente clorado por água tende a:',options:['aumentar a toxicidade do processo','reduzir risco e impacto ambiental','aumentar a emissão de CO₂','impedir a reação','eliminar o catalisador'],answer:1,explanation:'Solventes menos tóxicos reduzem risco ocupacional e ambiental.'}
    ]
  }
};
