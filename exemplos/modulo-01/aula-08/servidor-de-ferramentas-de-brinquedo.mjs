// Exemplo — Módulo 1, Aula 8: MCP e automação no dia a dia (panorama)
//
// ⚠️ SIMULAÇÃO DIDÁTICA — isto NÃO é MCP de verdade.
// Não há protocolo, transporte, host, cliente MCP, JSON-RPC nem rede aqui.
// O arquivo só imita, em miniatura e dentro de um único processo, três ideias
// que um servidor MCP real também tem:
//   1. um REGISTRO de ferramentas (tools), cada uma com nome, descrição e
//      um schema dos argumentos aceitos;
//   2. uma CHAMADA validada contra esse schema antes de executar qualquer coisa;
//   3. um LOG de cada chamada (aceita ou recusada), para auditoria.
// Construir um servidor MCP de verdade é o Módulo 3 inteiro do curso.
//
// Sem dependências: basta Node.js. Rode com:
//   node servidor-de-ferramentas-de-brinquedo.mjs

// ---------------------------------------------------------------------------
// 1. A "base de conhecimento" de brinquedo (num servidor real, isto seria uma
//    API, um banco de dados, arquivos, um site etc.)
// ---------------------------------------------------------------------------

const DOCUMENTACAO_FICTICIA = [
  { titulo: "Autenticação", trecho: "Use tokens de curta duração e nunca exponha segredos no front-end." },
  { titulo: "Paginação", trecho: "Listagens aceitam limite e deslocamento; o limite máximo é definido pela API." },
  { titulo: "Erros", trecho: "Erros de validação retornam a lista de campos inválidos e o motivo de cada um." },
  { titulo: "Testes", trecho: "Cubra caminho feliz, entrada inválida e caso de borda em cada função pública." },
];

// ---------------------------------------------------------------------------
// 2. O registro de ferramentas: nome + descrição + schema + implementação.
//    Repare que a descrição é escrita para quem vai DECIDIR usar a ferramenta
//    (num cenário real, o modelo): ela diz o que faz e quando usar.
// ---------------------------------------------------------------------------

const registro = new Map();

function registrarFerramenta({ nome, descricao, schema, executar }) {
  if (registro.has(nome)) throw new Error(`ferramenta duplicada: ${nome}`);
  registro.set(nome, { nome, descricao, schema, executar });
}

registrarFerramenta({
  nome: "buscar_na_documentacao",
  descricao: "Busca trechos da documentação interna por termo. Use antes de responder sobre regras do sistema.",
  schema: {
    type: "object",
    properties: {
      termo: { type: "string", minLength: 2 },
      limite: { type: "integer", minimum: 1, maximum: 5 },
    },
    required: ["termo"],
    additionalProperties: false,
  },
  executar({ termo, limite = 3 }) {
    const busca = termo.toLowerCase();
    return DOCUMENTACAO_FICTICIA
      .filter((doc) => `${doc.titulo} ${doc.trecho}`.toLowerCase().includes(busca))
      .slice(0, limite);
  },
});

registrarFerramenta({
  nome: "sugerir_casos_de_teste",
  descricao: "Sugere casos de teste (caminho feliz, inválido e borda) para uma função nomeada.",
  schema: {
    type: "object",
    properties: {
      funcao: { type: "string", minLength: 1 },
      quantidade: { type: "integer", minimum: 1, maximum: 10 },
    },
    required: ["funcao", "quantidade"],
    additionalProperties: false,
  },
  executar({ funcao, quantidade }) {
    const modelos = [
      `${funcao}: entrada válida típica retorna o resultado esperado`,
      `${funcao}: entrada inválida é recusada com erro claro`,
      `${funcao}: caso de borda (vazio, zero ou limite) não quebra`,
      `${funcao}: chamada repetida produz o mesmo resultado (idempotência)`,
    ];
    return modelos.slice(0, quantidade);
  },
});

registrarFerramenta({
  nome: "resumir_texto",
  descricao: "Resume um texto cortando para um número máximo de palavras. Use para encolher saídas longas.",
  schema: {
    type: "object",
    properties: {
      texto: { type: "string", minLength: 1 },
      maxPalavras: { type: "integer", minimum: 1, maximum: 50 },
    },
    required: ["texto", "maxPalavras"],
    additionalProperties: false,
  },
  executar({ texto, maxPalavras }) {
    const palavras = texto.trim().split(/\s+/);
    return palavras.length <= maxPalavras
      ? texto
      : `${palavras.slice(0, maxPalavras).join(" ")}…`;
  },
});

// ---------------------------------------------------------------------------
// 3. Validação mínima de schema (subconjunto de JSON Schema, só para a aula):
//    tipo, obrigatórios, propriedades extras, tamanho e faixa numérica.
//    Num sistema real, use um validador de JSON Schema de verdade — e valide
//    SEMPRE no lado que executa, nunca confiando em quem chamou.
// ---------------------------------------------------------------------------

function validarArgumentos(schema, argumentos) {
  const erros = [];
  if (typeof argumentos !== "object" || argumentos === null || Array.isArray(argumentos)) {
    return ["argumentos devem ser um objeto"];
  }
  for (const campo of schema.required ?? []) {
    if (!(campo in argumentos)) erros.push(`falta o campo obrigatório "${campo}"`);
  }
  for (const [campo, valor] of Object.entries(argumentos)) {
    const regra = schema.properties?.[campo];
    if (!regra) {
      if (schema.additionalProperties === false) erros.push(`campo não previsto: "${campo}"`);
      continue;
    }
    if (regra.type === "string") {
      if (typeof valor !== "string") erros.push(`"${campo}" deve ser string`);
      else if (regra.minLength && valor.length < regra.minLength)
        erros.push(`"${campo}" deve ter ao menos ${regra.minLength} caracteres`);
    }
    if (regra.type === "integer") {
      if (!Number.isInteger(valor)) erros.push(`"${campo}" deve ser um inteiro`);
      else {
        if (regra.minimum !== undefined && valor < regra.minimum)
          erros.push(`"${campo}" deve ser >= ${regra.minimum}`);
        if (regra.maximum !== undefined && valor > regra.maximum)
          erros.push(`"${campo}" deve ser <= ${regra.maximum}`);
      }
    }
    if (regra.type === "boolean" && typeof valor !== "boolean") {
      erros.push(`"${campo}" deve ser boolean`);
    }
  }
  return erros;
}

// ---------------------------------------------------------------------------
// 4. A "chamada": descobre a ferramenta, valida, executa e registra no log.
//    Toda chamada — aceita ou recusada — deixa rastro. É esse rastro que
//    permite auditar depois o que a automação fez (e o que tentou fazer).
// ---------------------------------------------------------------------------

let sequenciaDoLog = 0;

function listarFerramentas() {
  return [...registro.values()].map(({ nome, descricao, schema }) => ({ nome, descricao, schema }));
}

function chamarFerramenta(nome, argumentos) {
  sequenciaDoLog += 1;
  const ferramenta = registro.get(nome);

  if (!ferramenta) {
    console.log(`[log #${sequenciaDoLog}] tool=${nome} status=recusada motivo=ferramenta-desconhecida`);
    return { ok: false, erro: `ferramenta desconhecida: ${nome}` };
  }

  const erros = validarArgumentos(ferramenta.schema, argumentos);
  if (erros.length > 0) {
    console.log(`[log #${sequenciaDoLog}] tool=${nome} status=recusada motivo=argumentos-invalidos`);
    return { ok: false, erro: erros.join("; ") };
  }

  const resultado = ferramenta.executar(argumentos);
  console.log(`[log #${sequenciaDoLog}] tool=${nome} status=ok argumentos=${JSON.stringify(argumentos)}`);
  return { ok: true, resultado };
}

// ---------------------------------------------------------------------------
// 5. Demonstração: descoberta, chamadas válidas e chamadas recusadas.
//    Num cenário real, quem monta essas chamadas é a aplicação com o modelo,
//    a partir do pedido do usuário — aqui chamamos à mão para enxergar a
//    mecânica sem nenhuma "mágica" no meio.
// ---------------------------------------------------------------------------

console.log("== Ferramentas registradas (descoberta) ==");
for (const ferramenta of listarFerramentas()) {
  console.log(`- ${ferramenta.nome}: ${ferramenta.descricao}`);
  console.log(`  schema: ${JSON.stringify(ferramenta.schema)}`);
}

console.log("\n== Chamadas ==");

console.log("\n1) Busca válida na documentação:");
console.log(JSON.stringify(chamarFerramenta("buscar_na_documentacao", { termo: "tokens" }), null, 2));

console.log("\n2) Sugestão de casos de teste válida:");
console.log(JSON.stringify(
  chamarFerramenta("sugerir_casos_de_teste", { funcao: "calcularFrete", quantidade: 3 }), null, 2));

console.log("\n3) Resumo válido:");
console.log(JSON.stringify(chamarFerramenta("resumir_texto", {
  texto: "Automação boa registra cada passo, valida cada entrada e pede aprovação antes de agir no mundo real.",
  maxPalavras: 5,
}), null, 2));

console.log("\n4) Chamada recusada — falta campo obrigatório:");
console.log(JSON.stringify(chamarFerramenta("sugerir_casos_de_teste", { funcao: "calcularFrete" }), null, 2));

console.log("\n5) Chamada recusada — tipo errado e campo não previsto:");
console.log(JSON.stringify(
  chamarFerramenta("buscar_na_documentacao", { termo: "erros", limite: "muitos", apagarTudo: true }), null, 2));

console.log("\n6) Chamada recusada — ferramenta que não existe:");
console.log(JSON.stringify(chamarFerramenta("apagar_banco_de_dados", {}), null, 2));

console.log("\nFim da simulação. Lembrete: isto imita as ideias (registro, schema,");
console.log("validação e log); o protocolo MCP de verdade é o Módulo 3.");
