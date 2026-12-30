// Aula 4 — Sua primeira IA do zero, em JavaScript
// Projeto completo e pequeno: classificar frutas (maçã, laranja, limão) a
// partir de peso, diâmetro e doçura, percorrendo o ciclo inteiro:
// dados -> split treino/validação/teste -> normalização -> treino ->
// métricas (acurácia e matriz de confusão) -> inferência.
// Node puro, sem dependências. Seed fixa: a saída é determinística.

// ---------- 1. Aleatoriedade determinística ----------
// Um gerador pseudoaleatório simples (mulberry32). Com a mesma seed, a
// sequência é sempre a mesma: dataset, split e pesos iniciais idênticos
// em toda execução — pré-requisito para comparar experimentos.
function criarGeradorAleatorio(seed) {
  let estado = seed >>> 0;
  return function aleatorio() {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Número ~normal(média, desvio) via Box-Muller, usando o gerador acima.
function normal(aleatorio, media, desvio) {
  const u1 = Math.max(aleatorio(), 1e-12);
  const u2 = aleatorio();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return media + z * desvio;
}

// ---------- 2. Dataset sintético ----------
// Cada classe é uma "nuvem" em torno de valores típicos. Há sobreposição
// de propósito: se as classes fossem perfeitamente separáveis, o problema
// seria trivial e as métricas não ensinariam nada.
// features: [peso em gramas, diâmetro em cm, doçura de 0 a 10]
const CLASSES = ["maçã", "laranja", "limão"];
const PERFIS = [
  { peso: [170, 25], diametro: [7.2, 0.6], docura: [7.5, 1.0] }, // maçã
  { peso: [240, 30], diametro: [8.6, 0.7], docura: [6.0, 1.0] }, // laranja
  { peso: [110, 20], diametro: [5.5, 0.5], docura: [2.5, 0.8] }, // limão
];
const EXEMPLOS_POR_CLASSE = 100;

function gerarDataset(aleatorio) {
  const dados = [];
  PERFIS.forEach((perfil, rotulo) => {
    for (let i = 0; i < EXEMPLOS_POR_CLASSE; i++) {
      dados.push({
        features: [
          normal(aleatorio, ...perfil.peso),
          normal(aleatorio, ...perfil.diametro),
          normal(aleatorio, ...perfil.docura),
        ],
        rotulo,
      });
    }
  });
  return dados;
}

// ---------- 3. Split estratificado treino/validação/teste ----------
// Embaralha dentro de cada classe (Fisher-Yates) e corta 70/15/15, para
// cada conjunto ter a mesma proporção de classes do dataset inteiro.
function embaralhar(lista, aleatorio) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function dividir(dados, aleatorio) {
  const treino = [];
  const validacao = [];
  const teste = [];
  for (let rotulo = 0; rotulo < CLASSES.length; rotulo++) {
    const daClasse = embaralhar(
      dados.filter((d) => d.rotulo === rotulo),
      aleatorio,
    );
    const nTreino = Math.round(daClasse.length * 0.7);
    const nValidacao = Math.round(daClasse.length * 0.15);
    treino.push(...daClasse.slice(0, nTreino));
    validacao.push(...daClasse.slice(nTreino, nTreino + nValidacao));
    teste.push(...daClasse.slice(nTreino + nValidacao));
  }
  return {
    treino: embaralhar(treino, aleatorio),
    validacao: embaralhar(validacao, aleatorio),
    teste: embaralhar(teste, aleatorio),
  };
}

// ---------- 4. Normalização (z-score) ----------
// As escalas são muito diferentes (peso ~200, doçura ~6): sem normalizar,
// o peso domina os gradientes. Média e desvio são calculados SÓ no treino
// e aplicados aos demais conjuntos — usar validação/teste aqui vazaria
// informação do futuro para dentro do treino (data leakage).
function calcularNormalizacao(treino) {
  const nFeatures = treino[0].features.length;
  const medias = new Array(nFeatures).fill(0);
  const desvios = new Array(nFeatures).fill(0);
  for (const exemplo of treino) {
    exemplo.features.forEach((valor, i) => (medias[i] += valor));
  }
  medias.forEach((_, i) => (medias[i] /= treino.length));
  for (const exemplo of treino) {
    exemplo.features.forEach(
      (valor, i) => (desvios[i] += (valor - medias[i]) ** 2),
    );
  }
  desvios.forEach((_, i) => (desvios[i] = Math.sqrt(desvios[i] / treino.length)));
  return { medias, desvios };
}

function normalizar(exemplo, { medias, desvios }) {
  return {
    features: exemplo.features.map(
      (valor, i) => (valor - medias[i]) / desvios[i],
    ),
    rotulo: exemplo.rotulo,
  };
}

// ---------- 5. A rede: 3 -> 8 (tanh) -> 3 (softmax) ----------
// Saída softmax: 3 números entre 0 e 1 somando 1, lidos como a
// probabilidade de cada classe. Perda: entropia cruzada.
const N_ENTRADAS = 3;
const N_OCULTOS = 8;
const N_SAIDAS = CLASSES.length;

function criarRede(aleatorio) {
  // Pesos iniciais pequenos e diferentes entre si (simetria quebrada,
  // como na Aula 3), sorteados na escala de Xavier/Glorot simplificada.
  const matriz = (linhas, colunas) => {
    const limite = Math.sqrt(6 / (linhas + colunas));
    return Array.from({ length: linhas }, () =>
      Array.from(
        { length: colunas },
        () => (aleatorio() * 2 - 1) * limite,
      ),
    );
  };
  return {
    pesosOcultos: matriz(N_ENTRADAS, N_OCULTOS), // [entrada][oculto]
    viesesOcultos: new Array(N_OCULTOS).fill(0),
    pesosSaida: matriz(N_OCULTOS, N_SAIDAS), // [oculto][classe]
    viesesSaida: new Array(N_SAIDAS).fill(0),
  };
}

function forward(rede, features) {
  const ocultos = rede.viesesOcultos.map((vies, j) => {
    let soma = vies;
    for (let i = 0; i < N_ENTRADAS; i++) {
      soma += features[i] * rede.pesosOcultos[i][j];
    }
    return Math.tanh(soma);
  });
  const logits = rede.viesesSaida.map((vies, k) => {
    let soma = vies;
    for (let j = 0; j < N_OCULTOS; j++) {
      soma += ocultos[j] * rede.pesosSaida[j][k];
    }
    return soma;
  });
  // Softmax numericamente estável: subtrai o maior logit antes de
  // exponenciar, para não estourar Math.exp com valores grandes.
  const maximo = Math.max(...logits);
  const exponenciais = logits.map((logit) => Math.exp(logit - maximo));
  const somaExp = exponenciais.reduce((a, b) => a + b, 0);
  const probabilidades = exponenciais.map((e) => e / somaExp);
  return { ocultos, probabilidades };
}

// ---------- 6. Treino: mini-batches + backpropagation ----------
const EPOCAS = 300;
const TAMANHO_BATCH = 32;
const TAXA_APRENDIZAGEM = 0.1;

function treinar(rede, treino, validacao, aleatorio) {
  for (let epoca = 0; epoca <= EPOCAS; epoca++) {
    if (epoca % 50 === 0) {
      const perdaTreino = perdaMedia(rede, treino);
      const perdaValidacao = perdaMedia(rede, validacao);
      const accValidacao = acuracia(rede, validacao);
      console.log(
        `época ${String(epoca).padStart(3)} | perda treino ${perdaTreino.toFixed(4)}` +
          ` | perda validação ${perdaValidacao.toFixed(4)}` +
          ` | acurácia validação ${(accValidacao * 100).toFixed(1)}%`,
      );
    }
    if (epoca === EPOCAS) break;

    // Nova ordem a cada época; gradiente médio de cada mini-batch.
    const ordem = embaralhar(treino, aleatorio);
    for (let inicio = 0; inicio < ordem.length; inicio += TAMANHO_BATCH) {
      const batch = ordem.slice(inicio, inicio + TAMANHO_BATCH);
      treinarBatch(rede, batch);
    }
  }
}

function treinarBatch(rede, batch) {
  // Acumuladores de gradiente, zerados a cada batch.
  const gradPesosOcultos = rede.pesosOcultos.map((linha) =>
    linha.map(() => 0),
  );
  const gradViesesOcultos = rede.viesesOcultos.map(() => 0);
  const gradPesosSaida = rede.pesosSaida.map((linha) => linha.map(() => 0));
  const gradViesesSaida = rede.viesesSaida.map(() => 0);

  for (const exemplo of batch) {
    const { ocultos, probabilidades } = forward(rede, exemplo.features);

    // Delta da saída para softmax + entropia cruzada: previsão - alvo.
    const deltaSaida = probabilidades.map(
      (p, k) => p - (k === exemplo.rotulo ? 1 : 0),
    );
    for (let j = 0; j < N_OCULTOS; j++) {
      for (let k = 0; k < N_SAIDAS; k++) {
        gradPesosSaida[j][k] += ocultos[j] * deltaSaida[k];
      }
    }
    deltaSaida.forEach((delta, k) => (gradViesesSaida[k] += delta));

    // Delta oculto: parcela do erro que volta, vezes a derivada da tanh.
    for (let j = 0; j < N_OCULTOS; j++) {
      let erro = 0;
      for (let k = 0; k < N_SAIDAS; k++) {
        erro += deltaSaida[k] * rede.pesosSaida[j][k];
      }
      const deltaOculto = erro * (1 - ocultos[j] ** 2);
      gradViesesOcultos[j] += deltaOculto;
      for (let i = 0; i < N_ENTRADAS; i++) {
        gradPesosOcultos[i][j] += exemplo.features[i] * deltaOculto;
      }
    }
  }

  // Atualização: peso -= taxa * gradiente médio do batch.
  const passo = TAXA_APRENDIZAGEM / batch.length;
  for (let i = 0; i < N_ENTRADAS; i++) {
    for (let j = 0; j < N_OCULTOS; j++) {
      rede.pesosOcultos[i][j] -= passo * gradPesosOcultos[i][j];
    }
  }
  rede.viesesOcultos.forEach(
    (_, j) => (rede.viesesOcultos[j] -= passo * gradViesesOcultos[j]),
  );
  for (let j = 0; j < N_OCULTOS; j++) {
    for (let k = 0; k < N_SAIDAS; k++) {
      rede.pesosSaida[j][k] -= passo * gradPesosSaida[j][k];
    }
  }
  rede.viesesSaida.forEach(
    (_, k) => (rede.viesesSaida[k] -= passo * gradViesesSaida[k]),
  );
}

// ---------- 7. Métricas ----------
function prever(rede, features) {
  const { probabilidades } = forward(rede, features);
  return probabilidades.indexOf(Math.max(...probabilidades));
}

function perdaMedia(rede, dados) {
  let total = 0;
  for (const exemplo of dados) {
    const { probabilidades } = forward(rede, exemplo.features);
    total += -Math.log(Math.max(probabilidades[exemplo.rotulo], 1e-12));
  }
  return total / dados.length;
}

function acuracia(rede, dados) {
  const acertos = dados.filter(
    (exemplo) => prever(rede, exemplo.features) === exemplo.rotulo,
  ).length;
  return acertos / dados.length;
}

// Matriz de confusão: linhas = classe real, colunas = classe prevista.
// A diagonal são os acertos; fora dela, onde o modelo confunde.
function matrizDeConfusao(rede, dados) {
  const matriz = CLASSES.map(() => CLASSES.map(() => 0));
  for (const exemplo of dados) {
    matriz[exemplo.rotulo][prever(rede, exemplo.features)]++;
  }
  return matriz;
}

function imprimirMatriz(matriz) {
  const cabecalho = "real \\ previsto".padEnd(16) +
    CLASSES.map((c) => c.padStart(9)).join("");
  console.log(cabecalho);
  matriz.forEach((linha, i) => {
    console.log(
      CLASSES[i].padEnd(16) +
        linha.map((valor) => String(valor).padStart(9)).join(""),
    );
  });
}

// Precisão e recall por classe, derivados da matriz de confusão:
// precisão = dos que previ como X, quantos eram X;
// recall    = dos que eram X, quantos eu encontrei.
function precisaoERecall(matriz) {
  return CLASSES.map((classe, k) => {
    const verdadeirosPositivos = matriz[k][k];
    const previstos = matriz.reduce((soma, linha) => soma + linha[k], 0);
    const reais = matriz[k].reduce((a, b) => a + b, 0);
    return {
      classe,
      precisao: previstos ? verdadeirosPositivos / previstos : 0,
      recall: reais ? verdadeirosPositivos / reais : 0,
    };
  });
}

// ---------- 8. O ciclo completo ----------
const aleatorio = criarGeradorAleatorio(42);

const dados = gerarDataset(aleatorio);
const conjuntos = dividir(dados, aleatorio);
console.log(
  `dataset: ${dados.length} frutas | treino ${conjuntos.treino.length}` +
    ` | validação ${conjuntos.validacao.length} | teste ${conjuntos.teste.length}`,
);

// Baseline ingênuo: chutar sempre a classe mais frequente do treino.
// Qualquer modelo útil precisa bater isso com folga.
const contagem = CLASSES.map(
  (_, rotulo) =>
    conjuntos.treino.filter((d) => d.rotulo === rotulo).length,
);
const classeMajoritaria = contagem.indexOf(Math.max(...contagem));
const baseline =
  conjuntos.teste.filter((d) => d.rotulo === classeMajoritaria).length /
  conjuntos.teste.length;
console.log(
  `baseline (sempre "${CLASSES[classeMajoritaria]}"): ` +
    `${(baseline * 100).toFixed(1)}% de acurácia no teste\n`,
);

const normalizacao = calcularNormalizacao(conjuntos.treino);
const treino = conjuntos.treino.map((d) => normalizar(d, normalizacao));
const validacao = conjuntos.validacao.map((d) =>
  normalizar(d, normalizacao),
);
const teste = conjuntos.teste.map((d) => normalizar(d, normalizacao));

const rede = criarRede(aleatorio);
treinar(rede, treino, validacao, aleatorio);

console.log(
  `\nacurácia final: treino ${(acuracia(rede, treino) * 100).toFixed(1)}%` +
    ` | validação ${(acuracia(rede, validacao) * 100).toFixed(1)}%` +
    ` | teste ${(acuracia(rede, teste) * 100).toFixed(1)}%`,
);

console.log("\nmatriz de confusão (conjunto de teste):");
const matriz = matrizDeConfusao(rede, teste);
imprimirMatriz(matriz);

console.log("\nprecisão e recall por classe (teste):");
for (const { classe, precisao, recall } of precisaoERecall(matriz)) {
  console.log(
    `  ${classe.padEnd(8)} precisão ${(precisao * 100).toFixed(1)}%` +
      ` | recall ${(recall * 100).toFixed(1)}%`,
  );
}

// ---------- 9. Inferência: frutas novas, fora do dataset ----------
// Na vida real, é aqui que o modelo entra no produto: pesos fixos,
// mesma normalização do treino, uma fruta por vez.
console.log("\ninferência em frutas novas:");
const frutasNovas = [
  { descricao: "175 g, 7,0 cm, doçura 8", features: [175, 7.0, 8] },
  { descricao: "255 g, 8,9 cm, doçura 5,5", features: [255, 8.9, 5.5] },
  { descricao: "105 g, 5,4 cm, doçura 2", features: [105, 5.4, 2] },
  { descricao: "200 g, 7,8 cm, doçura 6,5 (fronteira maçã/laranja)", features: [200, 7.8, 6.5] },
];
for (const fruta of frutasNovas) {
  const normalizada = normalizar(
    { features: fruta.features, rotulo: -1 },
    normalizacao,
  );
  const { probabilidades } = forward(rede, normalizada.features);
  const prevista = CLASSES[prever(rede, normalizada.features)];
  const detalhe = CLASSES.map(
    (classe, k) => `${classe} ${(probabilidades[k] * 100).toFixed(1)}%`,
  ).join(", ");
  console.log(`  ${fruta.descricao} -> ${prevista} (${detalhe})`);
}
