// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const filosofiaSociologiaDerivados = {
  'filosofia::Filosofia Moderna::Lógica, Argumentação e Falácias': {
    intro: 'Argumentar não é insistir: é oferecer razões que sustentem uma conclusão. Reconhecer a estrutura do argumento e as falácias mais comuns é ferramenta para ler texto e propaganda.',
    article: `
      <section id="estrutura"><h2>Premissas e conclusão</h2>
      <p>Argumento é um conjunto de enunciados em que alguns (premissas) sustentam outro (conclusão). “Todos os seres humanos são mortais; Sócrates é humano; logo, Sócrates é mortal” tem duas premissas e uma conclusão.</p>
      <p>Dedução parte do geral para o particular e, se as premissas forem verdadeiras e a forma válida, a conclusão é necessária. Indução parte de casos para generalização e oferece conclusão provável, não certa.</p></section>
      <section id="validade"><h2>Validade não é verdade</h2>
      <p>Validade é propriedade da forma: se as premissas fossem verdadeiras, a conclusão não poderia ser falsa. Um argumento pode ser válido com premissas falsas (“todo metal é leve; o ferro é metal; logo, o ferro é leve”).</p>
      <p>Já um argumento com premissas verdadeiras pode ser inválido se a conclusão não decorrer delas. Distinguir esses planos evita confundir retórica com demonstração.</p></section>
      <section id="falacias"><h2>Falácias frequentes</h2>
      <p><strong>Ad hominem:</strong> atacar a pessoa em vez do argumento. <strong>Espantalho:</strong> distorcer a tese do oponente para refutá-la. <strong>Falso dilema:</strong> apresentar apenas duas opções quando há mais. <strong>Apelo à autoridade:</strong> aceitar uma tese só porque alguém famoso a defende. <strong>Petição de princípio:</strong> usar a conclusão como premissa. <strong>Generalização apressada:</strong> concluir de amostra insuficiente.</p>
      <p>Exemplo de falso dilema: “ou você apoia o corte total de verbas, ou não se importa com a educação”. Há alternativas — renegociar prioridades, ampliar receita, revisar gastos.</p></section>`,
    review: `<h2>Revisão · lógica e falácias</h2><ul><li>Argumento: premissas que sustentam uma conclusão.</li><li>Dedução: necessária; indução: provável.</li><li>Validade é da forma; verdade é do conteúdo.</li><li>Falácias: ad hominem, espantalho, falso dilema, autoridade, petição de princípio.</li></ul><p><strong>Teste rápido:</strong> argumento válido pode ter premissa falsa.</p>`,
    questions: [
      {question:'Em um argumento, as premissas são:',options:['a conclusão','as razões que sustentam a conclusão','as objeções','os exemplos finais','as definições de dicionário'],answer:1,explanation:'Premissas são os enunciados que dão suporte à conclusão.'},
      {question:'Um argumento dedutivo válido garante que:',options:['a conclusão é verdadeira sempre','se as premissas forem verdadeiras, a conclusão será verdadeira','as premissas são verdadeiras','não há falácias','a conclusão é provável'],answer:1,explanation:'A validade é condicional: transmite verdade das premissas para a conclusão.'},
      {question:'Atacar a pessoa em vez do argumento é a falácia:',options:['espantalho','ad hominem','falso dilema','petição de princípio','generalização'],answer:1,explanation:'Ad hominem desqualifica o interlocutor sem refutar sua tese.'},
      {question:'“Ou você é a favor do corte total, ou não se importa com a educação” é exemplo de:',options:['indução forte','falso dilema','silogismo válido','definição','analogia'],answer:1,explanation:'Apresenta duas opções como se fossem as únicas existentes.'},
      {question:'Usar a própria conclusão como premissa configura:',options:['petição de princípio','apelo à autoridade','espantalho','ad hominem','falácia do consequente'],answer:0,explanation:'A petição de princípio pressupõe o que se quer demonstrar.'}
    ]
  },
  'filosofia::Filosofia Contemporânea::Ética Aplicada: Bioética e Direitos Humanos': {
    intro: 'Decisões sobre saúde, vida e morte exigem critérios. A bioética oferece princípios; os direitos humanos, um piso normativo comum.',
    article: `
      <section id="principios"><h2>Quatro princípios</h2>
      <p>O modelo principialista, formulado por Beauchamp e Childress, organiza a bioética em quatro princípios: <strong>autonomia</strong> (respeitar a decisão informada da pessoa), <strong>beneficência</strong> (buscar o bem), <strong>não maleficência</strong> (evitar dano) e <strong>justiça</strong> (distribuir recursos de modo equitativo).</p>
      <p>Os princípios podem entrar em conflito. Um paciente recusa transfusão por convicção religiosa: autonomia contra beneficência. A resolução exige verificar capacidade de decisão, informação adequada e limites legais.</p></section>
      <section id="casos"><h2>Casos e argumentos</h2>
      <p><strong>Transplantes:</strong> fila única, critérios clínicos e vedação à venda de órgãos (Lei 9.434/1997) combinam justiça e não maleficência.</p>
      <p><strong>Fim de vida:</strong> o Brasil permite ortotanásia (suspender tratamentos fúteis) e recusa de tratamento por paciente capaz; eutanásia e suicídio assistido são vedados. O debate contrapõe autonomia e dignidade a argumentos religiosos e de proteção da vida.</p>
      <p><strong>Dados e IA em saúde:</strong> algoritmos podem ampliar desigualdades se treinados com dados enviesados — questão de justiça, não apenas técnica.</p></section>
      <section id="direitos"><h2>Direitos humanos como piso</h2>
      <p>A Declaração Universal de 1948 afirma, no artigo 1º, que todos nascem livres e iguais em dignidade e direitos. Na bioética, esse piso impede que decisões técnicas tratem pessoas como meios.</p>
      <p>Isso não encerra os dilemas, mas define limites: experimentos sem consentimento, esterilização forçada e discriminação genética são violações, independentemente de utilidade alegada.</p></section>`,
    review: `<h2>Revisão · bioética e direitos humanos</h2><ul><li>Autonomia, beneficência, não maleficência e justiça.</li><li>Princípios podem conflitar; a resposta exige análise do caso.</li><li>Brasil: venda de órgãos proibida; ortotanásia admitida; eutanásia vedada.</li><li>Direitos humanos funcionam como limite às decisões técnicas.</li></ul><p><strong>Teste rápido:</strong> recusa de tratamento por paciente capaz é exercício de autonomia.</p>`,
    questions: [
      {question:'O princípio da autonomia exige:',options:['que o médico decida sozinho','respeitar a decisão informada da pessoa capaz','aumentar o lucro hospitalar','priorizar sempre a tecnologia','evitar qualquer tratamento'],answer:1,explanation:'Autonomia é a decisão livre e informada do paciente capaz.'},
      {question:'A ortotanásia, admitida no Brasil, consiste em:',options:['antecipar a morte com fármacos','suspender tratamentos considerados fúteis','praticar eutanásia com consentimento','abandonar o paciente sem cuidados','recusar analgesia'],answer:1,explanation:'Ortotanásia é a não instauração ou suspensão de medidas desproporcionais.'},
      {question:'A venda de órgãos é proibida no Brasil pela Lei:',options:['8.080/1990','9.434/1997','8.069/1990','13.709/2018','12.527/2011'],answer:1,explanation:'A Lei 9.434/1997 disciplina transplantes e veda a comercialização.'},
      {question:'Algoritmos de saúde treinados com dados enviesados levantam sobretudo questão de:',options:['autonomia','justiça','beneficência apenas','estética','eficiência energética'],answer:1,explanation:'A distribuição desigual de benefícios e erros é problema de justiça.'},
      {question:'O artigo 1º da Declaração Universal de 1948 afirma que todos nascem:',options:['com direitos conforme a renda','livres e iguais em dignidade e direitos','submetidos ao Estado','dependentes da família','iguais apenas perante a lei penal'],answer:1,explanation:'O texto consagra liberdade e igualdade em dignidade e direitos.'}
    ]
  },
  'sociologia::Trabalho, Poder e Cidadania::Movimentos Sociais e Participação no Brasil': {
    intro: 'Do sindicato à ocupação urbana, movimentos sociais organizam demandas coletivas e pressionam o Estado. Entender seus repertórios explica conquistas e conflitos.',
    article: `
      <section id="conceito"><h2>O que é um movimento social</h2>
      <p>Movimento social é ação coletiva organizada, com identidade e demanda comuns, que busca transformar ou preservar condições sociais. Diferencia-se de multidão (sem organização) e de partido (que disputa eleições).</p>
      <p>Repertórios incluem marchas, greves, ocupações, abaixo-assinados, litígio e atuação em conselhos. A escolha depende do contexto político e dos recursos do grupo.</p></section>
      <section id="casos"><h2>Casos brasileiros</h2>
      <p>O MST (1984) organiza ocupações de terra e cobra reforma agrária. O MTST (1997) atua em ocupações urbanas por moradia. O movimento negro denunciou o mito da democracia racial e conquistou cotas raciais em universidades.</p>
      <p>O movimento feminista e o movimento LGBTQIA+ ampliaram pautas de violência, trabalho e direitos civis. As Jornadas de Junho de 2013 levaram milhões às ruas e mostraram tanto a força quanto a dispersão das pautas.</p></section>
      <section id="participacao"><h2>Participação institucional</h2>
      <p>Além do protesto, há participação em conselhos de saúde, educação e assistência, conferências e audiências públicas. Orçamento participativo e consultas populares ampliam o acesso à decisão.</p>
      <p>Limites existem: conselhos com poder apenas consultivo não decidem; movimentos com pouca representação institucional dependem do conflito. Analisar exige ver o desenho institucional, não apenas o discurso.</p></section>`,
    review: `<h2>Revisão · movimentos sociais</h2><ul><li>Movimento social: ação coletiva organizada com demanda comum.</li><li>Repertórios: marcha, greve, ocupação, litígio, conselho.</li><li>MST (1984) e MTST (1997): terra e moradia.</li><li>Participação institucional complementa o protesto, mas depende de poder deliberativo.</li></ul><p><strong>Teste rápido:</strong> ocupação é repertório de ação coletiva, não desordem sem pauta.</p>`,
    questions: [
      {question:'Um movimento social se caracteriza por:',options:['ação individual','ação coletiva organizada com identidade e demanda comuns','disputa eleitoral partidária','reunião sem pauta','atuação apenas no parlamento'],answer:1,explanation:'Organização, identidade e demanda compartilhada distinguem o movimento.'},
      {question:'O MST foi criado em:',options:['1964','1979','1984','1997','2003'],answer:2,explanation:'O Movimento dos Trabalhadores Rurais Sem Terra surgiu em 1984.'},
      {question:'O MTST atua principalmente em:',options:['questões agrárias','ocupações urbanas por moradia','política externa','meio ambiente marinho','direitos autorais'],answer:1,explanation:'O Movimento dos Trabalhadores Sem Teto atua em áreas urbanas.'},
      {question:'Conselhos com caráter apenas consultivo têm limite porque:',options:['não se reúnem','não deliberam sobre as decisões','são ilegais','excluem a sociedade civil','não têm pauta'],answer:1,explanation:'Sem poder deliberativo, o conselho opina, mas não decide.'},
      {question:'As Jornadas de Junho de 2013 mostraram:',options:['a ausência de participação popular','força de mobilização e dispersão de pautas','o fim dos movimentos sociais','a centralização sindical','o apoio unânime a um partido'],answer:1,explanation:'O ciclo mobilizou milhões com pautas difusas e desfecho institucional ambíguo.'}
    ]
  },
  'sociologia::Cultura, Socialização e Desigualdade::Identidade, Gênero e Sexualidade': {
    intro: 'Identidade não é destino biológico: é construída em relações sociais. Gênero e sexualidade são dimensões dessa construção e envolvem poder, normas e reconhecimento.',
    article: `
      <section id="socializacao"><h2>Socialização e identidade</h2>
      <p>Socialização é o processo pelo qual aprendemos normas, valores e papéis. Família, escola, mídia e grupo de pares transmitem expectativas — inclusive sobre o que “é de menino” ou “de menina”.</p>
      <p>Identidade se forma na interação: sou reconhecido de determinada maneira e reajo a esse reconhecimento. Por isso identidade é relacional, não essência isolada.</p></section>
      <section id="genero"><h2>Sexo, gênero e sexualidade</h2>
      <p><strong>Sexo</strong> refere-se a características biológicas; <strong>gênero</strong>, a normas e significados atribuídos ao masculino e ao feminino; <strong>sexualidade</strong>, à orientação e às práticas afetivas.</p>
      <p>Tratar os três planos como equivalentes produz preconceito. A divisão sexual do trabalho — mulheres em cuidado e serviços, homens em cargos de decisão — é exemplo de construção social com efeitos materiais em renda e carreira.</p></section>
      <section id="desigualdade"><h2>Desigualdade e políticas</h2>
      <p>Dados brasileiros mostram que mulheres ganham menos que homens em funções equivalentes e que a violência atinge sobretudo mulheres negras. A Lei Maria da Penha (2006) e a Lei do Feminicídio (2015) tipificaram e ampliaram a proteção.</p>
      <p>Políticas de reconhecimento — nome social, casamento civil igualitário reconhecido pelo STF em 2011 e pelo CNJ em 2013 — não eliminam desigualdade, mas alteram o estatuto jurídico e o acesso a direitos.</p></section>`,
    review: `<h2>Revisão · identidade, gênero e sexualidade</h2><ul><li>Socialização transmite normas e papéis.</li><li>Identidade é relacional, construída na interação.</li><li>Sexo, gênero e sexualidade são planos distintos.</li><li>Leis Maria da Penha (2006) e Feminicídio (2015) ampliaram proteção.</li></ul><p><strong>Teste rápido:</strong> divisão sexual do trabalho é construção social com efeito na renda.</p>`,
    questions: [
      {question:'Socialização é o processo de:',options:['transmissão genética','aprendizagem de normas, valores e papéis sociais','escolha de profissão apenas','migração','alfabetização escolar exclusivamente'],answer:1,explanation:'A socialização ocorre em família, escola, mídia e grupos de pares.'},
      {question:'A distinção entre sexo e gênero permite afirmar que gênero é:',options:['determinado pelos cromossomos','construção social de significados sobre masculino e feminino','imutável','igual à orientação sexual','questão apenas médica'],answer:1,explanation:'Gênero é categoria social; sexo se refere a características biológicas.'},
      {question:'A Lei Maria da Penha é de:',options:['1996','2001','2006','2011','2015'],answer:2,explanation:'A lei de enfrentamento à violência doméstica é de 2006.'},
      {question:'A divisão sexual do trabalho produz efeitos como:',options:['igualdade salarial automática','desigualdade de renda e de carreira','fim do trabalho doméstico','aumento da natalidade','redução da jornada masculina'],answer:1,explanation:'A concentração de mulheres em cuidado e serviços repercute em renda e progressão.'},
      {question:'Reconhecimento jurídico de uniões entre pessoas do mesmo sexo no Brasil foi decisão:',options:['do Congresso em 1988','do STF em 2011 e do CNJ em 2013','de lei estadual','de tratado internacional','do Executivo em 2019'],answer:1,explanation:'O STF reconheceu a união estável em 2011 e o CNJ regulamentou o casamento em 2013.'}
    ]
  }
};
