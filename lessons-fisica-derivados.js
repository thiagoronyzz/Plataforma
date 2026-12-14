// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaDerivados = {
  'fisica::Cinemática e Dinâmica::Método Científico, Hipóteses e Variáveis': {
    intro: 'Antes da fórmula vem o método: observar, formular hipótese, controlar variáveis e testar. Sem isso, um experimento bonito não prova nada.',
    article: `
      <section id="passos"><h2>O caminho da investigação</h2>
      <p>Uma investigação científica parte de uma pergunta bem definida: “o tempo de queda depende da massa?”. Dessa pergunta deriva-se uma hipótese testável, que prevê um resultado observável.</p>
      <p>Hipótese não é opinião: precisa poder ser refutada. “Corpos caem porque é natural” não é testável; “sem resistência do ar, corpos de massas diferentes caem com a mesma aceleração” é.</p></section>
      <section id="variaveis"><h2>Variáveis e controle</h2>
      <p><strong>Independente:</strong> o que o experimentador manipula (massa). <strong>Dependente:</strong> o que se mede (tempo de queda). <strong>Controladas:</strong> o que se mantém constante (altura, formato, ausência de vento).</p>
      <p>Sem grupo de controle, não se sabe se o efeito veio do tratamento. Em um teste de protetor solar, metade da amostra recebe produto e metade recebe creme neutro; a diferença observada é atribuída ao produto.</p></section>
      <section id="conclusao"><h2>Dados, gráficos e conclusão</h2>
      <p>Medidas repetidas e média reduzem o efeito de erros aleatórios. Gráficos ajudam a ver tendência: tempo de queda constante ao variar a massa indica independência entre as grandezas.</p>
      <p>Conclusão deve respeitar o alcance dos dados. Um experimento com esferas de aço em tubo evacuado não autoriza afirmar o mesmo para uma pena ao ar livre — a resistência do ar, controlada no experimento, muda o resultado no mundo real.</p></section>`,
    review: `<h2>Revisão · método científico</h2><ul><li>Hipótese precisa ser testável e refutável.</li><li>Independente: manipulada; dependente: medida; controladas: constantes.</li><li>Grupo de controle isola o efeito do tratamento.</li><li>Conclusão vale para as condições testadas.</li></ul><p><strong>Teste rápido:</strong> na queda livre, a massa é variável independente e o tempo, dependente.</p>`,
    questions: [
      {question:'Em um experimento sobre tempo de queda variando a massa, a massa é a variável:',options:['dependente','independente','controlada','aleatória','constante'],answer:1,explanation:'É a grandeza manipulada pelo experimentador.'},
      {question:'Manter a altura de queda constante em todos os testes significa que a altura é:',options:['variável dependente','variável controlada','hipótese','conclusão','erro'],answer:1,explanation:'Variáveis controladas são mantidas iguais para isolar o efeito estudado.'},
      {question:'Uma afirmação que não pode ser testada nem refutada é:',options:['hipótese científica','enunciado não científico','lei física','modelo matemático','previsão quantitativa'],answer:1,explanation:'Sem consequência observável, não há como testar ou refutar.'},
      {question:'Repetir a medida e usar a média serve para:',options:['aumentar a variável independente','reduzir o efeito de erros aleatórios','criar um grupo de controle','eliminar a hipótese','aumentar a massa'],answer:1,explanation:'A média de repetições reduz a influência de flutuações aleatórias.'},
      {question:'Concluir que “a massa não influencia a queda” a partir de esferas em tubo evacuado é válido apenas:',options:['para qualquer corpo em qualquer meio','nas condições testadas, sem resistência do ar','para corpos muito leves','para líquidos','fora da Terra'],answer:1,explanation:'A conclusão é limitada às condições experimentais; com ar, a resistência altera o resultado.'}
    ]
  },
  'fisica::Cinemática e Dinâmica::Unidades, Ordem de Grandeza e Algarismos Significativos': {
    intro: 'Física sem unidade é número solto. Converter unidades, estimar ordem de grandeza e respeitar algarismos significativos é o que separa cálculo de adivinhação.',
    article: `
      <section id="si"><h2>Sistema Internacional</h2>
      <p>Sete unidades de base: metro (m), quilograma (kg), segundo (s), ampère (A), kelvin (K), mol (mol) e candela (cd). Das bases derivam newton (N = kg·m/s²), joule (J = N·m), watt (W = J/s), pascal (Pa = N/m²) e coulomb (C = A·s).</p>
      <p>Conversões frequentes: 1 km = 10³ m; 1 cm² = 10⁻⁴ m²; 1 km/h = 1/3,6 m/s; 1 L = 10⁻³ m³; 1 kWh = 3,6 × 10⁶ J.</p>
      <p>Erro clássico: converter área ou volume como se fosse comprimento. 1 m² = 10 000 cm², não 100 cm².</p></section>
      <section id="og"><h2>Ordem de grandeza</h2>
      <p>Ordem de grandeza é a potência de 10 mais próxima. Escreve-se o número em notação científica N × 10ⁿ, com 1 ≤ N &lt; 10; se N ≥ 3,16 (≈ √10), arredonda-se para a potência seguinte.</p>
      <p>Exemplos: 4,8 × 10⁵ m → 10⁶ m; 2,3 × 10⁻³ s → 10⁻³ s. Estimativas usam OG: diâmetro da Terra ≈ 10⁷ m; célula ≈ 10⁻⁵ m; ano ≈ 3 × 10⁷ s.</p></section>
      <section id="as"><h2>Algarismos significativos no cálculo</h2>
      <p>Numa multiplicação, o resultado tem o número de AS do fator mais pobre: 3,0 m/s × 4,0 s = 12 m (dois AS). Na soma, vale o menor número de casas decimais.</p>
      <p>Em prova, resposta com cinco casas quando os dados têm duas é sinal de que o cálculo ignorou a precisão da medida. Arredonde só no fim.</p></section>`,
    review: `<h2>Revisão · unidades e grandezas</h2><ul><li>SI: m, kg, s, A, K, mol, cd; derivadas: N, J, W, Pa, C.</li><li>km/h → m/s: divida por 3,6.</li><li>Área e volume: o fator é elevado ao quadrado ou ao cubo.</li><li>OG usa potência de 10; AS limitam o resultado.</li></ul><p><strong>Teste rápido:</strong> 1 m² = 10⁴ cm².</p>`,
    questions: [
      {question:'72 km/h correspondem a:',options:['7,2 m/s','20 m/s','36 m/s','72 m/s','200 m/s'],answer:1,explanation:'Dividindo por 3,6: 72/3,6 = 20 m/s.'},
      {question:'Um terreno de 2,0 m² tem área, em cm², igual a:',options:['200','2 000','20 000','200 000','2 000 000'],answer:2,explanation:'1 m² = 10⁴ cm², logo 2 m² = 2 × 10⁴ = 20 000 cm².'},
      {question:'A ordem de grandeza de 4,8 × 10⁵ m é:',options:['10⁴ m','10⁵ m','10⁶ m','10⁷ m','10⁸ m'],answer:2,explanation:'Como 4,8 > 3,16, arredonda-se para a potência seguinte: 10⁶ m.'},
      {question:'O watt (W) expressa, em unidades de base:',options:['kg·m/s²','kg·m²/s²','kg·m²/s³','kg/s','A·s'],answer:2,explanation:'W = J/s = kg·m²/s³.'},
      {question:'Multiplicando 3,0 m/s por 4,0 s, o resultado com AS corretos é:',options:['12 m','12,0 m','12,00 m','1,2 × 10¹ m','13 m'],answer:0,explanation:'Dois AS em cada fator, então dois AS no produto: 12 m.'}
    ]
  },
  'fisica::Energia, Potência e Rendimento::Matriz Elétrica e Geração Nuclear': {
    intro: 'A eletricidade que chega à tomada vem de um mix de fontes, com custos e impactos diferentes. Comparar hidrelétrica, eólica, solar e nuclear exige números, não rótulos.',
    article: `
      <section id="matriz"><h2>Como se lê uma matriz elétrica</h2>
      <p>Matriz elétrica é a distribuição percentual das fontes que geram eletricidade em um país. A matriz energética é mais ampla: inclui transporte e calor. Confundir as duas é erro comum em prova.</p>
      <p>No Brasil, a hidrelétrica responde por cerca de 55% a 60% da geração; eólica e solar cresceram rápido e, juntas, já passam de 20%; biomassa contribui com cerca de 8%; gás natural, nuclear e carvão completam a participação.</p></section>
      <section id="nuclear"><h2>Geração nuclear</h2>
      <p>Usinas nucleares geram calor por fissão de urânio-235: um nêutron divide o núcleo, liberando energia e mais nêutrons, mantendo a reação em cadeia controlada por barras absorvedoras. O calor produz vapor que move a turbina — como em uma termelétrica.</p>
      <p>O Brasil opera Angra 1 e Angra 2, com participação de cerca de 1% a 2% na eletricidade. Vantagens: alta densidade energética e baixa emissão de CO₂ na operação. Desvantagens: custo alto, prazo longo, rejeitos de longa duração e risco de acidente.</p></section>
      <section id="comparar"><h2>Comparar com critério</h2>
      <p>Toda fonte tem impacto: hidrelétrica alaga áreas e afeta rios; eólica ocupa território e interfere em rotas de aves; solar exige área e tem geração intermitente; nuclear produz rejeitos. A escolha envolve segurança, custo, emissões e aceitação social.</p>
      <p>Indicador útil é a intensidade de carbono (g CO₂/kWh): hidrelétrica e nuclear ficam na faixa de dezenas; carvão passa de 800. Já a intermitência de solar e eólica exige armazenamento ou backup.</p>
      <figure class="visual-block"><figcaption>Balanço qualitativo</figcaption><p>Hidrelétrica: barata por kWh, impacto territorial</p><p>Eólica/solar: emissão baixa, intermitência</p><p>Nuclear: firme e densa, rejeitos e custo</p><p>Gás/carvão: despacho rápido, emissão alta</p></figure></section>`,
    review: `<h2>Revisão · matriz elétrica e nuclear</h2><ul><li>Matriz elétrica ≠ matriz energética.</li><li>Brasil: hidrelétrica majoritária; eólica e solar em crescimento.</li><li>Fissão do U-235 gera calor; barras de controle moderam a reação.</li><li>Comparar fontes exige custo, emissão, intermitência e impacto.</li></ul><p><strong>Teste rápido:</strong> nuclear é firme e de baixa emissão, mas gera rejeitos.</p>`,
    questions: [
      {question:'A diferença entre matriz elétrica e matriz energética é que a elétrica:',options:['inclui transporte e calor','considera apenas a geração de eletricidade','é sempre renovável','ignora a indústria','mede apenas consumo residencial'],answer:1,explanation:'A matriz elétrica trata só da eletricidade; a energética abrange todos os usos.'},
      {question:'A principal fonte de eletricidade no Brasil é:',options:['nuclear','carvão','hidrelétrica','solar','gás natural'],answer:2,explanation:'A hidrelétrica responde por cerca de 55% a 60% da geração nacional.'},
      {question:'Nas usinas nucleares, as barras de controle servem para:',options:['aumentar a fissão','absorver nêutrons e moderar a reação','resfriar a turbina','gerar vapor','armazenar rejeitos'],answer:1,explanation:'Absorvendo nêutrons, elas controlam a taxa de fissão.'},
      {question:'Uma desvantagem frequentemente associada à geração nuclear é:',options:['emissão alta de CO₂ na operação','geração de rejeitos de longa duração','intermitência diária','baixa densidade energética','dependência de ventos'],answer:1,explanation:'Rejeitos radioativos exigem gestão por longo prazo.'},
      {question:'A intermitência de solar e eólica implica necessidade de:',options:['mais carvão sempre','armazenamento ou fontes de backup','fim da transmissão','aumento de rejeitos','menor demanda'],answer:1,explanation:'Como não geram continuamente, exigem armazenamento ou apoio de outras fontes.'}
    ]
  },
  'fisica::Física Moderna::Efeitos Biológicos das Radiações e Proteção Radiológica': {
    intro: 'Radiação ionizante pode alterar moléculas e células. Entender dose, tempo, distância e blindagem permite avaliar risco sem alarmismo.',
    article: `
      <section id="tipos"><h2>Ionizante e não ionizante</h2>
      <p>Radiação ionizante tem energia suficiente para arrancar elétrons de átomos: alfa, beta, gama, raios X e nêutrons. Não ionizante inclui luz visível, micro-ondas, rádio e infravermelho, que não ionizam, embora possam aquecer tecidos.</p>
      <p>Alfa é pouco penetrante (barrada por uma folha de papel), beta por alguns milímetros de metal, e gama exige chumbo ou concreto. Poder de penetração e poder de ionização são inversos.</p></section>
      <section id="dose"><h2>Dose e efeitos</h2>
      <p>Dose absorvida mede energia por massa, em gray (Gy = J/kg). Dose equivalente considera o tipo de radiação, em sievert (Sv). A radiação natural expõe uma pessoa a cerca de 2 a 3 mSv por ano; uma radiografia de tórax, a cerca de 0,1 mSv; uma tomografia, a poucos mSv.</p>
      <p>Efeitos se dividem em determinísticos (de limiar, como queimadura por altas doses) e estocásticos (probabilísticos, como aumento de risco de câncer). Doses altas e agudas causam dano imediato; doses baixas elevam risco de longo prazo, de forma proporcional.</p></section>
      <section id="protecao"><h2>Três regras de proteção</h2>
      <p><strong>Tempo:</strong> menor permanência na área. <strong>Distância:</strong> a intensidade cai com o quadrado da distância — dobrar a distância reduz a taxa a um quarto. <strong>Blindagem:</strong> material adequado ao tipo de radiação.</p>
      <p>Exemplo numérico: a 1 m de uma fonte, a taxa é 400 µSv/h. A 2 m, cai para 100 µSv/h; a 4 m, 25 µSv/h. Ficar 30 min a 2 m equivale a 50 µSv — cinco vezes menos que uma hora a 1 m.</p>
      <p>Em medicina, o princípio ALARA (tão baixo quanto razoavelmente exequível) orienta exames: justificar, otimizar e limitar dose.</p></section>`,
    review: `<h2>Revisão · radiação e proteção</h2><ul><li>Alfa, beta, gama, X e nêutrons são ionizantes.</li><li>Gy mede dose absorvida; Sv, dose equivalente com efeito biológico.</li><li>Intensidade cai com o quadrado da distância.</li><li>Tempo, distância e blindagem são as três defesas.</li></ul><p><strong>Teste rápido:</strong> dobrar a distância reduz a taxa a 1/4.</p>`,
    questions: [
      {question:'Qual radiação é detida por uma folha de papel?',options:['gama','beta','alfa','raios X','nêutrons'],answer:2,explanation:'Partículas alfa têm baixo poder de penetração e são barradas por papel.'},
      {question:'A unidade que expressa dose absorvida é:',options:['sievert','gray','becquerel','coulomb','tesla'],answer:1,explanation:'Gray (Gy = J/kg) mede energia absorvida por massa.'},
      {question:'A 2 m de uma fonte, a taxa é 100 µSv/h. A 4 m, será aproximadamente:',options:['50 µSv/h','25 µSv/h','12,5 µSv/h','200 µSv/h','100 µSv/h'],answer:1,explanation:'A taxa cai com o quadrado da distância: 100/4 = 25 µSv/h.'},
      {question:'Efeitos estocásticos são aqueles que:',options:['aparecem apenas acima de um limiar','aumentam a probabilidade de dano proporcionalmente à dose','são sempre reversíveis','ocorrem só com radiação não ionizante','independem da dose'],answer:1,explanation:'Efeitos estocásticos são probabilísticos, como o aumento de risco de câncer.'},
      {question:'O princípio ALARA orienta que a dose deve ser:',options:['maximizada para melhor imagem','tão baixa quanto razoavelmente exequível','ignorada em exames','igual para todos os pacientes','calculada apenas pelo tempo'],answer:1,explanation:'ALARA significa manter a dose tão baixa quanto razoavelmente possível.'}
    ]
  }
};
