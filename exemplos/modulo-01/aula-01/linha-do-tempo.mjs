// Linha do tempo da IA — Aula 1 do Módulo 1
// Como rodar (sem dependências, só Node.js):
//   node linha-do-tempo.mjs
//   node linha-do-tempo.mjs --era "Deep Learning"
//   node linha-do-tempo.mjs --desde 2000
//
// A ideia didática: os marcos são DADOS estruturados (um array de objetos),
// não texto solto. É assim que você vai tratar quase tudo neste curso:
// separar dado de apresentação e escrever funções puras sobre esse dado.

// Cada marco tem: ano, título, era (a fase histórica) e um resumo de 1 frase.
const marcos = [
  { ano: 1950, era: "Fundamentos", titulo: "Teste de Turing", resumo: "Alan Turing propõe julgar inteligência pelo comportamento em conversa, não por definição filosófica." },
  { ano: 1956, era: "IA simbólica", titulo: "Conferência de Dartmouth", resumo: "Nasce o nome 'inteligência artificial' e o programa de pesquisa que dominaria as primeiras décadas." },
  { ano: 1958, era: "IA simbólica", titulo: "Perceptron", resumo: "Frank Rosenblatt apresenta uma rede simples que aprende pesos a partir de exemplos." },
  { ano: 1969, era: "IA simbólica", titulo: "Limites do perceptron", resumo: "Minsky e Papert mostram o que perceptrons de uma camada não conseguem representar; o financiamento esfria." },
  { ano: 1980, era: "Sistemas especialistas", titulo: "Sistemas especialistas comerciais", resumo: "Regras escritas por especialistas viram produto (ex.: XCON na indústria); depois, manutenção vira gargalo." },
  { ano: 1997, era: "ML estatístico", titulo: "Deep Blue vence Kasparov", resumo: "Busca + heurísticas + hardware especializado vencem o campeão mundial de xadrez." },
  { ano: 2006, era: "Deep Learning", titulo: "Renascimento das redes profundas", resumo: "Treinamento camada a camada reacende o interesse por redes neurais profundas." },
  { ano: 2012, era: "Deep Learning", titulo: "AlexNet no ImageNet", resumo: "Rede convolucional profunda em GPU reduz drasticamente o erro em classificação de imagens." },
  { ano: 2017, era: "Transformers", titulo: "Attention Is All You Need", resumo: "O artigo dos transformers troca recorrência por atenção, base dos LLMs atuais." },
  { ano: 2018, era: "Transformers", titulo: "BERT e GPT-1", resumo: "Pré-treino em texto em larga escala + ajuste fino vira o padrão para linguagem." },
  { ano: 2020, era: "Era dos LLMs", titulo: "GPT-3", resumo: "Modelo grande o bastante para executar tarefas só a partir de instruções e exemplos no prompt." },
  { ano: 2022, era: "Era dos LLMs", titulo: "ChatGPT", resumo: "Interface conversacional leva LLMs ao público geral e ao fluxo de trabalho do desenvolvedor." },
  { ano: 2023, era: "Era dos LLMs", titulo: "Modelos multimodais e ferramentas", resumo: "Modelos passam a combinar texto, imagem e chamada de funções/ferramentas em produtos." },
  { ano: 2024, era: "Agentes", titulo: "Agentes e protocolos de ferramentas", resumo: "Assistentes que planejam, chamam ferramentas e iteram ganham protocolos abertos de integração." },
];

// Função pura: filtra marcos por era (comparação sem diferenciar maiúsculas).
export function filtrarPorEra(lista, era) {
  return lista.filter((m) => m.era.toLowerCase() === era.toLowerCase());
}

// Função pura: devolve os intervalos (em anos) entre marcos consecutivos.
// Útil para enxergar os "invernos": trechos longos sem marco relevante.
export function intervalos(lista) {
  const ordenados = [...lista].sort((a, b) => a.ano - b.ano);
  const resultado = [];
  for (let i = 1; i < ordenados.length; i++) {
    resultado.push({
      de: ordenados[i - 1].titulo,
      ate: ordenados[i].titulo,
      anos: ordenados[i].ano - ordenados[i - 1].ano,
    });
  }
  return resultado;
}

function imprimir(lista) {
  for (const m of lista) {
    console.log(`${m.ano}  [${m.era}]  ${m.titulo}`);
    console.log(`      ${m.resumo}`);
  }
}

// --- Programa principal ---------------------------------------------------
// Lê argumentos simples: --era "Nome da Era"  ou  --desde 2000
const args = process.argv.slice(2);
const idxEra = args.indexOf("--era");
const idxDesde = args.indexOf("--desde");

let selecionados = marcos;
if (idxEra >= 0 && args[idxEra + 1]) {
  selecionados = filtrarPorEra(marcos, args[idxEra + 1]);
} else if (idxDesde >= 0 && args[idxDesde + 1]) {
  const desde = Number(args[idxDesde + 1]);
  selecionados = marcos.filter((m) => m.ano >= desde);
}

console.log("=== Linha do tempo da IA ===\n");
if (selecionados.length === 0) {
  console.log("Nenhum marco encontrado para esse filtro.");
  console.log("Eras disponíveis:", [...new Set(marcos.map((m) => m.era))].join(", "));
} else {
  imprimir(selecionados);
}

console.log("\n=== Maiores intervalos entre marcos (candidatos a 'inverno') ===");
const maiores = intervalos(marcos).sort((a, b) => b.anos - a.anos).slice(0, 3);
for (const i of maiores) {
  console.log(`${i.anos} anos: ${i.de} -> ${i.ate}`);
}

console.log(`\nTotal de marcos: ${marcos.length} | exibidos: ${selecionados.length}`);
console.log(`Amplitude: ${marcos[0].ano} a ${marcos[marcos.length - 1].ano} (${marcos[marcos.length - 1].ano - marcos[0].ano} anos)`);
