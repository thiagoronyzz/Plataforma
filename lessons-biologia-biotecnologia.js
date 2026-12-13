// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaBiotecnologia = {
  'biologia::Genética e Biotecnologia::Técnicas de Biotecnologia': {
    intro: 'Cortar, colar e amplificar DNA são as operações básicas da engenharia genética. Com elas, genes podem ser isolados e transferidos.',
    article: `
      <section id="ferramentas"><h2>Enzimas e vetores</h2>
      <p>Enzimas de restrição cortam o DNA em sequências específicas, muitas vezes deixando extremidades coesivas, que se encaixam.</p>
      <p>A DNA ligase une fragmentos, funcionando como a cola. Plasmídeos bacterianos são os vetores mais usados para carregar o gene de interesse.</p>
      <p>O DNA recombinante é inserido em uma bactéria, que passa a produzir a proteína codificada, como a insulina humana.</p>
      <figure class="visual-block"><figcaption>Ferramentas essenciais</figcaption><p>Enzima de restrição: corta</p><p>Ligase: cola</p><p>Plasmídeo: vetor</p><p>Bactéria: fábrica de proteína</p></figure></section>
      <section id="pcr"><h2>PCR: amplificar</h2>
      <p>A reação em cadeia da polimerase copia um trecho específico milhões de vezes, em ciclos de desnaturação, anelamento de primers e extensão.</p>
      <p>Cada ciclo dobra a quantidade de DNA. Trinta ciclos geram mais de um bilhão de cópias, a partir de uma amostra mínima.</p>
      <p>É a base de testes de paternidade, diagnósticos e detecção de material genético em vestígios.</p>
      <div class="lesson-note"><strong>Eletroforese</strong><p>Fragmentos de DNA são separados por tamanho em gel, sob campo elétrico. Os menores migram mais rápido, permitindo comparar amostras e identificar indivíduos.</p></div></section>
      <section id="sequenciamento"><h2>Sequenciar e comparar</h2>
      <p>O sequenciamento determina a ordem das bases. Métodos modernos leem milhões de fragmentos em paralelo e depois remontam o genoma.</p>
      <p>Comparar sequências permite identificar genes, diagnosticar doenças hereditárias e rastrear a origem de epidemias.</p>
      <p>Bancos de dados públicos guardam genomas inteiros e tornam possível comparar espécies e populações.</p></section>
      <section id="resolucao"><h2>Prevendo o crescimento do PCR</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quantas cópias existem após 20 ciclos, partindo de uma molécula?</h3><ol><li>Cada ciclo dobra o número de cópias.</li><li>A quantidade segue 2 elevado ao número de ciclos.</li><li>2²⁰ = 1.048.576.</li><li>Mais de um milhão de cópias de uma única molécula.</li></ol><p>Esse crescimento exponencial explica por que a contaminação com DNA residual é um problema sério em laboratórios de diagnóstico.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Restrição corta, ligase cola, plasmídeo carrega. PCR amplifica em ciclos exponenciais. Eletroforese separa por tamanho.</p></section>`,
    review: `<h2>Revisão · técnicas</h2><ul><li>Enzimas de restrição cortam sequências específicas.</li><li>Plasmídeos são vetores.</li><li>PCR amplifica o DNA em ciclos.</li><li>Cada ciclo dobra a quantidade.</li><li>Eletroforese separa fragmentos por tamanho.</li></ul><p><strong>Teste rápido:</strong> 20 ciclos de PCR produzem mais de um milhão de cópias.</p>`,
    questions: [
      {question:'As enzimas de restrição atuam:',options:['unindo fragmentos','cortando o DNA em sequências específicas','duplicando o DNA','traduzindo mRNA','formando ribossomos'],answer:1,explanation:'Elas reconhecem sítios específicos e cortam a molécula.'},
      {question:'A DNA ligase tem a função de:',options:['cortar','unir fragmentos de DNA','amplificar','separar por tamanho','sequenciar'],answer:1,explanation:'Ela liga as extremidades dos fragmentos cortados.'},
      {question:'A PCR serve para:',options:['separar proteínas','amplificar um trecho de DNA','editar genes','formar plasmídeos','medir pH'],answer:1,explanation:'Ela copia exponencialmente uma sequência-alvo.'},
      {question:'Na eletroforese, os fragmentos menores:',options:['migram mais rápido','migram mais devagar','não migram','se unem','viram proteína'],answer:0,explanation:'O tamanho menor facilita o deslocamento no gel.'},
      {question:'O plasmídeo é usado como:',options:['enzima','vetor de clonagem','corante','substrato da PCR','inibidor'],answer:1,explanation:'Ele carrega o gene de interesse para dentro da bactéria.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Transgênicos e Organismos Geneticamente Modificados': {
    intro: 'Transgênico é o organismo que recebeu gene de outra espécie. A técnica é polêmica, mas o debate fica melhor com informação concreta.',
    article: `
      <section id="definicao"><h2>Transgênico e OGM não são sinônimos</h2>
      <p>Organismo geneticamente modificado é todo aquele cujo material genético foi alterado por técnica de engenharia genética.</p>
      <p>Transgênico é um caso particular: recebeu e expressa gene de outra espécie. Um OGM obtido por desligamento de um gene próprio não é transgênico.</p>
      <p>Melhoramento por cruzamento não gera transgênico, mesmo que o resultado seja muito diferente do original.</p>
      <figure class="visual-block"><figcaption>Exemplos de uso</figcaption><p>Soja e milho resistentes a herbicidas</p><p>Milho Bt, resistente a insetos</p><p>Bactéria que produz insulina</p><p>Plantas mais resistentes à seca</p></figure></section>
      <section id="processo"><h2>Como se produz</h2>
      <p>O gene de interesse é isolado, construído com promotor adequado e inserido no genoma do receptor.</p>
      <p>A inserção pode usar Agrobacterium tumefaciens, que naturalmente transfere DNA para plantas, ou métodos físicos, como o biolístico.</p>
      <p>Depois vêm etapas de seleção e análise de biossegurança, com testes de expressão, estabilidade e efeitos ambientais.</p>
      <div class="lesson-note"><strong>Bt e não Bt</strong><p>O milho Bt produz uma toxina da bactéria Bacillus thuringiensis, letal para larvas de insetos. É seletiva para pragas, mas ainda se avalia efeito sobre insetos não-alvo.</p></div></section>
      <section id="debate"><h2>Riscos e benefícios</h2>
      <p>Benefícios incluem menor uso de agrotóxicos em alguns casos, aumento de produtividade e alimentos mais nutritivos.</p>
      <p>Riscos apontados incluem aparecimento de resistência em pragas, contaminação de lavouras convencionais e dependência de poucas empresas.</p>
      <p>Há também o debate sobre rotulagem e o direito do consumidor à informação, tratado de forma diferente em cada país.</p></section>
      <section id="resolucao"><h2>Avaliando uma afirmação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>"Comer transgênico altera meu DNA." A afirmação procede?</h3><ol><li>O DNA ingerido é quebrado na digestão em nucleotídeos.</li><li>Esses blocos não carregam genes inteiros para o genoma humano.</li><li>A transferência de genes entre espécies na digestão não é um mecanismo conhecido.</li><li>Logo, comer OGM não modifica o DNA de quem come.</li></ol><p>Discutir segurança é legítimo, mas convém separar risco ambiental, nutricional e alegações que a bioquímica não sustenta.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>OGM é categoria ampla; transgênico recebe gene de outra espécie. Há benefícios e riscos avaliados caso a caso.</p></section>`,
    review: `<h2>Revisão · transgênicos</h2><ul><li>OGM é mais amplo que transgênico.</li><li>Agrobacterium é um vetor natural para plantas.</li><li>Milho Bt produz toxina contra insetos.</li><li>Riscos incluem resistência de pragas.</li><li>Comer OGM não altera o DNA humano.</li></ul><p><strong>Teste rápido:</strong> o milho Bt é transgênico e resistente a larvas de insetos.</p>`,
    questions: [
      {question:'Um transgênico é um organismo que:',options:['sofreu mutação natural','recebeu gene de outra espécie','perdeu todos os genes','é sempre vegetal','não tem DNA'],answer:1,explanation:'O transgênico expressa material genético de outra espécie.'},
      {question:'A bactéria Agrobacterium tumefaciens é usada para:',options:['produzir antibiótico','transferir genes para plantas','digerir celulose','fazer fermentação','sequenciar DNA'],answer:1,explanation:'Ela transfere DNA naturalmente para células vegetais.'},
      {question:'O milho Bt é resistente a insetos porque:',options:['produz toxina da bactéria B. thuringiensis','tem mais vitamina','cresce mais rápido','não tem DNA','é irradiado'],answer:0,explanation:'O gene bacteriano confere a produção da toxina.'},
      {question:'Um risco apontado no uso de transgênicos é:',options:['mudança do DNA de quem come','seleção de pragas resistentes','aumento do oxigênio','fim da fotossíntese','perda de água'],answer:1,explanation:'A pressão seletiva pode favorecer insetos resistentes.'},
      {question:'Comer alimento transgênico não altera o DNA humano porque:',options:['o DNA é destruído no estômago','o DNA ingerido é degradado em nucleotídeos','não há DNA no alimento','o corpo não absorve nada','os genes são inativos'],answer:1,explanation:'A digestão quebra a macromolécula em unidades que não transferem genes.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Clonagem e Células-Tronco': {
    intro: 'Clonar é gerar cópia geneticamente idêntica. As células-tronco, por sua vez, prometem reconstruir tecidos, mas levantam questões éticas.',
    article: `
      <section id="dolly"><h2>O caso Dolly</h2>
      <p>Em 1996, nasceu Dolly, primeira ovelha clonada a partir de célula somática adulta. O núcleo de uma célula da glândula mamária foi transferido para um óvulo sem núcleo.</p>
      <p>O embrião foi implantado em uma mãe de aluguel e gerou um animal com o mesmo DNA da doadora do núcleo.</p>
      <p>A técnica é a transferência nuclear. A eficiência é baixa e muitos embriões não se desenvolvem, o que levanta preocupações com o bem-estar animal.</p>
      <figure class="visual-block"><figcaption>Tipos de clonagem</figcaption><p>Reprodutiva: gera um indivíduo</p><p>Terapêutica: gera células para tratamento</p><p>Molecular: copia um gene</p><p>Natural: gêmeos idênticos</p></figure></section>
      <section id="tronco"><h2>Células-tronco</h2>
      <p>Totipotentes podem formar qualquer tecido, inclusive anexos embrionários. Pluripotentes formam os três folhetos, mas não os anexos.</p>
      <p>Multipotentes, como as hematopoéticas, geram tipos celulares de uma linhagem específica.</p>
      <p>Células-tronco embrionárias são obtidas de blastocistos, o que gera o principal impasse ético do tema.</p>
      <div class="lesson-note"><strong>Células iPS</strong><p>Células adultas podem ser reprogramadas para voltar a um estado pluripotente, sem usar embriões. A técnica rendeu o Nobel de 2012 e reduziu parte do impasse ético.</p></div></section>
      <section id="aplicacoes"><h2>Aplicações e limites</h2>
      <p>Transplantes de medula óssea já usam células-tronco hematopoéticas de forma rotineira.</p>
      <p>Na clonagem terapêutica, busca-se produzir tecido compatível com o paciente, evitando rejeição.</p>
      <p>Ainda há riscos: formação de tumores, controle incompleto da diferenciação e dificuldade de integração ao tecido.</p></section>
      <section id="resolucao"><h2>Comparando clonagens</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual a diferença central entre clonagem reprodutiva e terapêutica?</h3><ol><li>As duas começam com transferência nuclear.</li><li>Na reprodutiva, o embrião é implantado e gera um indivíduo.</li><li>Na terapêutica, o embrião é cultivado para obter células-tronco.</li><li>O destino do embrião é o que separa as duas técnicas.</li></ol><p>O material genético é o mesmo nos dois casos; muda o objetivo do procedimento.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Dolly veio de transferência nuclear. Toti, pluri e multipotentes diferem em alcance. iPS reprograma células adultas.</p></section>`,
    review: `<h2>Revisão · clonagem e tronco</h2><ul><li>Dolly: transferência nuclear de célula somática.</li><li>Totipotente forma qualquer tecido.</li><li>Pluripotente forma os três folhetos.</li><li>iPS reprograma células adultas.</li><li>Clonagem terapêutica busca tecido compatível.</li></ul><p><strong>Teste rápido:</strong> o destino do embrião distingue clonagem reprodutiva de terapêutica.</p>`,
    questions: [
      {question:'A técnica usada para criar Dolly foi:',options:['fecundação in vitro','transferência nuclear','PCR','eletroforese','edição gênica'],answer:1,explanation:'O núcleo de uma célula adulta foi transferido a um óvulo sem núcleo.'},
      {question:'Células-tronco pluripotentes podem formar:',options:['apenas um tecido','os três folhetos embrionários','apenas sangue','apenas neurônios','nenhum tecido'],answer:1,explanation:'Formam endoderma, mesoderma e ectoderma, mas não anexos.'},
      {question:'As células iPS são obtidas por:',options:['clonagem reprodutiva','reprogramação de células adultas','extração de blastocisto','fecundação','cultura de bactérias'],answer:1,explanation:'Fatores de transcrição devolvem o estado pluripotente.'},
      {question:'A clonagem terapêutica busca:',options:['gerar um indivíduo','produzir células compatíveis para tratamento','clonar genes isolados','criar embriões para adoção','alterar o DNA humano'],answer:1,explanation:'O objetivo é substituir tecidos sem rejeição.'},
      {question:'Um risco da terapia com células-tronco é:',options:['formação de tumores','perda de sangue','aumento do DNA','redução da imunidade apenas','não há riscos'],answer:0,explanation:'A diferenciação descontrolada pode gerar teratomas.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Terapia Gênica e Edição Genética': {
    intro: 'Se a doença vem de um gene defeituoso, é possível corrigi-lo? A terapia gênica tenta isso, e o CRISPR tornou a edição mais precisa.',
    article: `
      <section id="terapia"><h2>Terapia gênica</h2>
      <p>Consiste em introduzir uma cópia funcional de um gene em células do paciente, ou em desativar um gene problemático.</p>
      <p>Na abordagem ex vivo, células são retiradas, corrigidas em laboratório e devolvidas. Na in vivo, o vetor é aplicado diretamente no paciente.</p>
      <p>Vetores virais são os mais usados porque conseguem entrar na célula e integrar material genético de forma eficiente.</p>
      <figure class="visual-block"><figcaption>Edição com CRISPR</figcaption><p>Guia de RNA reconhece a sequência-alvo</p><p>Cas9 corta as duas fitas</p><p>Reparo celular altera ou insere a sequência</p><p>Precisão depende do guia escolhido</p></figure></section>
      <section id="crispr"><h2>CRISPR-Cas9</h2>
      <p>O sistema veio da defesa de bactérias contra vírus. Um RNA guia leva a enzima Cas9 até a sequência complementar, que é cortada.</p>
      <p>Depois do corte, o reparo da própria célula pode desativar o gene ou inserir uma sequência nova, conforme o método.</p>
      <p>É mais barato e versátil que técnicas anteriores, o que explica a rápida adoção em pesquisa e o Nobel de Química de 2020.</p>
      <div class="lesson-note"><strong>Efeitos fora do alvo</strong><p>Se o guia reconhecer sequências parecidas em outros pontos, podem ocorrer cortes indesejados. Por isso se testam vários guias e se verificam os resultados por sequenciamento.</p></div></section>
      <section id="casos"><h2>Resultados e limites</h2>
      <p>Casos de imunodeficiência combinada severa e de anemia falciforme já tiveram resultados clínicos com terapia gênica.</p>
      <p>Doenças com vários genes envolvidos, como diabetes tipo 2, são muito mais difíceis de tratar assim.</p>
      <p>Editar células somáticas afeta só o paciente; editar embriões altera a linhagem germinativa e passa aos descendentes, o que é proibido em muitos países.</p></section>
      <section id="resolucao"><h2>Escolhendo a estratégia</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma doença causa perda de função de uma enzima no fígado. Qual abordagem faz sentido?</h3><ol><li>Identifique se o problema é perda de função de um único gene.</li><li>Se sim, fornecer uma cópia funcional do gene pode resolver.</li><li>Um vetor direcionado ao fígado permite a entrega in vivo.</li><li>Acompanhe a expressão da enzima e a resposta imune ao vetor.</li></ol><p>Doenças monogênicas com tecido-alvo acessível são as mais favoráveis para terapia gênica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Terapia gênica entrega gene funcional, ex vivo ou in vivo. CRISPR usa RNA guia e Cas9. Editar embrião afeta gerações futuras.</p></section>`,
    review: `<h2>Revisão · terapia e edição</h2><ul><li>Ex vivo: células corrigidas fora do corpo.</li><li>In vivo: vetor aplicado no paciente.</li><li>CRISPR usa RNA guia e Cas9.</li><li>Efeitos fora do alvo exigem verificação.</li><li>Edição de embrião afeta a linhagem germinativa.</li></ul><p><strong>Teste rápido:</strong> o RNA guia é o que define onde a Cas9 corta.</p>`,
    questions: [
      {question:'Na terapia gênica ex vivo:',options:['o vetor é injetado direto','as células são corrigidas fora e devolvidas','o gene é removido do corpo','usa-se apenas RNA','não há vetor'],answer:1,explanation:'As células são manipuladas em laboratório e reintroduzidas.'},
      {question:'No sistema CRISPR-Cas9, quem reconhece a sequência-alvo é:',options:['a enzima Cas9','o RNA guia','o ribossomo','a DNA ligase','o plasmídeo'],answer:1,explanation:'O guia pareia com a sequência complementar do DNA.'},
      {question:'Um risco da edição gênica é:',options:['cortes fora do alvo','perda de água','aumento do pH','redução do DNA mitocondrial','formação de RNA apenas'],answer:0,explanation:'Sequências parecidas podem ser reconhecidas por engano.'},
      {question:'Editar células somáticas afeta:',options:['apenas o paciente','toda a descendência','apenas gametas','o ambiente','outras espécies'],answer:0,explanation:'Mutações somáticas não são transmitidas aos filhos.'},
      {question:'Doenças mais favoráveis à terapia gênica são:',options:['poligênicas e complexas','monogênicas com tecido-alvo acessível','infecciosas','causadas por príons','sem base genética'],answer:1,explanation:'Um único gene e um tecido alcançável simplificam a entrega.'}
    ]
  },
  'biologia::Genética e Biotecnologia::Bioética e Implicações Sociais': {
    intro: 'As tecnologias genéticas avançam mais rápido que as normas. A bioética organiza o debate sobre o que é aceitável fazer com elas.',
    article: `
      <section id="principios"><h2>Princípios da bioética</h2>
      <p>Autonomia é o direito de decidir sobre o próprio corpo e sobre informações genéticas pessoais.</p>
      <p>Beneficência e não maleficência tratam de fazer o bem e evitar dano. Justiça trata da distribuição equitativa de acesso.</p>
      <p>Esses princípios entram em conflito: um tratamento eficaz mas caríssimo é beneficente para quem paga e injusto para quem não pode.</p>
      <figure class="visual-block"><figcaption>Tensões frequentes</figcaption><p>Privacidade dos dados genéticos</p><p>Consentimento informado</p><p>Acesso desigual a tratamentos</p><p>Edição hereditária</p></figure></section>
      <section id="privacidade"><h2>Privacidade genética</h2>
      <p>O genoma revela predisposições e informações sobre parentes que não consentiram com o teste.</p>
      <p>Vazamentos podem levar a discriminação em planos de saúde e no trabalho, o que motivou leis de proteção em vários países.</p>
      <p>Testes comerciais de ancestralidade levantam dúvidas sobre armazenamento e uso secundário dos dados.</p>
      <div class="lesson-note"><strong>Eugenia</strong><p>A história mostra o risco de usar genética para justificar hierarquias sociais. Programas de esterilização forçada no século XX são o exemplo extremo do que a bioética busca impedir.</p></div></section>
      <section id="regulacao"><h2>Regulação no Brasil</h2>
      <p>A Lei de Biossegurança trata de organismos geneticamente modificados, pesquisa com células-tronco embrionárias e fiscalização.</p>
      <p>A CTNBio avalia a segurança de OGMs, e a Anvisa cuida de aspectos sanitários de produtos e testes.</p>
      <p>O consentimento livre e esclarecido é exigência para pesquisa com seres humanos, com aprovação por comitê de ética.</p></section>
      <section id="resolucao"><h2>Analisando um dilema</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma empresa pede teste genético a candidatos a emprego. O que está em jogo?</h3><ol><li>Há dados sensíveis de saúde e de parentes.</li><li>O uso pode gerar discriminação sem relação com a capacidade de trabalhar.</li><li>Falta base científica para prever desempenho por genoma.</li><li>O princípio da autonomia e o da justiça são violados.</li></ol><p>O argumento decisivo não é o custo do teste, e sim o uso discriminatório de uma informação que não prevê competência profissional.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Autonomia, beneficência, não maleficência e justiça. Privacidade genética protege contra discriminação. Consentimento é obrigatório.</p></section>`,
    review: `<h2>Revisão · bioética</h2><ul><li>Quatro princípios: autonomia, beneficência, não maleficência e justiça.</li><li>Dados genéticos afetam parentes.</li><li>Discriminação genética é risco real.</li><li>Lei de Biossegurança regula OGM e pesquisa.</li><li>Consentimento livre e esclarecido é exigido.</li></ul><p><strong>Teste rápido:</strong> exigir teste genético em seleção de emprego viola autonomia e justiça.</p>`,
    questions: [
      {question:'O princípio que garante a decisão informada do paciente é o da:',options:['beneficência','autonomia','justiça','não maleficência','solidariedade'],answer:1,explanation:'Autonomia é o direito de decidir sobre si com informação.'},
      {question:'Dados genéticos exigem proteção especial porque:',options:['são fáceis de obter','revelam informação sobre parentes que não consentiram','não têm uso médico','são sempre públicos','só valem para idosos'],answer:1,explanation:'O genoma é compartilhado parcialmente com a família.'},
      {question:'A Lei de Biossegurança no Brasil trata de:',options:['apenas resíduos sólidos','OGMs e pesquisa com células-tronco','somente agrotóxicos','apenas água','doenças infecciosas'],answer:1,explanation:'Ela regulamenta OGM e pesquisa com células-tronco embrionárias.'},
      {question:'A eugenia é criticada porque:',options:['é cara','usa a genética para justificar hierarquias e coerção','não tem base química','só existe em plantas','impede a reprodução assistida'],answer:1,explanation:'A história mostra esterilizações forçadas e discriminação.'},
      {question:'O consentimento livre e esclarecido exige:',options:['apenas assinatura','informação compreensível e decisão voluntária','pagamento','anonimato total','aprovação da empresa'],answer:1,explanation:'Sem informação clara e liberdade, não há consentimento válido.'}
    ]
  }
};
