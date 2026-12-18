// Conteúdo autoral por subtópico, escrito para quem está começando do zero.
export const biologiaGenetica4 = {
  'biologia::Genética e Biotecnologia::Transgênicos e Organismos Geneticamente Modificados': {
    intro: 'O que é de fato um transgênico, o que a lei exige e o que o debate realmente discute.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Organismo geneticamente modificado (OGM) é aquele cujo DNA foi alterado por engenharia genética.</p>
      <p>Transgênico é um tipo de OGM que recebeu gene de outra espécie.</p>
      <p>Nem todo OGM é transgênico: há alterações dentro da própria espécie.</p>
      <p>No Brasil, soja, milho e algodão transgênicos são amplamente cultivados.</p></section>

      <section id="como"><h2>Como se faz</h2>
      <p>Isola-se o gene de interesse com enzimas de restrição.</p>
      <p>Ele é inserido em um vetor, geralmente um plasmídeo.</p>
      <p>O vetor é introduzido na célula vegetal, e a planta é regenerada a partir dela.</p>
      <p>Depois, testa-se a presença e a expressão do gene em várias gerações.</p></section>

      <section id="exemplos"><h2>Exemplos conhecidos</h2>
      <p>Soja tolerante a herbicida: permite controlar plantas daninhas sem matar a cultura.</p>
      <p>Milho e algodão Bt: produzem uma proteína tóxica para certas lagartas.</p>
      <p>Mamão resistente a vírus, que salvou a produção no Havaí.</p>
      <p>Arroz dourado, enriquecido com precursores de vitamina A.</p></section>

      <section id="diferença"><h2>Diferença do melhoramento clássico</h2>
      <p>O melhoramento tradicional cruza plantas e seleciona descendentes.</p>
      <p>Ele troca milhares de genes de uma vez, sem controle preciso.</p>
      <p>A transgenia insere um ou poucos genes conhecidos.</p>
      <p>Paradoxalmente, é mais específica, mas gera mais debate público.</p></section>

      <section id="benefícios"><h2>Argumentos favoráveis</h2>
      <p>Aumento de produtividade por área, reduzindo pressão sobre novas áreas.</p>
      <p>Menor uso de inseticidas em culturas Bt.</p>
      <p>Alimentos fortificados para combater carências nutricionais.</p>
      <p>Resistência a seca e a pragas em regiões vulneráveis.</p></section>

      <section id="riscos"><h2>Riscos apontados</h2>
      <p>Fluxo gênico para variedades convencionais e plantas silvestres.</p>
      <p>Seleção de pragas resistentes, como já ocorreu com o algodão Bt.</p>
      <p>Dependência de poucas empresas e de sementes patenteadas.</p>
      <p>Impactos sobre insetos não alvo e sobre a biodiversidade do solo.</p></section>

      <section id="lei"><h2>A lei brasileira</h2>
      <p>A Lei de Biossegurança, de 2005, regula pesquisa e comércio de OGMs.</p>
      <p>A CTNBio avalia risco caso a caso e emite parecer técnico.</p>
      <p>Órgãos como Anvisa e Ibama também participam conforme a finalidade.</p>
      <p>O STF validou a lei em 2008, em ação sobre pesquisa com células-tronco.</p></section>

      <section id="rótulo"><h2>Rotulagem</h2>
      <p>O decreto de 2003 exige informar a presença de transgênicos acima de 1%.</p>
      <p>Decisões judiciais posteriores alteraram a aplicação prática.</p>
      <p>O debate envolve direito à informação e custo de rastreabilidade.</p>
      <p>Na União Europeia, a rotulagem é obrigatória e mais rigorosa.</p></section>

      <section id="mitos"><h2>Mitos frequentes</h2>
      <p>"Transgênico causa câncer" não tem sustentação científica como afirmação geral.</p>
      <p>Cada evento é avaliado individualmente: não existe "risco único".</p>
      <p>Alimentos transgênicos aprovados passam por avaliação de segurança alimentar.</p>
      <p>Isso não elimina a necessidade de monitoramento contínuo.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Diferenciar OGM, transgênico e melhoramento clássico é cobrança conceitual.</p>
      <p>Aparecem questões com textos de opinião sobre benefícios e riscos.</p>
      <p>Relacionar a CTNBio à avaliação de risco é comum.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Todo OGM é transgênico."</strong> Transgênico é uma categoria de OGM.</p>
      <p><strong>"Transgênico é sinônimo de agrotóxico."</strong> São coisas diferentes, ainda que relacionadas no debate agrícola.</p>
      <p><strong>"Não há estudos."</strong> Há avaliações regulatórias e literatura científica ampla.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>OGM:</strong> organismo com DNA alterado por engenharia.</p>
      <p><strong>Bt:</strong> bactéria cujo gene confere resistência a lagartas.</p>
      <p><strong>CTNBio:</strong> comissão técnica de biossegurança.</p>
      <p><strong>Fluxo gênico:</strong> passagem de genes entre populações.</p>
      <p>Em uma frase: transgenia é precisão técnica em meio a um debate político.</p></section>`,
    review: `<h2>Revisão · Transgênicos</h2><ul><li>OGM × transgênico.</li><li>Soja RR, milho Bt.</li><li>Benefícios e riscos.</li><li>Lei 11.105/2005 e CTNBio.</li><li>Rotulagem.</li></ul><p><strong>Teste rápido:</strong> Bt mata lagartas, não o agricultor.</p>`,
    questions: [
      {question:'Um transgênico é um organismo que:',options:['recebeu gene de outra espécie','teve o DNA removido','foi clonado','sofreu mutação natural','perdeu cromossomos'],answer:0,explanation:'Categoria de OGM.'},
      {question:'O milho Bt é resistente a:',options:['lagartas','herbicidas','seca','fungos do solo','geadas'],answer:0,explanation:'Produz proteína tóxica para certos insetos.'},
      {question:'No Brasil, a avaliação de risco de OGMs cabe à:',options:['CTNBio','Anvisa apenas','EMBRAPA','CNPq','ONU'],answer:0,explanation:'Comissão criada pela Lei de Biossegurança.'},
      {question:'Um risco associado ao uso prolongado de culturas Bt é:',options:['seleção de pragas resistentes','aumento do uso de inseticidas','perda de sabor','redução da fotossíntese','aumento da chuva ácida'],answer:0,explanation:'Já observado em campo.'},
      {question:'O melhoramento clássico difere da transgenia por:',options:['transferir muitos genes sem controle preciso','não alterar o DNA','ser sempre mais seguro','não gerar variabilidade','usar apenas animais'],answer:0,explanation:'Cruza genomas inteiros.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Clonagem e Células-Tronco': {
    intro: 'Copiar um indivíduo e produzir qualquer tecido: duas ideias que a mídia mistura.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Clonar é produzir uma cópia geneticamente idêntica.</p>
      <p>Em biologia, o termo se aplica a genes, células e organismos.</p>
      <p>A clonagem reprodutiva gera um indivíduo; a terapêutica produz células para tratamento.</p>
      <p>São processos diferentes, com finalidades e implicações éticas distintas.</p></section>

      <section id="dolly"><h2>O caso Dolly</h2>
      <p>Em 1996, na Escócia, nasceu a primeira ovelha clonada a partir de célula adulta.</p>
      <p>Retirou-se o núcleo de uma célula da glândula mamária e o colocaram em um óvulo sem núcleo.</p>
      <p>O embrião foi implantado em uma mãe de aluguel.</p>
      <p>O feito mostrou que o núcleo adulto mantém o potencial de dirigir todo o desenvolvimento.</p></section>

      <section id="reprodutiva"><h2>Clonagem reprodutiva</h2>
      <p>Transferência nuclear de célula somática, seguida de gestação.</p>
      <p>Foi aplicada a ovelhas, vacas, cães e macacos.</p>
      <p>Costuma ter alta taxa de falhas e problemas de saúde nos clones.</p>
      <p>Em humanos, é proibida na maioria dos países, inclusive no Brasil.</p></section>

      <section id="terapêutica"><h2>Clonagem terapêutica</h2>
      <p>O objetivo não é gerar indivíduo, e sim obter células-tronco embrionárias.</p>
      <p>Essas células poderiam gerar tecidos compatíveis com o paciente.</p>
      <p>O embrião é destruído no processo, o que gera o debate ético.</p>
      <p>No Brasil, a Lei de Biossegurança permite pesquisas com embriões inviáveis ou congelados há mais de três anos.</p></section>

      <section id="tipos"><h2>Tipos de células-tronco</h2>
      <p>Totipotentes: podem formar qualquer tecido e anexos embrionários; são as do zigoto.</p>
      <p>Pluripotentes: formam quase todos os tecidos, mas não os anexos.</p>
      <p>Multipotentes: originam células de um tecido específico, como a medula óssea.</p>
      <p>Quanto maior a potência, maior o potencial e o debate ético.</p></section>

      <section id="adultas"><h2>Células-tronco adultas</h2>
      <p>Existem em medula óssea, pele, intestino e outros tecidos.</p>
      <p>Já são usadas em transplantes de medula para leucemias.</p>
      <p>Têm plasticidade menor que as embrionárias.</p>
      <p>Não exigem destruição de embriões, o que reduz a controvérsia.</p></section>

      <section id="ips"><h2>As células iPS</h2>
      <p>Em 2006, Shinya Yamanaka reprogramou células adultas para um estado semelhante ao embrionário.</p>
      <p>Receberam o nome de células-tronco pluripotentes induzidas.</p>
      <p>A técnica rendeu o Nobel de Medicina em 2012.</p>
      <p>Ela contorna parte do debate ético, mas ainda tem desafios de segurança.</p></section>

      <section id="aplicações"><h2>Aplicações e limites</h2>
      <p>Medicina regenerativa para cartilagem, pele e córnea.</p>
      <p>Tratamento de doenças hematológicas com transplante de medula.</p>
      <p>Ainda há risco de formação de tumores e de rejeição.</p>
      <p>Muitas promessas divulgadas não têm comprovação clínica.</p></section>

      <section id="clínicas"><h2>Cuidado com clínicas milagrosas</h2>
      <p>Existem clínicas que vendem tratamentos sem evidência científica.</p>
      <p>No Brasil, a Anvisa regula o uso de células-tronco em terapias.</p>
      <p>Promessas de cura para doenças degenerativas exigem cautela.</p>
      <p>Isso é bioética aplicada ao cotidiano.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Diferenciar clonagem reprodutiva e terapêutica é cobrança constante.</p>
      <p>Classificar células-tronco por potência aparece muito.</p>
      <p>O caso Dolly é usado para explicar transferência nuclear.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Clonagem terapêutica cria um bebê."</strong> Ela produz células, não indivíduos.</p>
      <p><strong>"Clone é cópia perfeita."</strong> O DNA nuclear é igual, mas mitocôndrias e ambiente diferem.</p>
      <p><strong>"Toda célula-tronco é embrionária."</strong> Existem adultas e induzidas.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Transferência nuclear:</strong> núcleo transplantado para óvulo sem núcleo.</p>
      <p><strong>Pluripotente:</strong> forma quase todos os tecidos.</p>
      <p><strong>iPS:</strong> célula adulta reprogramada.</p>
      <p><strong>Medicina regenerativa:</strong> reconstrução de tecidos.</p>
      <p>Em uma frase: clonar é copiar; reprogramar é reescrever a função.</p></section>`,
    review: `<h2>Revisão · Clonagem</h2><ul><li>Dolly, 1996.</li><li>Reprodutiva × terapêutica.</li><li>Totipotente, pluripotente, multipotente.</li><li>iPS, 2006.</li><li>Lei de Biossegurança.</li></ul><p><strong>Teste rápido:</strong> iPS = célula adulta reprogramada.</p>`,
    questions: [
      {question:'A ovelha Dolly foi produzida por:',options:['transferência nuclear de célula adulta','fertilização in vitro','clonagem de embrião por fissão','mutação induzida','edição com CRISPR'],answer:0,explanation:'Núcleo de célula mamária em óvulo sem núcleo.'},
      {question:'A clonagem terapêutica tem como objetivo:',options:['obter células-tronco para tratamento','gerar um bebê','produzir gametas','corrigir mutações','criar órgãos artificiais'],answer:0,explanation:'Não gera indivíduo.'},
      {question:'Células-tronco pluripotentes podem:',options:['formar quase todos os tecidos','formar apenas um tecido','formar só sangue','não se dividir','formar apenas anexos embrionários'],answer:0,explanation:'Mas não os anexos.'},
      {question:'As células iPS são obtidas por:',options:['reprogramação de células adultas','extração de embriões','clonagem reprodutiva','fertilização','mutação espontânea'],answer:0,explanation:'Técnica de Yamanaka.'},
      {question:'No Brasil, a pesquisa com células-tronco embrionárias é permitida:',options:['com embriões inviáveis ou congelados há mais de três anos','em qualquer situação','apenas com embriões humanos viáveis','somente no exterior','apenas para reprodução assistida'],answer:0,explanation:'Conforme a Lei de Biossegurança de 2005.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Terapia Gênica e Edição Genética': {
    intro: 'Corrigir o gene defeituoso: o que já funciona na medicina e o que ainda é promessa.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Terapia gênica é a introdução de material genético para tratar uma doença.</p>
      <p>Pode substituir um gene defeituoso, silenciar um gene indesejado ou inserir uma nova função.</p>
      <p>É diferente de tratar sintomas: a intervenção é na causa genética.</p>
      <p>Já existem terapias aprovadas, mas a maioria ainda é experimental.</p></section>

      <section id="somática"><h2>Somática × germinativa</h2>
      <p>Na terapia somática, alteram-se células do paciente, sem transmitir aos filhos.</p>
      <p>É a forma aceita e regulamentada na maioria dos países.</p>
      <p>Na germinativa, alteram-se células reprodutivas ou embriões, com efeito hereditário.</p>
      <p>Esta é proibida em boa parte do mundo, por razões éticas e de segurança.</p></section>

      <section id="vetores"><h2>Como o gene entra</h2>
      <p>Vetores virais são os mais usados: o vírus é modificado para não causar doença.</p>
      <p>Retrovírus integram o gene ao genoma; adenovírus não integram.</p>
      <p>Há também vetores não virais, como lipossomos e plasmídeos.</p>
      <p>Cada escolha envolve risco de mutagênese, eficiência e durabilidade.</p></section>

      <section id="exvivo"><h2>Ex vivo e in vivo</h2>
      <p>Ex vivo: retiram-se células do paciente, elas são modificadas e devolvidas.</p>
      <p>In vivo: o vetor é aplicado diretamente no corpo.</p>
      <p>O ex vivo permite controle maior, mas exige infraestrutura cara.</p>
      <p>O in vivo é mais simples, porém menos controlável.</p></section>

      <section id="casos"><h2>Casos históricos e atuais</h2>
      <p>Em 1990, a primeira terapia gênica tratou uma criança com imunodeficiência grave.</p>
      <p>Depois vieram tratamentos para hemofilia, talassemia e doenças oculares hereditárias.</p>
      <p>Vacinas de mRNA usam a mesma lógica de instruir a célula a produzir uma proteína.</p>
      <p>CAR-T, usado em leucemias, modifica linfócitos do próprio paciente.</p></section>

      <section id="crispr"><h2>CRISPR e edição</h2>
      <p>CRISPR-Cas9 permite cortar o DNA em um ponto escolhido.</p>
      <p>Depois, o sistema de reparo da célula costura a sequência.</p>
      <p>Pode desligar um gene defeituoso ou corrigir uma mutação.</p>
      <p>Doudna e Charpentier ganharam o Nobel de Química em 2020.</p></section>

      <section id="riscos"><h2>Riscos</h2>
      <p>Edições fora do alvo podem afetar outros genes.</p>
      <p>O sistema imune pode reagir ao vetor viral.</p>
      <p>O efeito pode ser temporário, exigindo novas aplicações.</p>
      <p>Em crianças, o crescimento altera a proporção entre células modificadas e não modificadas.</p></section>

      <section id="he"><h2>O caso He Jiankui</h2>
      <p>Em 2018, o cientista chinês anunciou bebês com genes editados para resistir ao HIV.</p>
      <p>O procedimento foi condenado internacionalmente por falta de necessidade e de consentimento adequado.</p>
      <p>Ele foi condenado à prisão na China.</p>
      <p>O caso consolidou a moratória sobre edição germinativa em humanos.</p></section>

      <section id="regulação"><h2>Regulação</h2>
      <p>No Brasil, a pesquisa com terapia gênica exige aprovação da CTNBio e da Anvisa.</p>
      <p>Comitês de ética avaliam protocolos e consentimento.</p>
      <p>Para doenças raras, o custo é um dos maiores obstáculos de acesso.</p>
      <p>Há debates sobre financiamento público e incorporação no SUS.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Diferenciar terapia somática de germinativa é cobrança central.</p>
      <p>Questões com CRISPR aparecem em interpretação de texto científico.</p>
      <p>O caso He Jiankui é usado para discutir ética em ciência.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Terapia gênica já cura tudo."</strong> Poucas são aprovadas e muitas são experimentais.</p>
      <p><strong>"Editar gene é sempre hereditário."</strong> Só quando atinge células germinativas.</p>
      <p><strong>"CRISPR é perfeito."</strong> Há efeitos fora do alvo e mosaicismo.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Vetor:</strong> veículo do material genético.</p>
      <p><strong>Somática:</strong> altera células do corpo, não hereditária.</p>
      <p><strong>Off-target:</strong> edição fora do local desejado.</p>
      <p><strong>Mosaicismo:</strong> nem todas as células foram editadas.</p>
      <p>Em uma frase: editar é promissor, mas ainda é cirurgia molecular de precisão delicada.</p></section>`,
    review: `<h2>Revisão · Terapia gênica</h2><ul><li>Somática × germinativa.</li><li>Vetores virais e não virais.</li><li>Ex vivo e in vivo.</li><li>CRISPR, Nobel 2020.</li><li>Caso He Jiankui.</li></ul><p><strong>Teste rápido:</strong> germinativa é proibida na maioria dos países.</p>`,
    questions: [
      {question:'A terapia gênica somática:',options:['não é transmitida aos descendentes','altera gametas','é proibida no Brasil','só usa CRISPR','é feita apenas em plantas'],answer:0,explanation:'Altera células do corpo do paciente.'},
      {question:'O sistema CRISPR-Cas9 foi reconhecido com o Nobel de:',options:['Química, em 2020','Medicina, em 2005','Física, em 2010','Paz, em 2015','Medicina, em 2022'],answer:0,explanation:'Doudna e Charpentier.'},
      {question:'Vetores virais são usados para:',options:['introduzir material genético na célula','cortar o DNA','amplificar o DNA','separar proteínas','corar cromossomos'],answer:0,explanation:'Vírus modificado, sem causar doença.'},
      {question:'Edições fora do alvo são chamadas de:',options:['off-target','mosaicismo','crossing-over','epistasia','transgenia'],answer:0,explanation:'Risco importante da edição.'},
      {question:'O caso He Jiankui envolveu:',options:['edição de embriões humanos','clonagem de primatas','transgênico agrícola','teste de paternidade','terapia com iPS'],answer:0,explanation:'Condenado e preso na China.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Bioética e Implicações Sociais': {
    intro: 'Quem decide o que a genética pode fazer — e como proteger quem é afetado.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Bioética é a reflexão sobre os limites éticos das intervenções na vida.</p>
      <p>Ela surgiu com força após a Segunda Guerra e os experimentos nazistas.</p>
      <p>Envolve genética, saúde, ambiente e pesquisa com seres humanos.</p>
      <p>Não busca proibir tudo, mas definir critérios justificáveis.</p></section>

      <section id="princípios"><h2>Os quatro princípios</h2>
      <p>Autonomia: respeitar a decisão informada da pessoa.</p>
      <p>Beneficência: buscar o benefício.</p>
      <p>Não maleficência: evitar o dano.</p>
      <p>Justiça: distribuir riscos e benefícios de forma equitativa.</p></section>

      <section id="consentimento"><h2>Consentimento informado</h2>
      <p>A pessoa deve entender riscos, benefícios e alternativas antes de participar.</p>
      <p>Precisa ser livre, sem coerção econômica ou institucional.</p>
      <p>No Brasil, comitês de ética em pesquisa e a Conep avaliam protocolos.</p>
      <p>Populações vulneráveis exigem proteção adicional.</p></section>

      <section id="privacidade"><h2>Privacidade genética</h2>
      <p>O genoma revela informações sobre saúde e sobre parentes.</p>
      <p>Vazamentos podem afetar emprego e seguros.</p>
      <p>A LGPD, de 2018, trata dados genéticos como dados sensíveis.</p>
      <p>Alguns países proíbem discriminação por informação genética.</p></section>

      <section id="eugenia"><h2>Eugenia: o alerta histórico</h2>
      <p>Movimentos eugênicos do início do século XX defenderam controlar a reprodução.</p>
      <p>Leis de esterilização forçada existiram em vários países, inclusive no Brasil.</p>
      <p>O nazismo levou a lógica ao genocídio.</p>
      <p>Por isso a memória histórica pesa tanto no debate sobre edição genética.</p></section>

      <section id="testes"><h2>Testes genéticos</h2>
      <p>Preditivos indicam risco de doenças futuras.</p>
      <p>Diagnósticos confirmam condições já presentes.</p>
      <p>De ancestralidade informam origens populacionais, com limites estatísticos.</p>
      <p>Resultados exigem interpretação profissional e aconselhamento.</p></section>

      <section id="aconselhamento"><h2>Aconselhamento genético</h2>
      <p>Orienta famílias sobre riscos, exames e opções reprodutivas.</p>
      <p>Deve ser não diretivo: informa sem impor decisões.</p>
      <p>Ajuda casais com histórico de doenças recessivas.</p>
      <p>É um direito do paciente, não uma obrigação.</p></section>

      <section id="patentes"><h2>Patentes e acesso</h2>
      <p>Discute-se patentear genes e técnicas.</p>
      <p>Patentes podem financiar pesquisa, mas encarecer tratamentos.</p>
      <p>Doenças raras e terapias caríssimas criam dilemas de justiça.</p>
      <p>O equilíbrio entre inovação e acesso é o centro do debate.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Os quatro princípios aparecem em questões discursivas.</p>
      <p>Casos de discriminação genética são usados em interpretação.</p>
      <p>Eugenia é tema recorrente em história da ciência e ética.</p>
      <p>Discutir justiça distributiva em terapia gênica é uma boa forma de fechar a questão.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Bioética serve para proibir pesquisas."</strong> Serve para orientar e regular.</p>
      <p><strong>"Consentimento é assinar um papel."</strong> Exige compreensão real.</p>
      <p><strong>"Eugenia é coisa só do passado."</strong> Reaparece em discursos sobre aperfeiçoamento genético.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Autonomia:</strong> decisão livre e informada.</p>
      <p><strong>Conep:</strong> comissão nacional de ética em pesquisa.</p>
      <p><strong>Teste preditivo:</strong> estima risco futuro.</p>
      <p><strong>Eugenia:</strong> ideia de melhorar a população por seleção reprodutiva.</p>
      <p>Em uma frase: tecnologia sem ética vira risco social.</p>
      <p>Um caso para memorizar: testar ancestralidade em um site pode revelar parentes desconhecidos.</p>
      <p>Isso afeta pessoas que nunca consentiram com o teste, o que mostra que o dado genético é coletivo.</p>
      <p>Por isso as discussões sobre privacidade genética raramente envolvem apenas um indivíduo.</p>
      <p>Outro ponto frequente na prova: seguros de vida e planos de saúde não podem usar dados genéticos de forma discriminatória.</p></section>`,
    review: `<h2>Revisão · Bioética</h2><ul><li>Quatro princípios.</li><li>Consentimento informado.</li><li>Privacidade e LGPD.</li><li>Eugenia e memória histórica.</li><li>Aconselhamento genético.</li></ul><p><strong>Teste rápido:</strong> autonomia, beneficência, não maleficência, justiça.</p>`,
    questions: [
      {question:'O princípio que exige decisão livre e esclarecida é a:',options:['autonomia','beneficência','justiça','não maleficência','equidade'],answer:0,explanation:'Base do consentimento informado.'},
      {question:'A Conep atua:',options:['na avaliação ética de pesquisas','no cultivo de transgênicos','na perícia criminal','no registro de patentes','na fiscalização sanitária'],answer:0,explanation:'Comissão nacional.'},
      {question:'A LGPD classifica dados genéticos como:',options:['dados sensíveis','dados públicos','dados anônimos','dados comerciais','dados estatísticos'],answer:0,explanation:'Exigem proteção reforçada.'},
      {question:'A eugenia histórica levou a práticas como:',options:['esterilização forçada','vacinação em massa','transplantes','triagem neonatal','aconselhamento genético'],answer:0,explanation:'Aplicada em vários países.'},
      {question:'O aconselhamento genético deve ser:',options:['não diretivo','obrigatório','punitivo','sigiloso apenas para o médico','feito por leigos'],answer:0,explanation:'Informa sem impor decisões.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Identificação Humana por DNA e Aplicações Forenses': {
    intro: 'Como uma gota de saliva resolve um crime e um teste de paternidade.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>O DNA é único em cada pessoa, exceto em gêmeos monozigóticos.</p>
      <p>Por isso serve como identidade biológica.</p>
      <p>A aplicação forense compara regiões específicas do genoma.</p>
      <p>Não se sequencia o genoma inteiro: analisam-se marcadores altamente variáveis.</p></section>

      <section id="str"><h2>Os marcadores STR</h2>
      <p>São repetições curtas em tandem, com número variável de repetições.</p>
      <p>Cada pessoa tem um padrão próprio de repetições herdado dos pais.</p>
      <p>Analisando 15 a 20 marcadores, a probabilidade de coincidência é mínima.</p>
      <p>É o padrão usado em bancos de perfis genéticos.</p></section>

      <section id="processo"><h2>O processo</h2>
      <p>Coleta-se material biológico: sangue, saliva, raiz de cabelo, ossos, dentes.</p>
      <p>O DNA é extraído e amplificado por PCR.</p>
      <p>Os fragmentos são separados por eletroforese capilar.</p>
      <p>O perfil é comparado com a amostra de referência.</p></section>

      <section id="paternidade"><h2>Teste de paternidade</h2>
      <p>Metade dos alelos da criança vem do pai e metade da mãe.</p>
      <p>Se um alelo da criança não está na mãe, deve estar no pai.</p>
      <p>A exclusão de paternidade é conclusiva quando há incompatibilidade.</p>
      <p>A confirmação é dada em grau de probabilidade superior a 99,99%.</p></section>

      <section id="mitocondrial"><h2>DNA mitocondrial</h2>
      <p>É herdado apenas da mãe.</p>
      <p>Permite traçar linhagem materna por gerações.</p>
      <p>É mais resistente à degradação e útil em ossos antigos.</p>
      <p>Não identifica indivíduo com precisão, mas indica linhagem.</p></section>

      <section id="y"><h2>Cromossomo Y</h2>
      <p>Passa de pai para filho homem.</p>
      <p>Serve para traçar linhagem paterna.</p>
      <p>Em casos de estupro, pode indicar parentesco masculino.</p>
      <p>É usado junto com STR autossômicos.</p></section>

      <section id="história"><h2>Casos que marcaram</h2>
      <p>Em 1987, Colin Pitchfork foi o primeiro condenado com base em DNA.</p>
      <p>O DNA identificou restos de desaparecidos e vítimas de desastres.</p>
      <p>Também inocentou pessoas condenadas injustamente.</p>
      <p>É uma das contribuições mais concretas da genética à justiça.</p></section>

      <section id="banco"><h2>Bancos de perfis</h2>
      <p>A Lei 12.654, de 2012, previu a coleta de DNA de condenados por crimes graves.</p>
      <p>O banco nacional já ajudou a resolver casos antigos.</p>
      <p>Há debate sobre prazo de armazenamento e privacidade.</p>
      <p>A LGPD se aplica a esses dados, considerados sensíveis.</p></section>

      <section id="limites"><h2>Limites e erros</h2>
      <p>Contaminação da amostra é o principal risco técnico.</p>
      <p>Amostras degradadas podem dar resultados inconclusivos.</p>
      <p>Gêmeos monozigóticos não são distinguidos por STR.</p>
      <p>Interpretação exige cadeia de custódia rigorosa.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Explicar o princípio do teste de paternidade é cobrança frequente.</p>
      <p>Questões sobre DNA mitocondrial e linhagem materna aparecem muito.</p>
      <p>Interpretação de laudos com bandas de gel é comum.</p>
      <p>Também aparece a comparação entre STR autossômico, mtDNA e cromossomo Y em termos de poder de identificação.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"O teste lê o genoma inteiro."</strong> Analisa marcadores específicos.</p>
      <p><strong>"DNA mitocondrial identifica uma pessoa."</strong> Indica linhagem materna.</p>
      <p><strong>"Gêmeos idênticos podem ser separados por STR."</strong> Não podem, pelo método padrão.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>STR:</strong> repetição curta em tandem.</p>
      <p><strong>Cadeia de custódia:</strong> registro do trajeto da prova.</p>
      <p><strong>Eletroforese capilar:</strong> separação de fragmentos com alta resolução.</p>
      <p><strong>Exclusão:</strong> resultado que descarta a paternidade.</p>
      <p>Em uma frase: o DNA não mente, mas a amostra pode ser mal cuidada.</p>
      <p>A cadeia de custódia é a garantia jurídica de que a amostra não foi trocada.</p>
      <p>Em perícias reais, o laboratório registra quem coletou, onde e como armazenou.</p></section>`,
    review: `<h2>Revisão · DNA forense</h2><ul><li>STR e PCR.</li><li>Teste de paternidade.</li><li>DNA mitocondrial e Y.</li><li>Pitchfork, 1987.</li><li>Banco de perfis, 2012.</li></ul><p><strong>Teste rápido:</strong> mtDNA → linhagem materna.</p>`,
    questions: [
      {question:'Os marcadores mais usados em identificação forense são:',options:['STR','genes de resistência','códons de parada','plasmídeos','íntrons gigantes'],answer:0,explanation:'Repetições curtas em tandem.'},
      {question:'No teste de paternidade, o alelo ausente na mãe deve estar:',options:['no pai biológico','no irmão','na avó','em nenhum parente','no DNA mitocondrial'],answer:0,explanation:'Metade do material vem do pai.'},
      {question:'O DNA mitocondrial é herdado de:',options:['apenas da mãe','apenas do pai','de ambos','de irmãos','do cônjuge'],answer:0,explanation:'Traça linhagem materna.'},
      {question:'Gêmeos monozigóticos não são diferenciados por STR porque:',options:['têm o mesmo perfil genético','não têm DNA','têm DNA mitocondrial diferente','são sempre do mesmo sexo','não podem ser testados'],answer:0,explanation:'São clones naturais.'},
      {question:'A Lei 12.654, de 2012, trata de:',options:['coleta de DNA de condenados','rotulagem de transgênicos','pesquisa com embriões','patentes genéticas','aconselhamento genético'],answer:0,explanation:'Banco nacional de perfis.'}
    ]
  }
};
