// Aula 6 — Construtor e validador de prompts (Node.js, sem dependências).
//
// Ideia: um prompt bom não é um texto "mágico", é um conjunto de partes
// verificáveis — contexto, tarefa, restrições, formato de saída e,
// quando ajuda, exemplos (few-shot básico). Este arquivo monta o prompt
// a partir dessas partes e roda um checklist de qualidade sobre elas.
//
// Rode com: node construtor-prompts.mjs

// ---------------------------------------------------------------------------
// 1) Montar: partes -> texto final do prompt
// ---------------------------------------------------------------------------

const ROTULOS = {
  contexto: "Contexto",
  tarefa: "Tarefa",
  restricoes: "Restrições",
  formato: "Formato de saída",
  exemplos: "Exemplos",
};

export function montarPrompt(partes) {
  const secoes = [];
  for (const [chave, rotulo] of Object.entries(ROTULOS)) {
    const valor = partes[chave];
    if (valor == null) continue;
    const itens = Array.isArray(valor) ? valor : [valor];
    const limpos = itens.map((i) => String(i).trim()).filter(Boolean);
    if (limpos.length === 0) continue;
    // Lista vira bullets; texto único fica como parágrafo.
    const corpo =
      limpos.length > 1
        ? limpos.map((i) => `- ${i}`).join("\n")
        : limpos[0];
    secoes.push(`## ${rotulo}\n${corpo}`);
  }
  return secoes.join("\n\n");
}

// ---------------------------------------------------------------------------
// 2) Validar: checklist de qualidade sobre as partes
// ---------------------------------------------------------------------------
// Cada regra devolve { ok, dica }. A dica só aparece quando a regra falha:
// é o "o que falta" acionável, não uma nota vaga.

const VERBOS_DE_TAREFA =
  /^(escreva|crie|implemente|refatore|corrija|explique|resuma|liste|compare|analise|documente|gere|converta|traduza|revise|diagnostique|proponha)\b/i;

function textoDe(valor) {
  if (valor == null) return "";
  return (Array.isArray(valor) ? valor.join(" ") : String(valor)).trim();
}

export function validarPrompt(partes) {
  const contexto = textoDe(partes.contexto);
  const tarefa = textoDe(partes.tarefa);
  const restricoes = textoDe(partes.restricoes);
  const formato = textoDe(partes.formato);
  const exemplos = textoDe(partes.exemplos);
  const tudo = [contexto, tarefa, restricoes, formato, exemplos].join(" ");

  const regras = [
    {
      nome: "Contexto presente",
      ok: contexto.length >= 40,
      dica: "diga stack, arquivo/trecho envolvido e o que já existe (mín. ~40 caracteres úteis).",
    },
    {
      nome: "Tarefa começa com verbo de ação",
      ok: VERBOS_DE_TAREFA.test(tarefa),
      dica: "comece com um verbo claro: implemente, corrija, explique, documente...",
    },
    {
      nome: "Uma tarefa principal (sem 'e também')",
      ok: tarefa.length > 0 && !/\be também\b|\balém disso\b/i.test(tarefa),
      dica: "quebre pedidos empilhados em prompts separados ou em passos numerados.",
    },
    {
      nome: "Restrições explícitas",
      ok: restricoes.length >= 20,
      dica: "diga o que NÃO fazer: sem dependências novas, sem mudar a API pública, etc.",
    },
    {
      nome: "Formato de saída definido",
      ok: formato.length >= 15,
      dica: "defina a forma da resposta: só código, tabela, JSON, lista de passos...",
    },
    {
      nome: "Exemplo (few-shot) quando há padrão a seguir",
      ok: exemplos.length >= 20,
      dica: "se a saída segue um padrão seu, mostre 1–3 exemplos de entrada → saída.",
    },
    {
      nome: "Sem placeholders esquecidos",
      ok: !/\{\{.*?\}\}|\bTODO\b|\bXXX\b|\[\.\.\.\]/.test(tudo),
      dica: "troque {{...}}, TODO e [...] pelos valores reais antes de enviar.",
    },
    {
      nome: "Pede verificação ou casos de teste",
      ok: /teste|verifique|confira|caso de borda|edge case/i.test(tudo),
      dica: "peça testes/casos de borda — é o que permite conferir a resposta.",
    },
    {
      nome: "Tamanho sob controle (não é um despejo)",
      ok: tudo.length > 0 && tudo.length <= 4000,
      dica: "prompt gigante dilui o pedido; corte o que não muda a resposta.",
    },
  ];

  const aprovadas = regras.filter((r) => r.ok).length;
  return {
    regras,
    aprovadas,
    total: regras.length,
    nota: Math.round((aprovadas / regras.length) * 100),
  };
}

function imprimirRelatorio(titulo, partes) {
  const { regras, aprovadas, total, nota } = validarPrompt(partes);
  console.log(`\n=== ${titulo} ===`);
  for (const r of regras) {
    console.log(`${r.ok ? "✓" : "✗"} ${r.nome}${r.ok ? "" : ` — ${r.dica}`}`);
  }
  console.log(`Checklist: ${aprovadas}/${total} itens · nota ${nota}/100`);
  return nota;
}

// ---------------------------------------------------------------------------
// 3) Demonstração: o mesmo pedido, fraco e bem feito
// ---------------------------------------------------------------------------

const promptFraco = {
  tarefa: "faz uma função de validar cpf aí e também um formulário",
};

const promptForte = {
  contexto:
    "Projeto Node.js 20, JavaScript puro (ES modules), sem framework. " +
    "Já existe src/validadores.js com funções puras exportadas no mesmo estilo.",
  tarefa:
    "Implemente a função validarCpf(cpf) que recebe uma string e retorna " +
    "true apenas para CPFs com dígitos verificadores válidos.",
  restricoes: [
    "Sem dependências novas e sem mudar as funções existentes do arquivo.",
    "Aceite entrada com ou sem pontuação (000.000.000-00 ou só dígitos).",
    "Rejeite sequências repetidas como 111.111.111-11.",
  ],
  formato:
    "Responda só com o código da função e, abaixo, uma lista curta dos " +
    "casos de teste que você usaria para verificar a implementação.",
  exemplos: [
    'validarCpf("529.982.247-25") → true',
    'validarCpf("111.111.111-11") → false',
    'validarCpf("123") → false',
  ],
};

console.log("PROMPT FRACO (como texto):");
console.log(montarPrompt(promptFraco));
imprimirRelatorio("Checklist do prompt fraco", promptFraco);

console.log("\n----------------------------------------\n");
console.log("PROMPT BEM FEITO (montado a partir das partes):\n");
console.log(montarPrompt(promptForte));
imprimirRelatorio("Checklist do prompt bem feito", promptForte);

console.log(
  "\nLeitura: a nota não mede 'beleza' do texto — mede quantas decisões " +
    "você tomou antes de pedir, em vez de deixar o modelo adivinhar.",
);
