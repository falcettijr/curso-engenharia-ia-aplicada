// Agente de brinquedo — Módulo 1, Aula 11 (panorama de agentes).
//
// Sem dependências e SEM LLM de verdade: o "cérebro" é uma função de
// regras (decidirProximaAcao) que olha o estado acumulado e escolhe a
// próxima ferramenta. Num agente real, quem faz esse papel é um modelo
// de linguagem; o esqueleto ao redor — loop, ferramentas, feedback,
// limite de passos, guardrails e log — é o mesmo que você vê aqui.
//
// Tarefa: corrigir um bug simulado ("desconto não é aplicado") usando
// ferramentas simuladas: rodar testes, buscar texto, ler arquivo e
// aplicar patch. Rode com: node agente-de-brinquedo.mjs

// ---------------------------------------------------------------------
// 1. O "mundo": um projeto simulado em memória.
//    As ferramentas leem e alteram este estado; o agente só enxerga o
//    que as ferramentas devolvem (feedback), nunca o estado direto.
// ---------------------------------------------------------------------
const projeto = {
  arquivos: {
    "src/precos.js":
      "export function calcularTotal(itens, desconto = 0) {\n" +
      "  const subtotal = itens.reduce((s, i) => s + i.preco, 0);\n" +
      "  return subtotal; // BUG: desconto ignorado\n" +
      "}",
  },
};

// ---------------------------------------------------------------------
// 2. Ferramentas simuladas: funções comuns, com entrada e saída claras.
//    É assim que um agente real enxerga o mundo: nome + argumentos ->
//    resultado em texto/JSON que volta para o contexto.
// ---------------------------------------------------------------------
const ferramentas = {
  rodarTestes() {
    const codigo = projeto.arquivos["src/precos.js"];
    const aplicaDesconto = codigo.includes("subtotal * (1 - desconto)");
    return aplicaDesconto
      ? { ok: true, detalhe: "3 testes passaram, 0 falharam" }
      : {
          ok: false,
          detalhe:
            "1 teste falhou: calcularTotal([{preco:100}], 0.1) " +
            "esperado 90, obtido 100",
        };
  },

  buscarTexto({ termo }) {
    const achados = [];
    for (const [caminho, conteudo] of Object.entries(projeto.arquivos)) {
      conteudo.split("\n").forEach((linha, i) => {
        if (linha.includes(termo)) achados.push(`${caminho}:${i + 1}`);
      });
    }
    return { ok: achados.length > 0, detalhe: achados.join(", ") || "nada encontrado" };
  },

  lerArquivo({ caminho }) {
    const conteudo = projeto.arquivos[caminho];
    return conteudo
      ? { ok: true, detalhe: conteudo }
      : { ok: false, detalhe: `arquivo não existe: ${caminho}` };
  },

  aplicarPatch({ caminho, de, para }) {
    const conteudo = projeto.arquivos[caminho];
    if (!conteudo || !conteudo.includes(de)) {
      return { ok: false, detalhe: "trecho a substituir não encontrado" };
    }
    projeto.arquivos[caminho] = conteudo.replace(de, para);
    return { ok: true, detalhe: `patch aplicado em ${caminho}` };
  },
};

// ---------------------------------------------------------------------
// 3. Guardrail: nem toda ação que o "cérebro" pede é executada.
//    Aqui, escrever só é permitido numa lista de arquivos aprovados.
//    Num agente real, guardrails também incluem pedir aprovação humana
//    antes de ações irreversíveis (deploy, apagar, enviar e-mail...).
// ---------------------------------------------------------------------
const ARQUIVOS_ESCRITA_PERMITIDA = new Set(["src/precos.js"]);

function executarComGuardrail(acao) {
  if (
    acao.ferramenta === "aplicarPatch" &&
    !ARQUIVOS_ESCRITA_PERMITIDA.has(acao.argumentos.caminho)
  ) {
    return {
      ok: false,
      detalhe: `BLOQUEADO pelo guardrail: escrita fora da lista permitida (${acao.argumentos.caminho})`,
    };
  }
  const ferramenta = ferramentas[acao.ferramenta];
  if (!ferramenta) {
    return { ok: false, detalhe: `ferramenta desconhecida: ${acao.ferramenta}` };
  }
  return ferramenta(acao.argumentos ?? {});
}

// ---------------------------------------------------------------------
// 4. O "cérebro" de brinquedo: regras sobre o estado acumulado.
//    Num agente real, esta função é uma chamada ao LLM com o objetivo,
//    o histórico de ações e os resultados das ferramentas no contexto;
//    o modelo devolve a próxima ação (ou "concluí"). Repare que a
//    decisão depende do FEEDBACK: sem o resultado dos testes, ele não
//    sabe se deve corrigir, verificar de novo ou encerrar.
// ---------------------------------------------------------------------
function decidirProximaAcao(estado) {
  if (estado.testesPassando) {
    return { tipo: "concluir", motivo: "testes passando; objetivo atingido" };
  }
  if (!estado.jaRodouTestes) {
    return {
      tipo: "agir",
      ferramenta: "rodarTestes",
      argumentos: {},
      motivo: "antes de mexer, reproduzir a falha",
    };
  }
  if (!estado.localizouCodigo) {
    return {
      tipo: "agir",
      ferramenta: "buscarTexto",
      argumentos: { termo: "calcularTotal" },
      motivo: "o teste falhou; localizar onde a função vive",
    };
  }
  if (!estado.leuArquivo) {
    return {
      tipo: "agir",
      ferramenta: "lerArquivo",
      argumentos: { caminho: "src/precos.js" },
      motivo: "ler o código antes de propor a correção",
    };
  }
  if (!estado.aplicouPatch) {
    return {
      tipo: "agir",
      ferramenta: "aplicarPatch",
      argumentos: {
        caminho: "src/precos.js",
        de: "return subtotal; // BUG: desconto ignorado",
        para: "return subtotal * (1 - desconto);",
      },
      motivo: "o desconto é recebido mas nunca usado; aplicar a correção",
    };
  }
  return {
    tipo: "agir",
    ferramenta: "rodarTestes",
    argumentos: {},
    motivo: "patch aplicado; verificar se a falha sumiu",
  };
}

// Como o feedback de cada ferramenta atualiza a "memória" do agente.
// Num agente real, isso é o histórico que volta para o contexto do LLM.
function registrarFeedback(estado, acao, resultado) {
  if (acao.ferramenta === "rodarTestes") {
    estado.jaRodouTestes = true;
    estado.testesPassando = resultado.ok;
  }
  if (acao.ferramenta === "buscarTexto" && resultado.ok) estado.localizouCodigo = true;
  if (acao.ferramenta === "lerArquivo" && resultado.ok) estado.leuArquivo = true;
  if (acao.ferramenta === "aplicarPatch" && resultado.ok) estado.aplicouPatch = true;
}

// ---------------------------------------------------------------------
// 5. O loop do agente: perceber -> raciocinar -> agir -> feedback,
//    repetindo até concluir OU estourar o limite de passos.
//    O limite é inegociável: sem ele, um agente confuso roda para
//    sempre, gastando tempo e dinheiro (runaway loop).
// ---------------------------------------------------------------------
function rodarAgente({ objetivo, limiteDePassos }) {
  console.log(`\n=== Objetivo: ${objetivo} (limite: ${limiteDePassos} passos) ===`);
  const estado = {
    jaRodouTestes: false,
    testesPassando: false,
    localizouCodigo: false,
    leuArquivo: false,
    aplicouPatch: false,
  };

  for (let passo = 1; passo <= limiteDePassos; passo++) {
    const decisao = decidirProximaAcao(estado); // raciocínio
    console.log(`\n[passo ${passo}] decisão: ${decisao.motivo}`);

    if (decisao.tipo === "concluir") {
      console.log(`[passo ${passo}] CONCLUÍDO em ${passo - 1} ações.`);
      return { concluido: true, passos: passo - 1 };
    }

    console.log(
      `[passo ${passo}] ação: ${decisao.ferramenta}(${JSON.stringify(decisao.argumentos)})`
    );
    const resultado = executarComGuardrail(decisao); // ação + guardrail
    console.log(
      `[passo ${passo}] feedback: ${resultado.ok ? "ok" : "FALHA"} — ${resultado.detalhe}`
    );
    registrarFeedback(estado, decisao, resultado); // percepção do resultado
  }

  console.log(`\nLIMITE DE PASSOS ATINGIDO (${limiteDePassos}): interrompendo e devolvendo o controle.`);
  return { concluido: false, passos: limiteDePassos };
}

// Execução normal: o agente resolve a tarefa em etapas.
rodarAgente({ objetivo: "corrigir o bug do desconto", limiteDePassos: 10 });

// Segunda execução com limite apertado, para ver o freio funcionando:
// mesmo objetivo, mas o loop é interrompido antes de concluir.
// (O projeto já foi corrigido acima, então restauramos o bug antes.)
projeto.arquivos["src/precos.js"] = projeto.arquivos["src/precos.js"].replace(
  "return subtotal * (1 - desconto);",
  "return subtotal; // BUG: desconto ignorado"
);
rodarAgente({ objetivo: "corrigir o bug do desconto (limite apertado)", limiteDePassos: 3 });
