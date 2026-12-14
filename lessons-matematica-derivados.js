// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaDerivados = {
  'matematica::Números e Operações::Números Irracionais e Aproximações': {
    intro: 'Nem todo número pode ser escrito como fração. Reconhecer irracionais, compará-los e aproximá-los é o que a matriz chama de construir significados para os números reais.',
    article: `
      <section id="irracionais"><h2>O que torna um número irracional</h2>
      <p>Número racional é todo aquele que pode ser escrito como fração de inteiros, incluindo decimais exatos (0,25 = 1/4) e dízimas periódicas (0,333… = 1/3). Irracional é o que não admite essa escrita: sua expansão decimal é infinita e não periódica.</p>
      <p>Exemplos: √2 ≈ 1,41421356…, √3 ≈ 1,7320508…, π ≈ 3,14159265… e o número de Euler e ≈ 2,718281828…. Nenhum deles pode ser escrito como fração exata.</p>
      <p><strong>Por que √2 é irracional:</strong> suponha √2 = p/q com p e q inteiros sem divisor comum. Elevando ao quadrado, 2q² = p², então p² é par e p é par (p = 2k). Substituindo, 2q² = 4k², logo q² = 2k², e q também é par. Contradição: p e q teriam o divisor 2, contra a hipótese. Logo, √2 não é fração.</p></section>
      <section id="reta"><h2>Na reta real e nas comparações</h2>
      <p>Racionais e irracionais juntos formam os reais (ℝ). Entre dois números reais quaisquer sempre existe outro — por isso dizemos que a reta é densa e completa.</p>
      <p>Para comparar, aproxime: √2 ≈ 1,41 e √3 ≈ 1,73, então 1,4 &lt; √2 &lt; √3 &lt; 1,8. Já π ≈ 3,14 fica entre 3 e 4, e 22/7 ≈ 3,1428 é uma aproximação racional de π, não π.</p></section>
      <section id="aproximar"><h2>Aproximar com critério</h2>
      <p>Aproximar é escolher um valor próximo com erro controlado. Ao calcular o lado de um quadrado de área 2 m², o lado mede √2 m ≈ 1,41 m; o erro de 0,0042 m (4,2 mm) é aceitável em uma planta, mas não em metrologia de precisão.</p>
      <p>Em provas, quando o enunciado pede “valor aproximado”, compare as alternativas: se estão distantes (1,4 / 1,7 / 2,0), uma casa decimal basta; se estão próximas, use duas ou três.</p>
      <figure class="visual-block"><figcaption>Do racional ao irracional</figcaption><p>1/4 = 0,25 → decimal exato</p><p>1/3 = 0,333… → dízima periódica</p><p>√2 = 1,414… → infinito não periódico</p><p>π = 3,14159… → infinito não periódico</p></figure></section>`,
    review: `<h2>Revisão · irracionais e aproximações</h2><ul><li>Racional: fração de inteiros, decimal exato ou dízima periódica.</li><li>Irracional: decimal infinito e não periódico (√2, π, e).</li><li>A prova de √2 usa redução ao absurdo.</li><li>Aproxime conforme a distância entre as alternativas.</li></ul><p><strong>Teste rápido:</strong> 1,414 é racional; √2 é irracional.</p>`,
    questions: [
      {question:'Qual dos números é irracional?',options:['0,333…','1/7','√2','0,25','−3'],answer:2,explanation:'√2 tem expansão decimal infinita e não periódica, sem escrita fracionária.'},
      {question:'A dízima 0,454545… é:',options:['irracional','racional, igual a 5/11','racional, igual a 45/100','irracional, pois repete','inteira'],answer:1,explanation:'Dízima periódica é racional: 45/99 = 5/11.'},
      {question:'A prova de que √2 é irracional usa:',options:['indução finita','redução ao absurdo','regra de três','semelhança de triângulos','análise combinatória'],answer:1,explanation:'Supõe-se √2 = p/q e chega-se a uma contradição.'},
      {question:'Sabendo √2 ≈ 1,41 e √3 ≈ 1,73, o maior desses valores é:',options:['√2','√3','iguais','π','1,7'],answer:1,explanation:'1,73 > 1,41, logo √3 é maior.'},
      {question:'Um quadrado tem área 2 m². O lado mede, aproximadamente:',options:['1,00 m','1,41 m','2,00 m','0,71 m','1,73 m'],answer:1,explanation:'Lado = √2 ≈ 1,41 m.'}
    ]
  },
  'matematica::Proporcionalidade e Porcentagem::Algarismos Significativos e Arredondamento': {
    intro: 'Medida sem critério vira número inventado. Algarismos significativos dizem quanto a medição realmente informa — e como arredondar sem mentir.',
    article: `
      <section id="significativos"><h2>Quais algarismos contam</h2>
      <p>Algarismos significativos (AS) são os dígitos que expressam a precisão de uma medida. Contam-se da esquerda para a direita, a partir do primeiro dígito diferente de zero.</p>
      <p>Em 0,00456 há três AS: 4, 5 e 6. Os zeros à esquerda apenas posicionam a vírgula. Em 12,30 há quatro AS: o zero final é significativo porque foi medido. Em 1500, a situação é ambígua: sem indicação, considera-se 2 AS; escrevendo 1,5 × 10³ ficam claros 2 AS, e 1,500 × 10³ indica 4.</p></section>
      <section id="arredondar"><h2>Regras de arredondamento</h2>
      <p>Olhe o primeiro dígito descartado: se for 5 ou mais, aumente o último dígito mantido; se for menor que 5, mantenha. 3,146 arredondado a duas casas dá 3,15; a uma casa, 3,1.</p>
      <p>Em cadeias de cálculo, arredonde apenas no final. Arredondar em cada passo acumula erro. Exemplo: 2,4 × 3,1 = 7,44; com dois AS no resultado, 7,4.</p></section>
      <section id="operacoes"><h2>Operações e erro</h2>
      <p><strong>Adição e subtração:</strong> o resultado conserva o menor número de casas decimais das parcelas. 12,3 + 1,456 = 13,756 → 13,8.</p>
      <p><strong>Multiplicação e divisão:</strong> o resultado conserva o menor número de AS. 4,52 × 2,1 = 9,492 → 9,5 (dois AS).</p>
      <p>O erro absoluto é |valor medido − valor real|; o relativo é esse erro dividido pelo real, em porcentagem. Uma régua com 1 mm de erro em 200 mm tem erro relativo de 0,5%; a mesma imprecisão em 5 mm é de 20%.</p></section>`,
    review: `<h2>Revisão · algarismos significativos</h2><ul><li>Conte a partir do primeiro dígito não nulo.</li><li>Zeros à esquerda não contam; zero final após vírgula conta.</li><li>Soma/subtração: casas decimais; multiplicação/divisão: AS.</li><li>Arredonde só no final do cálculo.</li></ul><p><strong>Teste rápido:</strong> 0,00456 tem 3 algarismos significativos.</p>`,
    questions: [
      {question:'O número 0,00720 tem quantos algarismos significativos?',options:['2','3','4','5','6'],answer:1,explanation:'Contam 7, 2 e o zero final: três algarismos significativos.'},
      {question:'Ao arredondar 8,376 para duas casas decimais, obtém-se:',options:['8,37','8,38','8,4','8,3','8,376'],answer:1,explanation:'O terceiro decimal é 6 (≥5), então aumenta o segundo: 8,38.'},
      {question:'O resultado de 12,3 + 1,456, com critério de algarismos significativos, é:',options:['13,756','13,76','13,8','14','13,7'],answer:2,explanation:'Menor número de casas decimais é 1, logo 13,8.'},
      {question:'Em 4,52 × 2,1, o resultado com AS corretos é:',options:['9,492','9,49','9,5','10','9,4'],answer:2,explanation:'2,1 tem dois AS; logo 9,492 → 9,5.'},
      {question:'Um erro de 1 mm em uma medida de 5 mm corresponde a:',options:['0,2%','2%','5%','20%','50%'],answer:3,explanation:'1/5 = 0,2 = 20% de erro relativo.'}
    ]
  },
  'matematica::Estatística e Probabilidade::População, Amostra e Viés de Seleção': {
    intro: 'Toda pesquisa escolhe quem ouvir. Se a escolha é torta, o resultado é torto, por mais sofisticado que seja o cálculo.',
    article: `
      <section id="conceitos"><h2>População, amostra e censo</h2>
      <p>População é o conjunto de todos os elementos de interesse; amostra é a parte efetivamente observada. Censo investiga toda a população; amostragem investiga uma parte e generaliza com margem de erro.</p>
      <p>Amostra precisa ser representativa: deve reproduzir, em pequena escala, a composição da população. Uma pesquisa nacional feita só em capitais não representa o país.</p></section>
      <section id="tipos"><h2>Tipos de amostragem</h2>
      <p><strong>Aleatória simples:</strong> sorteio de indivíduos, todos com a mesma chance. <strong>Estratificada:</strong> divide a população em grupos (sexo, região, faixa etária) e sorteia dentro de cada um, proporcionalmente. <strong>Sistemática:</strong> sorteia o primeiro e depois toma cada k-ésimo elemento de uma lista.</p>
      <p><strong>Por conveniência:</strong> usa quem está disponível. É rápida e barata, mas não permite generalizar — típica de enquetes em redes sociais.</p></section>
      <section id="vies"><h2>Viés de seleção</h2>
      <p>Viés de seleção ocorre quando o método favorece sistematicamente um grupo. Uma enquete sobre transporte público feita apenas com motoristas de carro produz resultado previsível.</p>
      <p>Outro caso: pesquisa por telefone fixo sub-representa jovens. Não é erro aleatório, que diminui com amostras maiores; é distorção que cresce com o tamanho da amostra, porque o defeito está no método. Corrigir exige mudar o desenho, não aumentar o número de entrevistados.</p></section>`,
    review: `<h2>Revisão · população e amostra</h2><ul><li>População: todos; amostra: parte observada; censo: todos investigados.</li><li>Amostra representativa reproduz a composição da população.</li><li>Estratificada: sorteio dentro de grupos proporcionais.</li><li>Viés de seleção não se corrige aumentando a amostra.</li></ul><p><strong>Teste rápido:</strong> enquete em rede social é amostra por conveniência.</p>`,
    questions: [
      {question:'Uma pesquisa quer conhecer a renda média dos 2.000 funcionários de uma empresa e entrevista 200 sorteados. Os 200 formam:',options:['a população','a amostra','o censo','a variável','a mediana'],answer:1,explanation:'A amostra é o subconjunto efetivamente observado.'},
      {question:'A amostragem estratificada consiste em:',options:['sortear livremente todos os indivíduos','dividir a população em grupos e sortear proporcionalmente em cada um','entrevistar quem passa na rua','entrevistar todos','escolher os mais acessíveis'],answer:1,explanation:'Estratificar garante presença proporcional dos grupos.'},
      {question:'Uma enquete sobre transporte feita só com motoristas apresenta:',options:['erro amostral pequeno','viés de seleção','censo','amostra estratificada','ausência de erro'],answer:1,explanation:'O grupo excluído sistematicamente distorce o resultado: viés de seleção.'},
      {question:'Aumentar o tamanho de uma amostra com viés de seleção:',options:['elimina o viés','reduz o erro aleatório, mas mantém o viés','corrige o método','torna a amostra um censo','aumenta o viés'],answer:1,explanation:'O viés está no desenho; mais entrevistados apenas repetem a distorção.'},
      {question:'A amostragem sistemática seleciona elementos:',options:['por conveniência','a cada k-ésimo elemento de uma lista, após sortear o início','apenas os voluntários','por faixa de renda','por sorteio sem lista'],answer:1,explanation:'Sorteia-se o início e toma-se cada k-ésimo item da listagem.'}
    ]
  },
  'matematica::Estatística e Probabilidade::Gráficos Enganosos e Leitura Crítica': {
    intro: 'Um gráfico pode ser tecnicamente correto e ainda assim enganar. Eixo truncado, escala trocada e efeito 3D são as armadilhas mais comuns.',
    article: `
      <section id="eixo"><h2>Eixo truncado</h2>
      <p>Começar o eixo vertical em valor diferente de zero amplia visualmente diferenças pequenas. Se as barras vão de 98 a 102, mas o eixo começa em 97, uma variação de 4% parece enorme.</p>
      <p>Não é proibido: às vezes o recorte é necessário para mostrar variação. O problema é não sinalizar. A leitura crítica pergunta sempre: onde começa o eixo e qual a unidade?</p></section>
      <section id="escala"><h2>Escala, área e volume</h2>
      <p>Em pictogramas, dobrar a altura e a largura de um ícone multiplica a área por quatro; triplicar, por nove. Se o dado dobrou, o desenho não pode quadruplicar.</p>
      <p>Gráficos 3D distorcem proporções: fatias “na frente” parecem maiores. Prefira barras e setores planos quando o objetivo é comparar.</p></section>
      <section id="taxa"><h2>Absoluto, taxa e recorte temporal</h2>
      <p>“Casos dobraram” pode significar 2 para 4, ou 2.000 para 4.000. Sem o valor absoluto, a taxa não informa magnitude. Sem a população, não informa risco.</p>
      <p>Recortes de período também enganam: começar a série em um ano de crise faz qualquer recuperação parecer dramática. Comparar anos consecutivos, ou usar médias móveis, reduz o efeito.</p>
      <figure class="visual-block"><figcaption>Perguntas de controle</figcaption><p>O eixo começa em zero?</p><p>A unidade está indicada?</p><p>Área e volume são proporcionais ao dado?</p><p>Há valor absoluto e população de referência?</p></figure></section>`,
    review: `<h2>Revisão · gráficos enganosos</h2><ul><li>Eixo truncado amplia diferenças pequenas.</li><li>Pictograma com altura e largura multiplicadas distorce área.</li><li>3D distorce comparação de fatias.</li><li>Taxa sem absoluto e sem população esconde magnitude e risco.</li></ul><p><strong>Teste rápido:</strong> dobre altura e largura do ícone e a área quadruplica.</p>`,
    questions: [
      {question:'Um gráfico de barras com eixo vertical iniciando em 95 e valores entre 96 e 100 tende a:',options:['subestimar diferenças','exagerar visualmente diferenças pequenas','ser inválido em qualquer caso','eliminar a necessidade de unidade','indicar erro de cálculo'],answer:1,explanation:'O truncamento amplia a percepção das diferenças.'},
      {question:'Em um pictograma, se a altura e a largura do ícone dobram, a área fica:',options:['o dobro','o triplo','o quádruplo','igual','a metade'],answer:2,explanation:'A área cresce com o quadrado do fator linear: 2² = 4.'},
      {question:'A afirmação “os casos dobraram” fica mais informativa quando acompanhada de:',options:['cores diferentes','valores absolutos e população de referência','efeito 3D','título maior','legenda sem números'],answer:1,explanation:'Absoluto e população permitem avaliar magnitude e risco.'},
      {question:'Gráficos de setores em 3D são problemáticos porque:',options:['não têm legenda','distorcem a percepção do tamanho das fatias','usam muitas cores','exigem cálculo de mediana','não podem ser impressos'],answer:1,explanation:'A perspectiva faz fatias frontais parecerem maiores.'},
      {question:'Começar uma série temporal em um ano de crise e terminá-la em ano de recuperação tende a:',options:['neutralizar a leitura','exagerar a melhora','reduzir o crescimento','eliminar o viés','tornar o gráfico um censo'],answer:1,explanation:'O recorte conveniente acentua a impressão de recuperação.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Setor Circular, Coroa e Segmento Circular': {
    intro: 'Pizza, roda, anel e arco: regiões circulares aparecem em problemas de área e comprimento. As fórmulas vêm da proporção com o ângulo central.',
    article: `
      <section id="setor"><h2>Setor circular</h2>
      <p>O setor é a “fatia” do círculo. Como a área total corresponde a 360°, a área do setor de ângulo α é A = (α/360°) · πr². O comprimento do arco é L = (α/360°) · 2πr.</p>
      <p>Exemplo: r = 6 cm e α = 60°. A área é (60/360) · π · 36 = 6π ≈ 18,85 cm². O arco mede (1/6) · 2π · 6 = 2π ≈ 6,28 cm.</p></section>
      <section id="coroa"><h2>Coroa circular</h2>
      <p>A coroa é a região entre dois círculos concêntricos: A = π(R² − r²). Um anel de R = 5 cm e r = 3 cm tem área π(25 − 9) = 16π ≈ 50,27 cm².</p>
      <p>Se a coroa tem ângulo α, multiplica-se por α/360°. Uma pista de atletismo, um cano e uma moldura circular são coroas.</p></section>
      <section id="segmento"><h2>Segmento circular</h2>
      <p>O segmento é a parte do setor que fica entre a corda e o arco: A = A_setor − A_triângulo. Com r = 6 cm, α = 60°, o triângulo é equilátero de lado 6 (área 9√3 ≈ 15,59 cm²), logo A ≈ 18,85 − 15,59 = 3,26 cm².</p>
      <p>Para ângulos maiores que 180°, o segmento é a região “grande”; a fórmula continua válida, com o triângulo considerado em módulo.</p>
      <figure class="visual-block"><figcaption>Fórmulas do círculo</figcaption><p>Área do círculo: πr²</p><p>Setor: (α/360)·πr²</p><p>Arco: (α/360)·2πr</p><p>Coroa: π(R² − r²)</p><p>Segmento: setor − triângulo</p></figure></section>`,
    review: `<h2>Revisão · regiões circulares</h2><ul><li>Setor: fração do círculo proporcional ao ângulo.</li><li>Arco: mesma fração aplicada a 2πr.</li><li>Coroa: π(R² − r²).</li><li>Segmento: setor menos triângulo.</li></ul><p><strong>Teste rápido:</strong> 60° é 1/6 de 360°, então a área é 1/6 da área do círculo.</p>`,
    questions: [
      {question:'A área de um setor de 90° em um círculo de raio 4 cm é:',options:['2π cm²','4π cm²','8π cm²','16π cm²','π cm²'],answer:1,explanation:'(90/360)·π·16 = 1/4 · 16π = 4π cm².'},
      {question:'O comprimento do arco de 60° em um círculo de raio 6 cm é:',options:['π cm','2π cm','3π cm','6π cm','12π cm'],answer:1,explanation:'(1/6)·2π·6 = 2π cm.'},
      {question:'Uma coroa circular tem R = 5 cm e r = 3 cm. Sua área é:',options:['4π cm²','8π cm²','16π cm²','25π cm²','34π cm²'],answer:2,explanation:'π(25 − 9) = 16π cm².'},
      {question:'O segmento circular é obtido por:',options:['soma do setor e do triângulo','diferença entre setor e triângulo','produto do raio pelo arco','razão entre áreas','dobro da coroa'],answer:1,explanation:'O segmento é a região do setor fora do triângulo formado pelos raios e a corda.'},
      {question:'Um setor de 120° em um círculo de raio 3 cm tem área:',options:['π cm²','2π cm²','3π cm²','6π cm²','9π cm²'],answer:2,explanation:'(120/360)·π·9 = (1/3)·9π = 3π cm².'}
    ]
  }
};
