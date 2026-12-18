// Conteúdo autoral por subtópico, escrito para quem está começando do zero.
export const biologiaGenetica3 = {
  'biologia::Genética e Biotecnologia::Heredogramas': {
    intro: 'A árvore genealógica que resolve o genótipo de uma família inteira.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Heredograma é a representação gráfica da transmissão de uma característica em uma família.</p>
      <p>Serve para descobrir se a herança é dominante ou recessiva e se é autossômica ou ligada ao sexo.</p>
      <p>Os exercícios quase sempre pedem o genótipo de alguém ou a probabilidade de um filho afetado.</p>
      <p>A boa notícia: há um roteiro de análise que funciona sempre.</p></section>

      <section id="símbolos"><h2>Os símbolos</h2>
      <p>Quadrado: homem. Círculo: mulher. Losango: sexo desconhecido ou não informado.</p>
      <p>Figura preenchida: afetado. Vazia: não afetado.</p>
      <p>Linha horizontal entre dois símbolos: casamento.</p>
      <p>Linha vertical descendo do casal: descendência; os filhos ficam ligados por uma barra horizontal.</p></section>

      <section id="outros-simbolos"><h2>Símbolos menos comuns</h2>
      <p>Traço duplo no casamento indica consanguinidade.</p>
      <p>Gêmeos são representados por um triângulo ou por linhas que se encontram.</p>
      <p>Círculo com ponto no centro indica sexo feminino portador em alguns padrões.</p>
      <p>Aborto e natimorto têm símbolos próprios, raramente cobrados.</p></section>

      <section id="passo1"><h2>Passo 1: dominante ou recessiva?</h2>
      <p>Se dois pais não afetados têm filho afetado, a característica é recessiva.</p>
      <p>Se a característica aparece em todas as gerações, com pelo menos um genitor afetado, tende a ser dominante.</p>
      <p>Essa é a informação mais decisiva do heredograma.</p>
      <p>Sem ela, qualquer genótipo atribuído é chute.</p></section>

      <section id="passo2"><h2>Passo 2: autossômica ou ligada ao X?</h2>
      <p>Observe a distribuição entre os sexos.</p>
      <p>Se homens são muito mais afetados e há mães não afetadas com filhos afetados, suspeite de ligada ao X recessiva.</p>
      <p>Se pai afetado tem filho homem afetado, a herança não pode ser ligada ao X recessiva.</p>
      <p>Se pai afetado tem todas as filhas afetadas e nenhum filho, pense em X dominante.</p></section>

      <section id="passo3"><h2>Passo 3: atribuir genótipos</h2>
      <p>Comece pelos afetados recessivos: são sempre aa (ou XdY, XdXd).</p>
      <p>Pais de afetado recessivo são obrigatoriamente portadores (Aa).</p>
      <p>Filhos não afetados de pais heterozigotos têm 2/3 de chance de serem Aa.</p>
      <p>Esse 2/3 é pegadinha clássica e precisa ser justificado.</p></section>

      <section id="passo4"><h2>Passo 4: calcular probabilidades</h2>
      <p>Depois de definidos os genótipos, aplique o quadro de Punnett.</p>
      <p>Para dois eventos independentes, multiplique.</p>
      <p>Se a pergunta envolve "sexo e doença", multiplique a probabilidade do sexo pela da doença.</p>
      <p>Escreva a conta na prova: ela vale ponto em questões discursivas.</p></section>

      <section id="exemplo"><h2>Um exemplo resolvido</h2>
      <p>Casal não afetado tem uma filha afetada e um filho não afetado.</p>
      <p>Como há filha afetada de pais normais, a herança é recessiva autossômica.</p>
      <p>Os pais são Aa e Aa; a filha é aa.</p>
      <p>A chance de o próximo filho ser afetado é 1/4.</p></section>

      <section id="consanguinidade"><h2>Consanguinidade</h2>
      <p>Casamentos entre parentes aumentam a chance de encontro de alelos recessivos raros.</p>
      <p>Por isso doenças recessivas aparecem mais em famílias consanguíneas.</p>
      <p>É um efeito direto da genética de populações.</p>
      <p>Em prova, esse dado costuma ser a pista para herança recessiva.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Identificar o padrão de herança é a questão mais frequente.</p>
      <p>Calcular probabilidade de um próximo filho aparece sempre.</p>
      <p>Explicar o 2/3 de chance de heterozigoto é cobrança de nível mais alto.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Filho afetado de pais normais pode ser dominante."</strong> Só se houver mutação nova; o padrão é recessivo.</p>
      <p><strong>"Dois terços é sempre a resposta."</strong> Vale só para não afetados filhos de Aa × Aa.</p>
      <p><strong>"Heredograma mostra genótipo de todos."</strong> Muitos ficam indeterminados.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Heredograma:</strong> árvore genealógica genética.</p>
      <p><strong>Consanguinidade:</strong> casamento entre parentes.</p>
      <p><strong>Portador:</strong> heterozigoto que não manifesta.</p>
      <p><strong>Probabilidade condicional:</strong> chance dado que o indivíduo não é afetado.</p>
      <p>Em uma frase: primeiro o padrão, depois os genótipos, por último a conta.</p></section>`,
    review: `<h2>Revisão · Heredogramas</h2><ul><li>Símbolos básicos.</li><li>Pais normais com filho afetado = recessiva.</li><li>Distribuição por sexo.</li><li>Chance 2/3.</li><li>Consanguinidade.</li></ul><p><strong>Teste rápido:</strong> afetado recessivo é aa.</p>`,
    questions: [
      {question:'Dois pais não afetados com filha afetada indicam herança:',options:['recessiva autossômica','dominante autossômica','ligada ao Y','mitocondrial','codominante'],answer:0,explanation:'Se fosse ligada ao X recessiva, o pai deveria ser afetado.'},
      {question:'No heredograma, quadrado representa:',options:['homem','mulher','casamento','afetado','gêmeos'],answer:0,explanation:'Círculo é mulher.'},
      {question:'Filho não afetado de pais Aa × Aa tem chance de ser Aa de:',options:['2/3','1/2','1/4','3/4','1/3'],answer:0,explanation:'Entre os não afetados, descarta-se aa.'},
      {question:'Casamento consanguíneo aumenta a frequência de:',options:['doenças recessivas','doenças dominantes','mutações novas','aneuploidias','herança ligada ao Y'],answer:0,explanation:'Aproxima alelos raros iguais.'},
      {question:'Uma característica presente em todas as gerações sugere:',options:['herança dominante','herança recessiva','herança ligada ao Y','mutação somática','poligenia'],answer:0,explanation:'Com pelo menos um genitor afetado em cada geração.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Genética de Populações': {
    intro: 'Sair da família e olhar a população inteira: frequências, equilíbrio e mudança.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Genética de populações estuda a distribuição de alelos em grupos de indivíduos.</p>
      <p>O conjunto de alelos de uma população é o pool gênico.</p>
      <p>A frequência de um alelo é a proporção dele nesse conjunto.</p>
      <p>A grande pergunta é: por que as frequências mudam ao longo do tempo?</p></section>

      <section id="hardy"><h2>O equilíbrio de Hardy-Weinberg</h2>
      <p>Modelo que descreve uma população ideal, sem evolução.</p>
      <p>Se as frequências não mudam, diz-se que a população está em equilíbrio.</p>
      <p>A fórmula é p² + 2pq + q² = 1.</p>
      <p>p é a frequência do alelo dominante; q, do recessivo; p + q = 1.</p></section>

      <section id="condições"><h2>As condições do equilíbrio</h2>
      <p>População grande, sem migração e sem mutação.</p>
      <p>Acasalamento ao acaso e ausência de seleção natural.</p>
      <p>Se qualquer condição falhar, as frequências podem mudar.</p>
      <p>Na prática, nenhuma população real cumpre tudo: o modelo é uma referência.</p></section>

      <section id="cálculo"><h2>Como calcular</h2>
      <p>Se 16% da população é aa, então q² = 0,16 e q = 0,4.</p>
      <p>Como p + q = 1, p = 0,6.</p>
      <p>Os heterozigotos são 2pq = 2 × 0,6 × 0,4 = 0,48, ou 48%.</p>
      <p>Os homozigotos dominantes são p² = 0,36, ou 36%.</p></section>

      <section id="fatores"><h2>O que altera as frequências</h2>
      <p>Mutação: cria novos alelos, mas devagar.</p>
      <p>Migração: traz ou remove alelos entre populações.</p>
      <p>Deriva genética: variação ao acaso, forte em populações pequenas.</p>
      <p>Seleção natural: favorece alelos que aumentam a sobrevivência e a reprodução.</p></section>

      <section id="deriva"><h2>Deriva genética</h2>
      <p>Em populações pequenas, o acaso pode fixar ou eliminar alelos.</p>
      <p>O efeito gargalo ocorre quando a população cai muito e perde variabilidade.</p>
      <p>O efeito fundador ocorre quando poucos indivíduos colonizam uma área nova.</p>
      <p>Nesses casos, a nova população pode ter frequências bem diferentes da original.</p></section>

      <section id="seleção"><h2>Seleção em ação</h2>
      <p>A anemia falciforme é frequente em regiões com malária.</p>
      <p>Heterozigotos têm certa proteção contra a malária e não desenvolvem a doença grave.</p>
      <p>Isso mantém o alelo na população, mesmo sendo prejudicial em homozigose.</p>
      <p>É o exemplo mais cobrado de seleção balanceada.</p></section>

      <section id="aplicação"><h2>Aplicações</h2>
      <p>Saúde pública usa essas estimativas para prever doenças genéticas.</p>
      <p>Conservação avalia a variabilidade de espécies ameaçadas.</p>
      <p>Melhoramento genético monitora a perda de diversidade em rebanhos.</p>
      <p>Também ajuda a entender resistência a pesticidas e antibióticos.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>A fórmula de Hardy-Weinberg aparece em cálculos diretos.</p>
      <p>Reconhecer qual fator evolutivo está atuando é cobrança conceitual.</p>
      <p>O caso da anemia falciforme e malária é clássico.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Equilíbrio significa que não há doença."</strong> Significa apenas frequências estáveis.</p>
      <p><strong>"q² é a frequência do alelo."</strong> q² é a dos homozigotos recessivos.</p>
      <p><strong>"Deriva é seleção."</strong> Deriva é acaso; seleção é vantagem diferencial.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Pool gênico:</strong> conjunto de alelos da população.</p>
      <p><strong>p e q:</strong> frequências alélicas.</p>
      <p><strong>Deriva:</strong> mudança ao acaso.</p>
      <p><strong>Seleção balanceada:</strong> manutenção de alelo prejudicial por vantagem no heterozigoto.</p>
      <p>Em uma frase: populações evoluem quando o equilíbrio se rompe.</p>
      <p>Vale memorizar a leitura da fórmula: p² é AA, 2pq é Aa e q² é aa.</p>
      <p>Se o enunciado der a frequência de afetados recessivos, comece tirando a raiz para achar q.</p>
      <p>Se der a de homozigotos dominantes, tire a raiz para achar p.</p>
      <p>Esses três atalhos resolvem quase toda questão de Hardy-Weinberg.</p></section>`,
    review: `<h2>Revisão · Populações</h2><ul><li>p² + 2pq + q² = 1.</li><li>Condições do equilíbrio.</li><li>Deriva e gargalo.</li><li>Seleção e malária.</li><li>q² = frequência de aa.</li></ul><p><strong>Teste rápido:</strong> q = 0,4 → 2pq = 0,48.</p>`,
    questions: [
      {question:'Na fórmula de Hardy-Weinberg, 2pq representa:',options:['frequência dos heterozigotos','dos homozigotos dominantes','dos homozigotos recessivos','frequência do alelo dominante','do total da população'],answer:0,explanation:'p² e q² são os homozigotos.'},
      {question:'Uma população em equilíbrio de Hardy-Weinberg:',options:['mantém frequências alélicas constantes','não tem doenças','não sofre mutação','é sempre grande','não tem heterozigotos'],answer:0,explanation:'Modelo ideal.'},
      {question:'O efeito gargalo reduz:',options:['a variabilidade genética','a taxa de mutação','o tamanho do genoma','a seleção natural','o número de genes'],answer:0,explanation:'Poucos sobreviventes, pouca diversidade.'},
      {question:'A alta frequência do alelo da falciforme em áreas maláricas é explicada por:',options:['seleção balanceada','deriva genética','mutação recorrente','migração','acasalamento ao acaso'],answer:0,explanation:'Heterozigotos são protegidos.'},
      {question:'Se q² = 0,09, então q é:',options:['0,3','0,09','0,7','0,81','0,03'],answer:0,explanation:'Raiz quadrada de 0,09.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Técnicas de Biotecnologia': {
    intro: 'As ferramentas que permitem cortar, colar, copiar e editar DNA.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Biotecnologia é o uso de organismos ou de seus componentes para produzir bens e serviços.</p>
      <p>Ela é antiga: fermentação de pão e vinho já é biotecnologia.</p>
      <p>A biotecnologia moderna manipula o DNA diretamente.</p>
      <p>As técnicas básicas são cortar, colar, copiar e ler o material genético.</p></section>

      <section id="restrição"><h2>Enzimas de restrição</h2>
      <p>Cortam o DNA em sequências específicas, chamadas sítios de restrição.</p>
      <p>Funcionam como tesouras moleculares.</p>
      <p>Vêm de bactérias, que as usam como defesa contra vírus.</p>
      <p>O corte pode gerar extremidades coesivas, que facilitam a colagem.</p></section>

      <section id="plasmídeo"><h2>Plasmídeos</h2>
      <p>São pequenos DNAs circulares de bactérias, usados como vetores.</p>
      <p>Recebem o gene de interesse e são inseridos em uma bactéria hospedeira.</p>
      <p>A bactéria passa a produzir a proteína desejada.</p>
      <p>É a base da produção de insulina recombinante desde os anos 1980.</p></section>

      <section id="dna-recombinante"><h2>DNA recombinante</h2>
      <p>É a molécula formada pela junção de DNA de origens diferentes.</p>
      <p>A DNA ligase sela a união entre o inserto e o vetor.</p>
      <p>O resultado é um organismo geneticamente modificado.</p>
      <p>Plantas resistentes a pragas e bactérias produtoras de hormônios são exemplos.</p></section>

      <section id="pcr"><h2>PCR</h2>
      <p>Amplifica uma sequência específica de DNA em milhões de cópias.</p>
      <p>Usa primers, nucleotídeos e uma polimerase termoestável.</p>
      <p>Cada ciclo tem desnaturação, anelamento e extensão.</p>
      <p>É usada em diagnósticos, testes de paternidade e perícia criminal.</p></section>

      <section id="eletroforese"><h2>Eletroforese</h2>
      <p>Separa fragmentos de DNA pelo tamanho.</p>
      <p>Os fragmentos menores migram mais rápido no gel.</p>
      <p>O resultado é um padrão de bandas comparável entre amostras.</p>
      <p>É a técnica clássica em exames de paternidade e em análises de PCR.</p></section>

      <section id="sequenciamento"><h2>Sequenciamento</h2>
      <p>Determina a ordem exata das bases de um fragmento.</p>
      <p>O método de Sanger foi o padrão por décadas.</p>
      <p>Hoje, plataformas de alto desempenho leem bilhões de bases por dia.</p>
      <p>Foi o que permitiu o Projeto Genoma Humano, concluído em 2003.</p></section>

      <section id="crispr"><h2>CRISPR-Cas9</h2>
      <p>Permite editar o DNA em um ponto específico, com precisão.</p>
      <p>Um RNA guia leva a enzima Cas9 até a sequência-alvo.</p>
      <p>Pode desligar, corrigir ou inserir genes.</p>
      <p>O Prêmio Nobel de Química de 2020 reconheceu a técnica.</p>
      <p>No Brasil, a Lei de Biossegurança, de 2005, regula pesquisa e uso comercial de organismos modificados.</p>
      <p>A CTNBio avalia risco e libera ou veta cada caso.</p>
      <p>A EMBRAPA desenvolve variedades adaptadas ao clima tropical.</p></section>

      <section id="aplicações"><h2>Aplicações</h2>
      <p>Medicina: insulina, vacinas, diagnósticos e terapias gênicas.</p>
      <p>Agricultura: variedades resistentes à seca e a pragas.</p>
      <p>Ambiente: bactérias que degradam poluentes.</p>
      <p>Indústria: enzimas para detergentes, alimentos e biocombustíveis.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Relacionar técnica e função é a cobrança mais comum.</p>
      <p>PCR e eletroforese aparecem em questões com resultados experimentais.</p>
      <p>CRISPR é tema atual e costuma vir em interpretação de texto.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"PCR copia o genoma inteiro."</strong> Amplifica apenas a região entre os primers.</p>
      <p><strong>"Enzima de restrição corta qualquer ponto."</strong> Ela reconhece sequências específicas.</p>
      <p><strong>"Transgênico é sempre perigoso."</strong> O risco é avaliado caso a caso, por órgãos reguladores.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Vetor:</strong> molécula que transporta o gene para a célula.</p>
      <p><strong>Amplificar:</strong> produzir muitas cópias.</p>
      <p><strong>Primer:</strong> iniciador da síntese.</p>
      <p><strong>Cas9:</strong> enzima de corte do sistema CRISPR.</p>
      <p>Em uma frase: tesoura, vetor, copiadora e leitor — o kit da biotecnologia.</p></section>`,
    review: `<h2>Revisão · Biotecnologia</h2><ul><li>Restrição e ligase.</li><li>Plasmídeo como vetor.</li><li>PCR e eletroforese.</li><li>Sequenciamento.</li><li>CRISPR-Cas9.</li></ul><p><strong>Teste rápido:</strong> PCR usa primers e polimerase termoestável.</p>`,
    questions: [
      {question:'As enzimas de restrição têm a função de:',options:['cortar o DNA em sequências específicas','unir fragmentos','sintetizar RNA','amplificar o DNA','separar proteínas'],answer:0,explanation:'Tesouras moleculares.'},
      {question:'Plasmídeos são usados como:',options:['vetores de genes','enzimas de corte','primers','marcadores de gel','inibidores'],answer:0,explanation:'Pequenos DNAs circulares bacterianos.'},
      {question:'A PCR serve para:',options:['amplificar uma sequência de DNA','separar fragmentos por tamanho','editar genes','produzir proteínas','corar cromossomos'],answer:0,explanation:'Milhões de cópias.'},
      {question:'Na eletroforese, os fragmentos menores migram:',options:['mais rápido','mais devagar','não migram','para o polo positivo apenas','junto com as proteínas'],answer:0,explanation:'Depende do tamanho.'},
      {question:'O CRISPR-Cas9 é uma técnica de:',options:['edição gênica','fermentação','clonagem reprodutiva','eletroforese','tipagem sanguínea'],answer:0,explanation:'RNA guia + enzima de corte.'}
    ]
  }
};
