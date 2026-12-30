// Aula 2 — Embeddings e attention de brinquedo
// Node.js, sem dependências. Rode com:
//   node embeddings-e-attention.mjs
//
// Objetivo: enxergar, com números pequenos e escritos à mão, duas ideias
// centrais dos LLMs:
//   1) embeddings: palavras viram vetores; significado parecido = vetores
//      apontando para direções parecidas (similaridade de cosseno alta);
//   2) attention: para entender um token, o modelo distribui "foco"
//      (pesos que somam 1) entre os outros tokens da frase.
//
// Num LLM real, esses vetores têm centenas ou milhares de dimensões e são
// aprendidos no treino. Aqui usamos 6 dimensões inventadas só para didática.

// ---------------------------------------------------------------------------
// Parte 1 — Embeddings de brinquedo
// ---------------------------------------------------------------------------

// Cada dimensão representa, de forma simplificada, uma característica:
//   [realeza, masculino, animal, doméstico, tecnologia, humano]
const embeddings = {
  rei:        [0.95, 0.90, 0.00, 0.10, 0.00, 0.80],
  rainha:     [0.95, 0.10, 0.00, 0.10, 0.00, 0.80],
  homem:      [0.10, 0.95, 0.00, 0.05, 0.00, 0.90],
  mulher:     [0.10, 0.05, 0.00, 0.05, 0.00, 0.90],
  gato:       [0.00, 0.30, 0.95, 0.90, 0.00, 0.00],
  cachorro:   [0.00, 0.40, 0.95, 0.95, 0.00, 0.00],
  lobo:       [0.05, 0.50, 0.95, 0.10, 0.00, 0.00],
  computador: [0.00, 0.00, 0.00, 0.00, 0.95, 0.00],
  software:   [0.00, 0.00, 0.00, 0.05, 0.90, 0.00],
  celular:    [0.00, 0.00, 0.00, 0.30, 0.85, 0.00],
};

// Similaridade de cosseno: mede o ângulo entre dois vetores.
//   1  = mesma direção (muito parecidos)
//   0  = sem relação (perpendiculares)
//  -1  = direções opostas
function similaridadeCosseno(a, b) {
  let produtoEscalar = 0;
  let normaA = 0;
  let normaB = 0;
  for (let i = 0; i < a.length; i++) {
    produtoEscalar += a[i] * b[i];
    normaA += a[i] ** 2;
    normaB += b[i] ** 2;
  }
  return produtoEscalar / (Math.sqrt(normaA) * Math.sqrt(normaB));
}

// Lista as palavras mais parecidas com uma palavra-alvo (os "vizinhos").
function vizinhos(palavra, quantidade = 3) {
  return Object.entries(embeddings)
    .filter(([outra]) => outra !== palavra)
    .map(([outra, vetor]) => ({
      palavra: outra,
      similaridade: similaridadeCosseno(embeddings[palavra], vetor),
    }))
    .sort((x, y) => y.similaridade - x.similaridade)
    .slice(0, quantidade);
}

console.log("=== Parte 1: embeddings e vizinhos semânticos ===\n");
for (const palavra of ["rei", "gato", "computador"]) {
  console.log(`Vizinhos de "${palavra}":`);
  for (const v of vizinhos(palavra)) {
    console.log(`  ${v.palavra.padEnd(12)} similaridade = ${v.similaridade.toFixed(3)}`);
  }
  console.log("");
}

// A analogia clássica: rei - homem + mulher ≈ rainha.
// Isso funciona porque a direção "masculino -> feminino" é parecida nos
// dois pares. Num embedding real, esse tipo de relação aparece sozinho,
// aprendido dos textos — ninguém programa as dimensões à mão.
function somar(a, b, sinal = 1) {
  return a.map((valor, i) => valor + sinal * b[i]);
}
const resultadoAnalogia = somar(
  somar(embeddings.rei, embeddings.homem, -1),
  embeddings.mulher,
);
const maisProxima = Object.entries(embeddings)
  .filter(([palavra]) => !["rei", "homem", "mulher"].includes(palavra))
  .map(([palavra, vetor]) => ({
    palavra,
    similaridade: similaridadeCosseno(resultadoAnalogia, vetor),
  }))
  .sort((x, y) => y.similaridade - x.similaridade)[0];
console.log(
  `Analogia: rei - homem + mulher ≈ "${maisProxima.palavra}" ` +
    `(similaridade ${maisProxima.similaridade.toFixed(3)})\n`,
);

// ---------------------------------------------------------------------------
// Parte 2 — Attention de brinquedo
// ---------------------------------------------------------------------------
//
// Frase: "O gato subiu no telhado porque ele estava quente"
// Pergunta: a quem "ele" se refere — ao gato ou ao telhado?
// (Na frase real, é ambíguo! É justamente esse tipo de decisão que a
// attention ajuda o modelo a tomar, olhando o contexto inteiro.)
//
// Num transformer de verdade, cada token gera três vetores aprendidos:
//   Q (query)  — "o que eu estou procurando?"
//   K (key)    — "o que eu ofereço / pelo que posso ser encontrado?"
//   V (value)  — "que informação eu entrego se for escolhido?"
// O peso de atenção de um token sobre outro vem da compatibilidade
// entre o Q de quem pergunta e o K de quem responde.
//
// Aqui simplificamos: usamos vetores pequenos escritos à mão e calculamos
// o score como produto escalar Q·K, depois aplicamos softmax para virar
// pesos que somam 1.

const tokens = ["gato", "subiu", "telhado", "porque", "ele", "estava", "quente"];

// Dimensões inventadas: [ser vivo, ação, lugar/objeto, qualidade]
const chaves = {
  gato:    [0.95, 0.10, 0.05, 0.10],
  subiu:   [0.10, 0.95, 0.10, 0.00],
  telhado: [0.05, 0.00, 0.95, 0.20],
  porque:  [0.00, 0.10, 0.00, 0.00],
  ele:     [0.60, 0.00, 0.40, 0.00],
  estava:  [0.10, 0.40, 0.00, 0.10],
  quente:  [0.00, 0.00, 0.10, 0.95],
};

// A query de "ele": ele procura um referente que seja ser vivo ou objeto.
// (valores amplificados para o softmax ficar legível neste brinquedo)
const queryEle = [2.70, 0.00, 2.10, 0.00];

function produtoEscalar(a, b) {
  return a.reduce((soma, valor, i) => soma + valor * b[i], 0);
}

// Softmax: transforma scores quaisquer em pesos positivos que somam 1.
// Scores maiores recebem peso desproporcionalmente maior (exponencial).
function softmax(scores) {
  const maximo = Math.max(...scores);
  const exponenciais = scores.map((s) => Math.exp(s - maximo));
  const soma = exponenciais.reduce((a, b) => a + b, 0);
  return exponenciais.map((e) => e / soma);
}

const scores = tokens.map((token) => produtoEscalar(queryEle, chaves[token]));
const pesos = softmax(scores);

console.log("=== Parte 2: attention de brinquedo ===\n");
console.log('Frase: "O gato subiu no telhado porque ele estava quente"');
console.log('Pergunta: em quais tokens "ele" foca para se resolver?\n');
tokens
  .map((token, i) => ({ token, peso: pesos[i] }))
  .sort((a, b) => b.peso - a.peso)
  .forEach(({ token, peso }) => {
    const barra = "#".repeat(Math.round(peso * 40));
    console.log(`  ${token.padEnd(10)} ${(peso * 100).toFixed(1).padStart(5)}%  ${barra}`);
  });

console.log(
  "\nLeitura: o foco se concentra nos candidatos a referente (gato e " +
    "telhado)\ne quase ignora palavras de ligação. Num modelo real, várias " +
    "'cabeças' de\nattention fazem isso em paralelo, cada uma capturando um " +
    "tipo de relação\n(sintaxe, referência, posição etc.), em dezenas de camadas.",
);
