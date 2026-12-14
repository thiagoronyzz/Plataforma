// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaDerivados = {
  'biologia::Genética e Biotecnologia::Identificação Humana por DNA e Aplicações Forenses': {
    intro: 'O DNA identifica pessoas com altíssima confiabilidade. Entender STR, PCR e eletroforese explica por que o exame é aceito em tribunal — e onde estão os limites.',
    article: `
      <section id="str"><h2>Por que o DNA identifica</h2>
      <p>Grande parte do genoma humano é igual entre pessoas; a variação está em regiões específicas. Os STR (short tandem repeats) são trechos curtos repetidos em sequência, cujo número de repetições varia entre indivíduos.</p>
      <p>Analisando de 15 a 20 marcadores STR, a probabilidade de duas pessoas não aparentadas terem o mesmo perfil é da ordem de um em bilhões. Gêmeos univitelinos são a exceção: compartilham o mesmo perfil.</p></section>
      <section id="tecnicas"><h2>PCR e eletroforese</h2>
      <p>A PCR (reação em cadeia da polimerase) amplifica os trechos de interesse: cada ciclo dobra a quantidade de DNA, permitindo analisar amostras mínimas — um fio de cabelo, saliva em um copo.</p>
      <p>Depois, a eletroforese separa os fragmentos por tamanho em gel, gerando um padrão de bandas. A comparação entre o perfil da amostra e o de referência indica compatibilidade ou exclusão.</p></section>
      <section id="aplicacoes"><h2>Paternidade, forense e ética</h2>
      <p>No teste de paternidade, compara-se o perfil da criança com o da mãe e do suposto pai: cada marcador da criança vem do pai ou da mãe. A exclusão é categórica; a confirmação vem com probabilidade expressa em porcentagem.</p>
      <p>Na forense, o perfil auxilia a identificar vítimas e a relacionar suspeitos a cenas. Isso exige cadeia de custódia, controle de contaminação e limites legais: no Brasil, a Lei Geral de Proteção de Dados impõe regras ao tratamento de dados genéticos, considerados sensíveis.</p>
      <p>Bancos de perfis criminais levantam debate: eficácia investigativa versus risco de vigilância e discriminação. A decisão é política e jurídica, não apenas técnica.</p></section>`,
    review: `<h2>Revisão · DNA e identificação</h2><ul><li>STR: repetições curtas que variam entre pessoas.</li><li>PCR amplifica; eletroforese separa por tamanho.</li><li>Exclusão de paternidade é categórica; confirmação é probabilística.</li><li>Dado genético é sensível e tem regras legais.</li></ul><p><strong>Teste rápido:</strong> gêmeos univitelinos têm o mesmo perfil de DNA.</p>`,
    questions: [
      {question:'Os marcadores STR são utilizados porque:',options:['são iguais em todas as pessoas','variam em número de repetições entre indivíduos','codificam proteínas estruturais','só existem em homens','são destruídos pela PCR'],answer:1,explanation:'A variação no número de repetições gera perfis individuais.'},
      {question:'A função da PCR no exame de DNA é:',options:['separar fragmentos por tamanho','amplificar o DNA disponível','cortar proteínas','corar o gel','medir a carga elétrica'],answer:1,explanation:'A PCR multiplica o material genético em ciclos sucessivos.'},
      {question:'Na eletroforese, os fragmentos são separados por:',options:['cor','tamanho e carga','temperatura','pH','massa atômica'],answer:1,explanation:'A migração no gel depende do tamanho e da carga dos fragmentos.'},
      {question:'Em um teste de paternidade, um marcador da criança que não está no perfil da mãe deve estar:',options:['no perfil do pai biológico','em qualquer pessoa','ausente em todos','duplicado','no perfil dos avós'],answer:0,explanation:'Cada marcador vem do pai ou da mãe; o que não é materno é paterno.'},
      {question:'O tratamento de dados genéticos no Brasil é regulado porque esses dados são:',options:['públicos por natureza','considerados sensíveis pela LGPD','imprecisos','descartáveis','de propriedade do laboratório'],answer:1,explanation:'A LGPD classifica dados genéticos como sensíveis, exigindo proteção reforçada.'}
    ]
  },
  'biologia::Ecologia e Meio Ambiente::Adaptações aos Ambientes Brasileiros': {
    intro: 'Cactos na caatinga, árvores de casca grossa no cerrado, plantas submersas no pantanal: cada ambiente brasileiro selecionou soluções próprias para falta ou excesso de água e fogo.',
    article: `
      <section id="caatinga"><h2>Caatinga: economia de água</h2>
      <p>Plantas xerófilas reduzem perda de água: folhas transformadas em espinhos (que também protegem), caule suculento que armazena água, cutícula espessa e estômatos que abrem à noite (metabolismo CAM).</p>
      <p>Animais apresentam adaptações complementares: hábitos noturnos, pele resistente, excreção de urina concentrada e estivação — redução do metabolismo em período seco.</p></section>
      <section id="cerrado"><h2>Cerrado: fogo e solo ácido</h2>
      <p>Árvores retorcidas, casca grossa e súber isolante protegem o câmbio do calor. Raízes profundas alcançam o lençol freático, o que mantém a folhagem verde mesmo na seca.</p>
      <p>Sementes de várias espécies germinam após o fogo, e algumas plantas rebrotam de estruturas subterrâneas. O fogo natural faz parte do sistema; o problema é o regime atual de queimadas frequentes e tardias, que atinge fauna e estoques de carbono.</p></section>
      <section id="amazonia"><h2>Amazônia e Pantanal: água em excesso</h2>
      <p>Na floresta de igapó, plantas passam parte do ano submersas e desenvolvem raízes respiratórias e adaptações para suportar hipoxia. Epífitas vivem sobre outras plantas para alcançar luz.</p>
      <p>No Pantanal, o pulso de inundação organiza a vida: peixes migram, aves nidificam em áreas alagadas sazonais. Alterar o regime da água compromete todo o ciclo, mesmo sem desmatar.</p>
      <figure class="visual-block"><figcaption>Soluções por ambiente</figcaption><p>Caatinga: espinhos, suculência, CAM, estivação</p><p>Cerrado: casca grossa, raiz profunda, germinação pós-fogo</p><p>Amazônia: raízes respiratórias, epífitas</p><p>Pantanal: ciclo de cheia e seca</p></figure></section>`,
    review: `<h2>Revisão · adaptações brasileiras</h2><ul><li>Caatinga: xerofilismo, CAM, estivação.</li><li>Cerrado: casca isolante, raiz profunda, relação com fogo.</li><li>Amazônia: igapó, raízes respiratórias, epífitas.</li><li>Pantanal: pulso de inundação organiza a vida.</li></ul><p><strong>Teste rápido:</strong> casca grossa no cerrado isola o câmbio do calor.</p>`,
    questions: [
      {question:'Folhas transformadas em espinhos na caatinga reduzem:',options:['a fotossíntese','a perda de água por transpiração','a absorção de nutrientes','o crescimento radicular','a produção de sementes'],answer:1,explanation:'Menor superfície foliar reduz transpiração em ambiente seco.'},
      {question:'Plantas com metabolismo CAM abrem os estômatos:',options:['ao meio-dia','à noite','nunca','só na chuva','apenas na germinação'],answer:1,explanation:'Abrir à noite reduz perda de água, fixando CO₂ em ácidos orgânicos.'},
      {question:'A casca grossa de árvores do cerrado protege:',options:['as raízes','o câmbio contra o calor do fogo','as folhas do vento','os frutos de insetos','as sementes da luz'],answer:1,explanation:'O súber isola o tecido condutor e permite rebrota após queimada.'},
      {question:'Raízes respiratórias em plantas de igapó são adaptação a:',options:['seca extrema','solo alagado com pouco oxigênio','alta salinidade','frio intenso','excesso de luz'],answer:1,explanation:'Em solo alagado, o oxigênio é escasso; estruturas aéreas captam ar.'},
      {question:'No Pantanal, o regime de cheia e seca é importante porque:',options:['impede a reprodução dos peixes','organiza ciclos de vida e migrações','elimina a vegetação aquática','aumenta a salinidade','reduz a biodiversidade'],answer:1,explanation:'O pulso de inundação sincroniza reprodução, migração e disponibilidade de recursos.'}
    ]
  },
  'biologia::Saúde e Patologias::Epidemiologia e Indicadores de Saúde': {
    intro: 'Epidemiologia conta quem adoece, onde e quando. Distinguir incidência de prevalência evita conclusões erradas sobre uma doença estar “crescendo”.',
    article: `
      <section id="medidas"><h2>Incidência e prevalência</h2>
      <p><strong>Incidência</strong> mede casos novos em um período, divididos pela população sob risco. Responde “quantos adoeceram”. <strong>Prevalência</strong> mede todos os casos existentes em um momento, divididos pela população. Responde “quantos estão doentes”.</p>
      <p>Exemplo: em uma cidade de 100 mil habitantes, 500 novos casos em um ano dão incidência de 500/100.000 = 0,5%. Se há 2.000 doentes no total, a prevalência é de 2%.</p>
      <p>Prevalência depende da incidência e da duração da doença: tratamento que cura rápido reduz prevalência sem alterar incidência.</p></section>
      <section id="surtos"><h2>Surto, epidemia, endemia e pandemia</h2>
      <p>Endemia é presença habitual em uma área (dengue em parte do Brasil). Surto é aumento localizado e súbito. Epidemia é aumento acima do esperado em área ampla. Pandemia é epidemia em vários continentes.</p>
      <p>Esses conceitos são relativos ao esperado, não a um número absoluto: 50 casos de sarampo em área livre da doença já é surto.</p></section>
      <section id="indicadores"><h2>Indicadores de saúde</h2>
      <p>Mortalidade infantil (óbitos de menores de 1 ano por mil nascidos vivos) reflete saneamento, pré-natal e acesso à saúde. Expectativa de vida e mortalidade materna completam o quadro. O IDH combina renda, educação e longevidade.</p>
      <p>Indicadores têm limites: médias escondem desigualdades. Um município com média boa pode ter bairros com mortalidade infantil alta — daí a importância de recortes por território, renda e raça.</p></section>`,
    review: `<h2>Revisão · epidemiologia</h2><ul><li>Incidência: casos novos; prevalência: casos existentes.</li><li>Prevalência = incidência × duração (aproximadamente).</li><li>Surto, epidemia, endemia e pandemia são relativos ao esperado.</li><li>Mortalidade infantil é indicador sensível de saneamento e acesso.</li></ul><p><strong>Teste rápido:</strong> cura rápida reduz prevalência, não a incidência.</p>`,
    questions: [
      {question:'A incidência de uma doença mede:',options:['todos os casos existentes','casos novos em um período','óbitos por mil habitantes','a letalidade','a duração média'],answer:1,explanation:'Incidência conta casos novos entre a população sob risco.'},
      {question:'Em uma cidade de 100 mil habitantes, 500 casos novos em um ano correspondem a incidência de:',options:['0,05%','0,5%','5%','50%','500%'],answer:1,explanation:'500/100.000 = 0,005 = 0,5%.'},
      {question:'Um tratamento que cura rapidamente os doentes tende a:',options:['aumentar a prevalência','reduzir a prevalência sem alterar a incidência','aumentar a incidência','não afetar nenhuma medida','aumentar a mortalidade'],answer:1,explanation:'Menos tempo doente significa menos casos existentes ao mesmo tempo.'},
      {question:'Dengue com número habitual de casos em determinada região, durante anos, caracteriza:',options:['pandemia','surto','endemia','epidemia explosiva','erradicação'],answer:2,explanation:'Presença habitual e esperada em uma área define endemia.'},
      {question:'A mortalidade infantil é considerada indicador sensível porque reflete:',options:['apenas genética','saneamento, pré-natal e acesso à saúde','somente renda','a densidade demográfica','o clima'],answer:1,explanation:'O indicador responde rapidamente a condições de vida e assistência.'}
    ]
  }
};
