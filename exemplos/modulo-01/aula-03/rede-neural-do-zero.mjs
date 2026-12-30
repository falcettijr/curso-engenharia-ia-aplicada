// Rede neural do zero: aprendendo XOR com backpropagation manual
// Módulo 1, Aula 3 — Machine Learning na web: tensores e redes neurais
//
// Sem nenhuma dependência: só Node.js. Rode com:
//   node rede-neural-do-zero.mjs
//
// O problema: XOR devolve 1 quando as entradas são diferentes.
//   [0,0] -> 0    [0,1] -> 1    [1,0] -> 1    [1,1] -> 0
// Um único neurônio (perceptron) NÃO resolve XOR, porque não existe uma
// reta que separe as classes. É a camada oculta que cria representações
// intermediárias e torna o problema separável. É isso que este código prova.
//
// Arquitetura: 2 entradas -> 4 neurônios ocultos -> 1 saída.
// Em linguagem de tensores: a entrada é um vetor de shape [2], os pesos da
// primeira camada formam uma matriz de shape [2, 4], e a saída é um escalar.
// Aqui representamos tensores com arrays comuns do JavaScript.

'use strict';

// ---------------------------------------------------------------------------
// 1. Dados de treino
// ---------------------------------------------------------------------------
// Cada exemplo tem entradas (features) e o alvo esperado (label).
const DADOS = [
  { entrada: [0, 0], alvo: 0 },
  { entrada: [0, 1], alvo: 1 },
  { entrada: [1, 0], alvo: 1 },
  { entrada: [1, 1], alvo: 0 },
];

// ---------------------------------------------------------------------------
// 2. Hiperparâmetros
// ---------------------------------------------------------------------------
// Hiperparâmetros são escolhas nossas, feitas antes do treino — o modelo
// não os aprende. Taxa de aprendizagem e número de épocas são os clássicos.
const NEURONIOS_OCULTOS = 4;
const TAXA_APRENDIZAGEM = 1.0; // learning rate: tamanho do passo do gradiente
const EPOCAS = 10000; // uma época = uma passagem completa pelos dados

// ---------------------------------------------------------------------------
// 3. Inicialização dos pesos (com seed fixa, para ser determinístico)
// ---------------------------------------------------------------------------
// Os pesos começam aleatórios e pequenos. Se começassem todos iguais, os
// neurônios ocultos aprenderiam exatamente a mesma coisa (simetria) e a
// camada oculta seria inútil. A seed fixa garante que todo mundo que rodar
// este arquivo veja o mesmo resultado.
function criarGeradorAleatorio(seed) {
  let estado = seed;
  return function aleatorio() {
    // mulberry32: gerador pseudoaleatório simples e rápido
    estado |= 0;
    estado = (estado + 0x6d2b79f5) | 0;
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; // número entre 0 e 1
  };
}

const aleatorio = criarGeradorAleatorio(42);
const pesoInicial = () => aleatorio() * 2 - 1; // entre -1 e 1

// Pesos da camada oculta: matriz [2 entradas][4 neurônios]
const pesosOcultos = [
  Array.from({ length: NEURONIOS_OCULTOS }, pesoInicial),
  Array.from({ length: NEURONIOS_OCULTOS }, pesoInicial),
];
// Viés (bias) de cada neurônio oculto: permite deslocar a função de ativação
const viesesOcultos = Array.from({ length: NEURONIOS_OCULTOS }, pesoInicial);

// Pesos da camada de saída: vetor [4 neurônios] -> 1 saída
const pesosSaida = Array.from({ length: NEURONIOS_OCULTOS }, pesoInicial);
let viesSaida = pesoInicial();

// ---------------------------------------------------------------------------
// 4. Função de ativação
// ---------------------------------------------------------------------------
// A sigmoid comprime qualquer número para o intervalo (0, 1), o que permite
// ler a saída como "probabilidade de ser 1". Sem uma função não linear como
// esta, empilhar camadas não adiantaria: a composição de funções lineares
// continua sendo uma função linear, e XOR continuaria impossível.
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
// Derivada da sigmoid expressa em função da própria saída: se y = sigmoid(x),
// então dy/dx = y * (1 - y). Vamos precisar dela no backpropagation.
const derivadaSigmoid = (y) => y * (1 - y);

// ---------------------------------------------------------------------------
// 5. Forward pass: da entrada até a previsão
// ---------------------------------------------------------------------------
// Cada neurônio calcula: soma ponderada das entradas + viés, e passa o
// resultado pela ativação. A rede inteira é uma função composta:
// saida = sigmoid( pesosSaida · sigmoid( entrada · pesosOcultos + vieses ) )
function forward(entrada) {
  const ocultos = [];
  for (let j = 0; j < NEURONIOS_OCULTOS; j++) {
    const soma =
      entrada[0] * pesosOcultos[0][j] +
      entrada[1] * pesosOcultos[1][j] +
      viesesOcultos[j];
    ocultos.push(sigmoid(soma));
  }

  let somaSaida = viesSaida;
  for (let j = 0; j < NEURONIOS_OCULTOS; j++) {
    somaSaida += ocultos[j] * pesosSaida[j];
  }
  const saida = sigmoid(somaSaida);

  // Guardamos as ativações intermediárias: o backpropagation precisa delas.
  return { ocultos, saida };
}

// ---------------------------------------------------------------------------
// 6. Função de perda (loss)
// ---------------------------------------------------------------------------
// Erro quadrático médio (MSE): média de (previsão - alvo)^2.
// É o número que o treino tenta minimizar. Perda perto de 0 = rede acertando
// com confiança; perda perto de 0,25 neste problema = rede chutando 0,5.
function calcularPerda() {
  let soma = 0;
  for (const { entrada, alvo } of DADOS) {
    const { saida } = forward(entrada);
    soma += (saida - alvo) ** 2;
  }
  return soma / DADOS.length;
}

// ---------------------------------------------------------------------------
// 7. Treino: gradiente descendente + backpropagation
// ---------------------------------------------------------------------------
// A cada época:
//   1. forward em todos os exemplos (batch completo, pois são só 4);
//   2. backpropagation: calcula, pela regra da cadeia, quanto cada peso
//      contribuiu para o erro (o gradiente);
//   3. atualização: peso -= taxa * gradiente (passo na direção que reduz
//      a perda — daí "descendente").
console.log('Treinando a rede para aprender XOR...');
console.log(`Arquitetura: 2 -> ${NEURONIOS_OCULTOS} -> 1 | taxa: ${TAXA_APRENDIZAGEM} | épocas: ${EPOCAS}\n`);

for (let epoca = 0; epoca <= EPOCAS; epoca++) {
  // Gradientes acumulados do batch inteiro, começando zerados.
  const gradPesosOcultos = [
    new Array(NEURONIOS_OCULTOS).fill(0),
    new Array(NEURONIOS_OCULTOS).fill(0),
  ];
  const gradViesesOcultos = new Array(NEURONIOS_OCULTOS).fill(0);
  const gradPesosSaida = new Array(NEURONIOS_OCULTOS).fill(0);
  let gradViesSaida = 0;

  for (const { entrada, alvo } of DADOS) {
    const { ocultos, saida } = forward(entrada);

    // --- Backpropagation, da saída para a entrada ---
    // Delta da saída: quanto a perda muda se a saída mudar.
    // Para MSE, d(perda)/d(saida) = 2 * (saida - alvo); multiplicamos pela
    // derivada da sigmoid para atravessar a ativação (regra da cadeia).
    const deltaSaida = 2 * (saida - alvo) * derivadaSigmoid(saida);

    // Gradientes dos pesos de saída: delta * ativação que alimentou o peso.
    for (let j = 0; j < NEURONIOS_OCULTOS; j++) {
      gradPesosSaida[j] += deltaSaida * ocultos[j];
    }
    gradViesSaida += deltaSaida;

    // Delta de cada neurônio oculto: o erro "volta" pelos pesos de saída
    // e atravessa a sigmoid da camada oculta.
    for (let j = 0; j < NEURONIOS_OCULTOS; j++) {
      const deltaOculto =
        deltaSaida * pesosSaida[j] * derivadaSigmoid(ocultos[j]);
      gradPesosOcultos[0][j] += deltaOculto * entrada[0];
      gradPesosOcultos[1][j] += deltaOculto * entrada[1];
      gradViesesOcultos[j] += deltaOculto;
    }
  }

  // --- Atualização dos pesos (média do gradiente sobre o batch) ---
  const n = DADOS.length;
  for (let j = 0; j < NEURONIOS_OCULTOS; j++) {
    pesosSaida[j] -= TAXA_APRENDIZAGEM * (gradPesosSaida[j] / n);
    pesosOcultos[0][j] -= TAXA_APRENDIZAGEM * (gradPesosOcultos[0][j] / n);
    pesosOcultos[1][j] -= TAXA_APRENDIZAGEM * (gradPesosOcultos[1][j] / n);
    viesesOcultos[j] -= TAXA_APRENDIZAGEM * (gradViesesOcultos[j] / n);
  }
  viesSaida -= TAXA_APRENDIZAGEM * (gradViesSaida / n);

  if (epoca % 1000 === 0) {
    console.log(`Época ${String(epoca).padStart(5)} | perda (MSE): ${calcularPerda().toFixed(6)}`);
  }
}

// ---------------------------------------------------------------------------
// 8. Inferência: usar a rede treinada
// ---------------------------------------------------------------------------
// Depois do treino, os pesos estão fixos. Inferência é só o forward pass:
// entrada nova entra, previsão sai. É exatamente o que acontece quando um
// modelo roda no browser do usuário — treino e inferência são fases distintas.
console.log('\nPrevisões finais (inferência com os pesos treinados):');
let acertos = 0;
for (const { entrada, alvo } of DADOS) {
  const { saida } = forward(entrada);
  const classe = saida >= 0.5 ? 1 : 0;
  if (classe === alvo) acertos++;
  console.log(
    `  entrada [${entrada.join(', ')}] -> saída ${saida.toFixed(4)} | classe prevista: ${classe} | esperado: ${alvo}`
  );
}
console.log(`\nAcertos: ${acertos}/${DADOS.length} | perda final: ${calcularPerda().toFixed(6)}`);
