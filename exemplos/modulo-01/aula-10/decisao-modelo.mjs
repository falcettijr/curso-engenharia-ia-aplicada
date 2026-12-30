// Aula 10 — Framework de decisão: modelo fechado, aberto hospedado ou local
// Node.js, sem dependências. Rode: node decisao-modelo.mjs
//
// IMPORTANTE: as notas 1–5 abaixo são ILUSTRATIVAS e genéricas (tendências
// típicas de cada arranjo), não medições de nenhum modelo real. Num projeto
// de verdade, substitua cada nota por evidência sua: avaliação com os seus
// dados, preço consultado na data [VERIFICAR], latência medida, licença lida.
// O que este exemplo ensina é o MÉTODO: critérios explícitos, pesos por
// cenário, vetos (restrições duras) antes da soma, e justificativa auditável.

// Critérios: nota alta = melhor para quem decide.
// - qualidade: capacidade na SUA tarefa (meça com eval próprio, não ranking)
// - custoPrevisivel: custo total previsível na sua escala (não só preço/token)
// - latencia: tempo de resposta percebido (inclui rede, fila, hardware)
// - privacidade: controle sobre onde os dados vão e ficam
// - controle: liberdade para ajustar, versionar, auditar e trocar de fornecedor
// - facilidade: velocidade para colocar no ar e operar (nota alta = menos esforço)
const OPCOES = {
  "API proprietária (fechado)": {
    qualidade: 5, custoPrevisivel: 2, latencia: 4,
    privacidade: 2, controle: 2, facilidade: 5,
  },
  "Pesos abertos hospedados (GPU própria/nuvem)": {
    qualidade: 4, custoPrevisivel: 4, latencia: 4,
    privacidade: 4, controle: 5, facilidade: 2,
  },
  "Pesos abertos locais (dispositivo/servidor local)": {
    qualidade: 3, custoPrevisivel: 4, latencia: 2,
    privacidade: 5, controle: 5, facilidade: 2,
  },
};

const CRITERIOS = Object.keys(Object.values(OPCOES)[0]);

// Cenários: pesos 0–5 dizem o que importa NAQUELE contexto (0 = irrelevante).
// "vetos" são restrições duras: opção vetada sai antes da pontuação —
// média ponderada não pode "compensar" uma proibição legal ou física.
const CENARIOS = [
  {
    nome: "Startup validando produto (time pequeno, sem dados sensíveis)",
    pesos: { qualidade: 5, custoPrevisivel: 2, latencia: 3, privacidade: 1, controle: 1, facilidade: 5 },
    vetos: {},
  },
  {
    nome: "Clínica resumindo prontuários (dado não pode sair da rede interna)",
    pesos: { qualidade: 4, custoPrevisivel: 2, latencia: 2, privacidade: 5, controle: 4, facilidade: 2 },
    vetos: { "API proprietária (fechado)": "dado sensível não pode sair da infraestrutura" },
  },
  {
    nome: "Produto com alto volume de tarefas simples (classificar, extrair)",
    pesos: { qualidade: 3, custoPrevisivel: 5, latencia: 4, privacidade: 2, controle: 3, facilidade: 3 },
    vetos: {},
  },
  {
    nome: "Assistente de campo sem internet confiável (offline)",
    pesos: { qualidade: 3, custoPrevisivel: 3, latencia: 4, privacidade: 3, controle: 3, facilidade: 3 },
    vetos: {
      "API proprietária (fechado)": "exige internet",
      "Pesos abertos hospedados (GPU própria/nuvem)": "exige rede até o servidor",
    },
  },
  {
    nome: "Empresa regulada que precisa auditar e congelar a versão do modelo",
    pesos: { qualidade: 4, custoPrevisivel: 2, latencia: 2, privacidade: 5, controle: 5, facilidade: 1 },
    vetos: {},
  },
];

function pontuar(opcao, pesos) {
  let soma = 0, pesoTotal = 0;
  const contribuicoes = [];
  for (const criterio of CRITERIOS) {
    const peso = pesos[criterio] ?? 0;
    const pontos = OPCOES[opcao][criterio] * peso;
    soma += pontos;
    pesoTotal += peso;
    contribuicoes.push({ criterio, peso, nota: OPCOES[opcao][criterio], pontos });
  }
  // Normaliza para a escala 1–5 (média ponderada das notas).
  return { total: pesoTotal ? soma / pesoTotal : 0, contribuicoes };
}

function avaliarCenario(cenario) {
  console.log(`\n=== ${cenario.nome} ===`);
  const resultados = [];
  for (const opcao of Object.keys(OPCOES)) {
    if (cenario.vetos[opcao]) {
      console.log(`  ✗ ${opcao} — VETADA: ${cenario.vetos[opcao]}`);
      continue;
    }
    const { total, contribuicoes } = pontuar(opcao, cenario.pesos);
    resultados.push({ opcao, total, contribuicoes });
    console.log(`  ${total.toFixed(2)}  ${opcao}`);
  }
  resultados.sort((a, b) => b.total - a.total);
  const vencedora = resultados[0];
  const segunda = resultados[1];

  console.log(`  → Recomendação: ${vencedora.opcao} (${vencedora.total.toFixed(2)}/5)`);
  if (segunda) {
    // Justificativa auditável: onde a vencedora ganha da segunda colocada.
    const ganhos = vencedora.contribuicoes
      .map((c, i) => ({ criterio: c.criterio, diferenca: c.pontos - segunda.contribuicoes[i].pontos }))
      .filter((g) => g.diferenca > 0)
      .sort((a, b) => b.diferenca - a.diferenca)
      .slice(0, 3)
      .map((g) => `${g.criterio} (+${g.diferenca})`);
    const perdas = vencedora.contribuicoes
      .map((c, i) => ({ criterio: c.criterio, diferenca: c.pontos - segunda.contribuicoes[i].pontos }))
      .filter((g) => g.diferenca < 0)
      .sort((a, b) => a.diferenca - b.diferenca)
      .slice(0, 2)
      .map((g) => `${g.criterio} (${g.diferenca})`);
    console.log(`    Ganha de "${segunda.opcao}" em: ${ganhos.join(", ") || "nada (empate técnico)"}.`);
    if (perdas.length) console.log(`    Perde em: ${perdas.join(", ")} — aceite consciente ou mitigue.`);
    const margem = vencedora.total - segunda.total;
    if (margem < 0.3) {
      console.log(`    Margem estreita (${margem.toFixed(2)}): trate como empate e decida por um protótipo medido, não pela planilha.`);
    }
  }
  return vencedora.opcao;
}

console.log("Framework de decisão — notas ilustrativas, método real.");
console.log("Critérios (1–5, maior = melhor):", CRITERIOS.join(", "));
for (const cenario of CENARIOS) avaliarCenario(cenario);

console.log("\nLição: não existe opção vencedora universal — existe peso certo");
console.log("para o cenário, veto respeitado e nota substituída por medição sua.");
