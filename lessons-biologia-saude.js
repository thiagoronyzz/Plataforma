// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaSaude = {
  'biologia::Saúde e Patologias::Microbiologia': {
    intro: 'A maior parte dos micro-organismos não causa doença. Conhecer os grupos ajuda a entender tratamento e prevenção.',
    article: `
      <section id="grupos"><h2>Os grupos</h2>
      <p>Bactérias são procariontes, com parede celular e reprodução por divisão binária.</p>
      <p>Vírus não têm célula: são material genético envolto por proteína e dependem de um hospedeiro para se replicar.</p>
      <p>Fungos são eucariontes, com parede de quitina e nutrição por absorção. Protozoários são eucariontes unicelulares.</p>
      <figure class="visual-block"><figcaption>Classificação simples</figcaption><p>Bactéria: procarionte</p><p>Vírus: acelular</p><p>Fungo: eucarionte com parede de quitina</p><p>Protozoário: eucarionte unicelular</p></figure></section>
      <section id="cultivo"><h2>Isolamento e identificação</h2>
      <p>Bactérias crescem em meios de cultura e formam colônias. A coloração de Gram separa em dois grandes grupos pela parede.</p>
      <p>Vírus exigem cultivo em células vivas, o que torna o diagnóstico mais complexo e caro.</p>
      <p>Testes moleculares, como PCR, detectam material genético com alta sensibilidade.</p>
      <div class="lesson-note"><strong>Antibiótico não é para vírus</strong><p>Antibióticos atuam sobre estruturas bacterianas, como a parede ou os ribossomos. Em viroses, não têm efeito e ainda selecionam bactérias resistentes.</p></div></section>
      <section id="flora"><h2>Microbiota</h2>
      <p>O corpo abriga trilhões de micro-organismos, sobretudo no intestino, que auxiliam a digestão e competem com patógenos.</p>
      <p>Essa microbiota produz vitaminas, treina o sistema imune e protege contra invasores.</p>
      <p>Uso indiscriminado de antibióticos altera esse equilíbrio e pode favorecer infecções oportunistas.</p></section>
      <section id="resolucao"><h2>Escolhendo o tratamento</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um paciente com gripe pede antibiótico. Qual a conduta correta?</h3><ol><li>A gripe é causada por vírus.</li><li>Antibióticos não têm alvo viral.</li><li>Usar sem indicação seleciona bactérias resistentes.</li><li>O tratamento é sintomático, com orientação médica.</li></ol><p>O uso indevido não só é inútil como prejudicial à saúde pública, ao acelerar a resistência.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Bactéria, vírus, fungo e protozoário. Gram classifica bactérias. Antibiótico só atua em bactérias. Microbiota protege.</p></section>`,
    review: `<h2>Revisão · microbiologia</h2><ul><li>Bactérias são procariontes.</li><li>Vírus são acelulares e parasitas obrigatórios.</li><li>Fungos têm parede de quitina.</li><li>Gram separa bactérias em dois grupos.</li><li>Antibiótico não trata virose.</li></ul><p><strong>Teste rápido:</strong> gripe é viral e não responde a antibiótico.</p>`,
    questions: [
      {question:'Os vírus são considerados acelulares porque:',options:['têm parede','não têm organização celular','são eucariontes','têm ribossomos','se reproduzem sozinhos'],answer:1,explanation:'São material genético com capsídeo, sem metabolismo próprio.'},
      {question:'A parede celular dos fungos é formada por:',options:['celulose','quitina','peptideoglicano','proteína','sílica'],answer:1,explanation:'A quitina também forma o exoesqueleto de artrópodes.'},
      {question:'Antibióticos atuam em bactérias porque:',options:['destroem o DNA viral','atingem estruturas bacterianas específicas','matam fungos','aumentam a imunidade','neutralizam toxinas'],answer:1,explanation:'Estruturas como parede e ribossomo bacteriano são alvos.'},
      {question:'A microbiota intestinal é importante porque:',options:['causa sempre doença','auxilia digestão e compete com patógenos','produz antibióticos','elimina água','substitui o sistema imune'],answer:1,explanation:'Ela participa do metabolismo e da defesa.'},
      {question:'A coloração de Gram permite:',options:['cultivar vírus','separar bactérias em dois grupos','identificar fungos','medir pH','ver protozoários'],answer:1,explanation:'A estrutura da parede define a retenção do corante.'}
    ]
  },
  'biologia::Saúde e Patologias::Viroses': {
    intro: 'Vírus causam desde resfriados até epidemias globais. Prevenir depende de vacina, higiene e controle de vetores.',
    article: `
      <section id="mecanismo"><h2>Como o vírus age</h2>
      <p>O vírus reconhece um receptor na célula hospedeira, injeta seu material genético e usa a maquinaria celular para se replicar.</p>
      <p>O ciclo pode ser lítico, com destruição da célula, ou lisogênico, com integração ao genoma e latência.</p>
      <p>Alguns vírus sofrem mutação rápida, o que dificulta vacinas e explica a necessidade de atualização anual, como na gripe.</p>
      <figure class="visual-block"><figcaption>Viroses e transmissão</figcaption><p>Respiratória: gotículas</p><p>Fecal-oral: água e alimento</p><p>Sanguínea: sangue e sexo</p><p>Vetorial: mosquitos</p></figure></section>
      <section id="exemplos"><h2>Exemplos</h2>
      <p>Dengue, zika e chikungunya têm o Aedes aegypti como vetor, com transmissão por picada da fêmea.</p>
      <p>HIV ataca linfócitos T auxiliares e é transmitido por sangue, relação sexual e de mãe para filho.</p>
      <p>HPV está associado ao câncer de colo do útero e tem vacina disponível.</p>
      <div class="lesson-note"><strong>Prevenção por via</strong><p>Vírus respiratórios pedem ventilação e etiqueta respiratória; os fecais-orais, saneamento; os vetoriais, eliminação de criadouros; os sanguíneos, preservativo e controle de sangue doado.</p></div></section>
      <section id="tratamento"><h2>Tratamento</h2>
      <p>Antivirais são específicos e atuam em etapas da replicação, como entrada, transcrição ou montagem.</p>
      <p>Muitas viroses são combatidas por suporte clínico: hidratação, repouso e controle de sintomas.</p>
      <p>Vacinas são a medida mais eficaz em saúde pública, porque reduzem casos e transmissão.</p></section>
      <section id="resolucao"><h2>Controlando um surto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma área com aumento de dengue, qual medida ataca a causa?</h3><ol><li>A transmissão depende da picada do mosquito.</li><li>Eliminar água parada reduz criadouros.</li><li>Nebulização mata adultos, mas tem efeito temporário.</li><li>A ação mais duradoura é saneamento e eliminação de recipientes.</li></ol><p>Combater o vetor reduz a transmissão, mas não substitui atendimento e vigilância epidemiológica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Vírus usam a célula hospedeira. Prevenção depende da via de transmissão. Vacina é a medida mais eficaz.</p></section>`,
    review: `<h2>Revisão · viroses</h2><ul><li>Vírus precisa de célula hospedeira.</li><li>Ciclo lítico destrói a célula; lisogênico integra.</li><li>Aedes transmite dengue, zika e chikungunya.</li><li>HIV ataca linfócitos T auxiliares.</li><li>Vacina é a principal medida preventiva.</li></ul><p><strong>Teste rápido:</strong> dengue se previne eliminando criadouros do vetor.</p>`,
    questions: [
      {question:'O ciclo lisogênico se caracteriza por:',options:['destruir a célula imediatamente','integrar o genoma viral e permanecer latente','não infectar','usar antibiótico','formar esporos'],answer:1,explanation:'O material viral é replicado junto ao da célula.'},
      {question:'A dengue é transmitida por:',options:['gotículas','Aedes aegypti','água contaminada','sangue apenas','contato direto'],answer:1,explanation:'A picada da fêmea do mosquito transmite o vírus.'},
      {question:'O HIV compromete a defesa porque infecta:',options:['hemácias','linfócitos T auxiliares','plaquetas','neurônios','hepatócitos'],answer:1,explanation:'A perda desses linfócitos desorganiza a resposta imune.'},
      {question:'O HPV está relacionado a:',options:['hepatite','câncer de colo do útero','dengue','tuberculose','malária'],answer:1,explanation:'A infecção persistente por tipos oncogênicos eleva o risco.'},
      {question:'Antivirais precisam ser específicos porque:',options:['vírus têm metabolismo próprio','cada vírus usa etapas e enzimas diferentes da célula','atacam bactérias','são vacinas','não existem'],answer:1,explanation:'O alvo é uma etapa particular do ciclo viral.'}
    ]
  },
  'biologia::Saúde e Patologias::Bacterioses': {
    intro: 'Bactérias causam doenças graves, mas também produzem alimentos e medicamentos. O problema é a espécie e o contexto.',
    article: `
      <section id="mecanismos"><h2>Como causam dano</h2>
      <p>Algumas bactérias invadem tecidos; outras produzem toxinas que atuam à distância, como no tétano e na cólera.</p>
      <p>A cápsula bacteriana dificulta a fagocitose, e adesinas ajudam a fixar a bactéria na mucosa.</p>
      <p>Os sintomas vêm tanto do dano direto quanto da resposta imune do hospedeiro.</p>
      <figure class="visual-block"><figcaption>Principais bacterioses</figcaption><p>Tuberculose: pulmões</p><p>Cólera: intestino, água</p><p>Tétano: toxina neurológica</p><p>Sífilis: bactéria espiralada</p></figure></section>
      <section id="exemplos"><h2>Exemplos</h2>
      <p>Tuberculose é causada por Mycobacterium tuberculosis, transmitida por via aérea, com tratamento longo e combinado.</p>
      <p>Cólera é transmitida por água e alimento contaminados e causa diarreia intensa, com risco de desidratação.</p>
      <p>Leptospirose vem do contato com urina de roedores, comum em enchentes; a sífilis é sexualmente transmissível.</p>
      <div class="lesson-note"><strong>Resistência</strong><p>Quando o tratamento é interrompido ou feito de forma inadequada, bactérias resistentes sobrevivem. Por isso o esquema completo e a prescrição médica são essenciais.</p></div></section>
      <section id="prevencao"><h2>Prevenção e tratamento</h2>
      <p>Vacinas existem para várias bacterioses, como tuberculose, tétano e difteria.</p>
      <p>Saneamento, higiene das mãos e controle de roedores cortam a transmissão de várias doenças.</p>
      <p>O tratamento usa antibióticos específicos, escolhidos conforme a bactéria e o perfil de resistência.</p></section>
      <section id="resolucao"><h2>Ligando doença e via</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Após enchente, crescem casos de leptospirose. Qual a explicação?</h3><ol><li>A urina de ratos contaminados carrega a bactéria.</li><li>A água da enchente espalha o microrganismo.</li><li>O contato com pele lesionada ou mucosas permite a entrada.</li><li>A prevenção é evitar contato e usar proteção.</li></ol><p>O mesmo evento pode aumentar outras doenças, como hepatite A e diarreias, pela contaminação da água.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Bacterioses por invasão ou toxina. Tuberculose é aérea; cólera é fecal-oral; leptospirose vem de urina de roedor. Tratamento completo evita resistência.</p></section>`,
    review: `<h2>Revisão · bacterioses</h2><ul><li>Toxinas podem causar dano à distância.</li><li>Tuberculose é transmitida por via aérea.</li><li>Cólera é fecal-oral.</li><li>Leptospirose vem da urina de roedores.</li><li>Tratamento incompleto seleciona resistência.</li></ul><p><strong>Teste rápido:</strong> enchentes aumentam leptospirose por contato com água contaminada.</p>`,
    questions: [
      {question:'A transmissão da tuberculose ocorre por:',options:['água','via aérea','contato sexual','picada de mosquito','alimento'],answer:1,explanation:'Gotículas respiratórias levam a bactéria.'},
      {question:'A cólera é transmitida principalmente por:',options:['ar','água e alimento contaminados','sangue','picada de carrapato','contato com animais'],answer:1,explanation:'É uma doença fecal-oral clássica.'},
      {question:'A leptospirose está associada a:',options:['urina de roedores e enchentes','picada de mosquito','leite','poeira','relação sexual'],answer:0,explanation:'A bactéria penetra por pele lesionada ou mucosas.'},
      {question:'A cápsula bacteriana ajuda a bactéria a:',options:['dificultar a fagocitose','produzir ATP','reproduzir mais rápido','resistir ao calor apenas','formar esporos'],answer:0,explanation:'Ela dificulta o reconhecimento pelas células de defesa.'},
      {question:'Interromper o antibiótico antes do fim favorece:',options:['cura mais rápida','seleção de bactérias resistentes','eliminação da microbiota apenas','aumento da imunidade','formação de vacinas'],answer:1,explanation:'As mais resistentes sobrevivem e se multiplicam.'}
    ]
  },
  'biologia::Saúde e Patologias::Protozooses': {
    intro: 'Protozoários são eucariontes unicelulares. Alguns causam doenças graves, muitas ligadas a água, vetores e saneamento.',
    article: `
      <section id="malaria"><h2>Malária</h2>
      <p>É causada por Plasmodium e transmitida pela picada do mosquito Anopheles, o mosquito-prego.</p>
      <p>O parasita infecta hemácias, causando febre cíclica, anemia e, em casos graves, complicações cerebrais.</p>
      <p>O controle depende de mosquiteiros tratados, inseticidas e diagnóstico precoce com tratamento adequado.</p>
      <figure class="visual-block"><figcaption>Protozooses frequentes</figcaption><p>Malária: Plasmodium, Anopheles</p><p>Doença de Chagas: Trypanosoma, barbeiro</p><p>Leishmaniose: flebotomíneo</p><p>Giardíase e amebíase: água contaminada</p></figure></section>
      <section id="chagas"><h2>Chagas e leishmaniose</h2>
      <p>A doença de Chagas é causada por Trypanosoma cruzi e transmitida pelas fezes do barbeiro, que penetram pelo ferimento da picada.</p>
      <p>A fase crônica pode afetar coração e sistema digestório, com arritmias e dilatação de órgãos.</p>
      <p>A leishmaniose é transmitida por flebotomíneos e pode se manifestar na pele ou nas vísceras.</p>
      <div class="lesson-note"><strong>Vetor e reservatório</strong><p>O vetor é o organismo que transmite o parasita; o reservatório é onde ele se mantém na natureza. No Chagas, animais silvestres e domésticos atuam como reservatórios.</p></div></section>
      <section id="intestinais"><h2>Protozooses intestinais</h2>
      <p>Giardíase e amebíase são transmitidas por água e alimentos contaminados, com diarreia e cólicas.</p>
      <p>A amebíase pode invadir a parede intestinal e, em casos graves, atingir o fígado.</p>
      <p>Saneamento e higiene são as medidas mais eficazes de prevenção.</p></section>
      <section id="resolucao"><h2>Identificando o vetor</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma casa de taipa com frestas aparecem insetos que picam à noite. Que risco investigar?</h3><ol><li>Frestas são abrigo típico do barbeiro.</li><li>O barbeiro transmite Trypanosoma cruzi.</li><li>O risco é doença de Chagas.</li><li>A medida é melhorar a moradia e orientar a população.</li></ol><p>A transmissão não é pela picada em si, mas pelas fezes do inseto depositadas na pele.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Malária: Plasmodium e Anopheles. Chagas: barbeiro, fezes. Leishmaniose: flebotomíneo. Giardíase e amebíase: água contaminada.</p></section>`,
    review: `<h2>Revisão · protozooses</h2><ul><li>Malária: Plasmodium, vetor Anopheles.</li><li>Chagas: Trypanosoma cruzi, barbeiro.</li><li>Amebíase e giardíase são fecais-orais.</li><li>Leishmaniose: flebotomíneo.</li><li>Saneamento previne as intestinais.</li></ul><p><strong>Teste rápido:</strong> no Chagas, a transmissão ocorre pelas fezes do barbeiro.</p>`,
    questions: [
      {question:'A malária é transmitida por:',options:['Aedes aegypti','Anopheles','barbeiro','flebotomíneo','carrapato'],answer:1,explanation:'O mosquito-prego transmite o Plasmodium.'},
      {question:'Na doença de Chagas, a entrada do parasita ocorre:',options:['pela picada direta','pelas fezes do barbeiro no ferimento','por água','por alimento','por via aérea'],answer:1,explanation:'O Trypanosoma está nas fezes e penetra pela lesão.'},
      {question:'A malária causa anemia porque:',options:['destrói hemácias','reduz o ferro da dieta','afeta a medula','impede a respiração','destrói plaquetas'],answer:0,explanation:'O parasita se reproduz dentro das hemácias e as rompe.'},
      {question:'Giardíase e amebíase são prevenidas principalmente por:',options:['vacina','saneamento e higiene','inseticida','mosquiteiro','repelente'],answer:1,explanation:'A transmissão é fecal-oral, por água e alimento.'},
      {question:'O vetor da leishmaniose é o:',options:['mosquito-prego','flebotomíneo','barbeiro','caramujo','carrapato'],answer:1,explanation:'Conhecido como mosquito-palha, transmite o protozoário.'}
    ]
  },
  'biologia::Saúde e Patologias::Verminoses': {
    intro: 'Vermes parasitas são comuns onde falta saneamento. Conhecer o ciclo de vida é o que permite interromper a transmissão.',
    article: `
      <section id="esquistossomose"><h2>Esquistossomose</h2>
      <p>O Schistosoma mansoni tem hospedeiro intermediário, o caramujo, e definitivo, o ser humano.</p>
      <p>Os ovos eliminados nas fezes chegam à água, infectam o caramujo e liberam larvas que penetram na pele humana.</p>
      <p>A doença causa diarreia, dor abdominal e, em casos crônicos, aumento de fígado e baço.</p>
      <figure class="visual-block"><figcaption>Ciclos com água</figcaption><p>Esquistossomose: caramujo</p><p>Ascaridíase: ovos no solo</p><p>Ancilostomíase: larvas na pele</p><p>Teniase: carne contaminada</p></figure></section>
      <section id="helmintos"><h2>Vermes intestinais</h2>
      <p>Ascaridíase é causada por Ascaris lumbricoides, com ovos ingeridos em água ou alimento contaminados.</p>
      <p>Ancilostomíase tem larvas que penetram pela pele, geralmente nos pés, e causam anemia por perda de sangue.</p>
      <p>Teniase vem da ingestão de carne bovina ou suína mal cozida com cisticercos.</p>
      <div class="lesson-note"><strong>Profilaxia combinada</strong><p>Saneamento, lavagem de alimentos, calçado, cozimento adequado da carne e tratamento dos doentes atuam em pontos diferentes do ciclo. Nenhuma medida isolada resolve.</p></div></section>
      <section id="filariose"><h2>Filariose e outras</h2>
      <p>A filariose linfática é transmitida por mosquitos e pode levar ao inchaço crônico dos membros, a elefantíase.</p>
      <p>A higiene e o controle do vetor reduzem a transmissão em áreas endêmicas.</p>
      <p>Algumas verminoses têm ciclos que envolvem animais domésticos, o que exige controle sanitário integrado.</p></section>
      <section id="resolucao"><h2>Interrompendo um ciclo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma área com esquistossomose, qual medida reduz a transmissão na fonte?</h3><ol><li>O caramujo é hospedeiro intermediário obrigatório.</li><li>Sem caramujo, as larvas não completam o ciclo.</li><li>Controlar a população de caramujos e evitar água contaminada reduz casos.</li><li>Saneamento evita que ovos cheguem à água.</li></ol><p>Tratar doentes também é essencial: reduz a liberação de ovos no ambiente.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Esquistossomose: caramujo e pele. Ascaridíase: ovos ingeridos. Ancilostomíase: larvas na pele. Teniase: carne crua.</p></section>`,
    review: `<h2>Revisão · verminoses</h2><ul><li>Esquistossomose tem caramujo como hospedeiro intermediário.</li><li>Ascaridíase é fecal-oral.</li><li>Ancilostomíase penetra pela pele e causa anemia.</li><li>Teniase vem de carne mal cozida.</li><li>Profilaxia combina saneamento, higiene e tratamento.</li></ul><p><strong>Teste rápido:</strong> larvas de ancilostoma entram pelos pés descalços.</p>`,
    questions: [
      {question:'O hospedeiro intermediário do Schistosoma mansoni é:',options:['o mosquito','o caramujo','o boi','o porco','o rato'],answer:1,explanation:'As larvas se desenvolvem no caramujo antes de infectar o humano.'},
      {question:'A ancilostomíase é adquirida por:',options:['ingestão de ovos','penetração de larvas pela pele','picada de mosquito','carne crua','ar'],answer:1,explanation:'Andar descalço em solo contaminado é o fator de risco.'},
      {question:'A teniase está ligada à ingestão de:',options:['água','carne mal cozida com cisticercos','vegetais lavados','leite','ovos no ar'],answer:1,explanation:'O cisticerco é a forma infectante na carne.'},
      {question:'A esquistossomose pode causar aumento de fígado e baço porque:',options:['os vermes se alojam no fígado','os ovos causam reação inflamatória nos vasos','há anemia apenas','o caramujo migra','o pH sobe'],answer:1,explanation:'A reação aos ovos leva à fibrose periportal.'},
      {question:'A filariose linfática é transmitida por:',options:['mosquitos','caramujos','carne','água','solo'],answer:0,explanation:'O vetor é um mosquito, em áreas endêmicas.'}
    ]
  },
  'biologia::Saúde e Patologias::Micoses e Ectoparasitoses': {
    intro: 'Fungos e parasitas externos aproveitam calor, umidade e aglomeração. Prevenção é, quase sempre, higiene e ambiente seco.',
    article: `
      <section id="micoses"><h2>Micoses</h2>
      <p>Fungos causam infecções superficiais, como micose de unha e pé de atleta, e profundas em pacientes imunossuprimidos.</p>
      <p>Calor, umidade e oclusão favorecem o crescimento. Compartilhar toalhas e calçados facilita a transmissão.</p>
      <p>O tratamento usa antifúngicos, e a prevenção inclui secar bem a pele e usar calçado adequado em áreas úmidas.</p>
      <figure class="visual-block"><figcaption>Grupos frequentes</figcaption><p>Dermatofitoses: pele e unhas</p><p>Candidíase: mucosas</p><p>Escabiose: ácaro</p><p>Pediculose: piolho</p></figure></section>
      <section id="ectoparasitas"><h2>Ectoparasitoses</h2>
      <p>Escabiose é causada por um ácaro que cava túneis na pele e provoca coceira intensa, pior à noite.</p>
      <p>Pediculose é a infestação por piolho, comum em crianças e transmitida por contato direto e objetos compartilhados.</p>
      <p>Ambas exigem tratamento do paciente e de contatos, com lavagem de roupas e cama em temperatura adequada.</p>
      <div class="lesson-note"><strong>Não é falta de higiene</strong><p>Piolho e escabiose acometem qualquer pessoa. Tratar a infestação como sinal de descuido atrasa o diagnóstico e alimenta estigma, que atrapalha o controle.</p></div></section>
      <section id="prevencao"><h2>Prevenção</h2>
      <p>Manter a pele seca, não compartilhar objetos pessoais e lavar roupas de cama com frequência reduzem o risco.</p>
      <p>Em escolas, identificar casos cedo evita surtos de pediculose.</p>
      <p>Pacientes imunossuprimidos precisam de atenção especial, porque micoses oportunistas podem ser graves.</p></section>
      <section id="resolucao"><h2>Identificando o agente</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma criança tem coceira intensa entre os dedos e à noite, com lesões lineares. O que é?</h3><ol><li>O padrão e o horário sugerem escabiose.</li><li>O agente é um ácaro que cava túneis.</li><li>O tratamento inclui o paciente e os contatos.</li><li>Roupas e roupas de cama devem ser lavadas e secas em calor.</li></ol><p>Coceira noturna com lesões entre os dedos é uma apresentação típica, não um sinal de falta de limpeza.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Micoses crescem com umidade. Escabiose é ácaro; pediculose é piolho. Tratar contatos e lavar roupas é parte do tratamento.</p></section>`,
    review: `<h2>Revisão · micoses e ectoparasitoses</h2><ul><li>Fungos preferem calor e umidade.</li><li>Dermatofitoses atingem pele e unhas.</li><li>Escabiose é causada por ácaro.</li><li>Pediculose se transmite por contato e objetos.</li><li>Higiene e ambiente seco previnem.</li></ul><p><strong>Teste rápido:</strong> coceira noturna entre os dedos sugere escabiose.</p>`,
    questions: [
      {question:'As micoses superficiais são favorecidas por:',options:['pele seca','calor e umidade','frio intenso','exposição ao sol','dieta rica em proteína'],answer:1,explanation:'Fungos crescem bem em ambientes úmidos e ocluídos.'},
      {question:'A escabiose é causada por:',options:['fungo','ácaro','vírus','bactéria','protozoário'],answer:1,explanation:'O ácaro cava túneis na camada superficial da pele.'},
      {question:'A pediculose é transmitida principalmente por:',options:['água','contato direto e objetos compartilhados','ar','alimento','picada de mosquito'],answer:1,explanation:'Piolhos passam de uma cabeça a outra por contato.'},
      {question:'Um cuidado essencial no tratamento da escabiose é:',options:['tratar apenas o paciente','tratar contatos e lavar roupas','usar antibiótico','evitar água','expor ao sol por minutos'],answer:1,explanation:'Contatos infestados reinfectam o paciente.'},
      {question:'Pacientes imunossuprimidos preocupam porque:',options:['não têm pele','micoses oportunistas podem ser graves','não transpiram','não sentem dor','têm mais fungos na pele sempre'],answer:1,explanation:'A defesa reduzida permite infecções profundas.'}
    ]
  },
  'biologia::Saúde e Patologias::Saúde Pública': {
    intro: 'Saúde pública trata a doença na população, não só no indivíduo. Indicadores e políticas definem onde agir primeiro.',
    article: `
      <section id="indicadores"><h2>Indicadores</h2>
      <p>Incidência mede casos novos em um período; prevalência mede todos os casos existentes.</p>
      <p>Mortalidade infantil e esperança de vida resumem condições de saúde e saneamento de uma população.</p>
      <p>Comparar indicadores entre regiões revela desigualdades que orientam a alocação de recursos.</p>
      <figure class="visual-block"><figcaption>Níveis de prevenção</figcaption><p>Primária: evitar a doença</p><p>Secundária: diagnóstico precoce</p><p>Terciária: reabilitação</p><p>Quaternária: evitar intervenção desnecessária</p></figure></section>
      <section id="vigilancia"><h2>Vigilância e resposta</h2>
      <p>A vigilância epidemiológica detecta surtos e orienta medidas de contenção, como isolamento e vacinação.</p>
      <p>Notificação compulsória de certas doenças alimenta o sistema de alerta e permite resposta rápida.</p>
      <p>A cobertura vacinal alta protege também quem não pode se vacinar, por imunidade coletiva.</p>
      <div class="lesson-note"><strong>SUS</strong><p>O Sistema Único de Saúde organiza ações de promoção, prevenção e assistência, com participação dos três níveis de governo. A atenção básica é a porta de entrada e coordena o cuidado.</p></div></section>
      <section id="determinantes"><h2>Determinantes sociais</h2>
      <p>Renda, escolaridade, moradia, saneamento e alimentação influenciam diretamente o perfil de adoecimento.</p>
      <p>Doenças infecciosas persistem onde falta saneamento; crônicas crescem com envelhecimento e hábitos.</p>
      <p>Por isso, políticas de saneamento e educação têm efeito sanitário comparável ao de medicamentos.</p></section>
      <section id="resolucao"><h2>Interpretando números</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma cidade teve 300 casos novos de dengue em um mês, com 100 mil habitantes. Qual a incidência?</h3><ol><li>Incidência é casos novos divididos pela população.</li><li>300 ÷ 100.000 = 0,003.</li><li>Multiplicando por 100 mil, obtém-se 300 por 100 mil habitantes.</li><li>O valor é alto e indica surto.</li></ol><p>Prevalência incluiria também casos antigos ainda ativos, o que daria número maior.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Incidência é caso novo; prevalência é total. Prevenção primária evita a doença. Cobertura vacinal protege coletivamente.</p></section>`,
    review: `<h2>Revisão · saúde pública</h2><ul><li>Incidência: casos novos.</li><li>Prevalência: casos existentes.</li><li>Vigilância detecta surtos.</li><li>Imunidade coletiva depende de cobertura alta.</li><li>Saneamento é determinante de saúde.</li></ul><p><strong>Teste rápido:</strong> 300 casos novos em 100 mil habitantes indicam incidência de 300 por 100 mil.</p>`,
    questions: [
      {question:'A incidência de uma doença mede:',options:['todos os casos existentes','casos novos em um período','óbitos apenas','internações','a gravidade'],answer:1,explanation:'É a frequência de novos casos na população em risco.'},
      {question:'A prevenção primária busca:',options:['reabilitar','evitar que a doença ocorra','diagnosticar cedo','tratar complicações','reduzir custos'],answer:1,explanation:'Atua antes do aparecimento da doença.'},
      {question:'A imunidade coletiva depende de:',options:['muitos doentes','alta cobertura vacinal','baixa circulação','ausência de vetores','isolamento total'],answer:1,explanation:'Com muitos vacinados, a transmissão cai e protege os suscetíveis.'},
      {question:'A notificação compulsória serve para:',options:['punir pacientes','acionar vigilância e resposta rápida','cobrar impostos','contar leitos','vacinar em massa sem critério'],answer:1,explanation:'Ela alimenta o sistema de alerta epidemiológico.'},
      {question:'Saneamento é considerado determinante de saúde porque:',options:['reduz doenças infecciosas','aumenta a renda','substitui vacinas','elimina crônicas','melhora o trânsito'],answer:0,explanation:'Água tratada e esgoto reduzem a transmissão de patógenos.'}
    ]
  }
};
