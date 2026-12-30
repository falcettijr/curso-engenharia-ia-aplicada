// RAG de brinquedo — Módulo 1, Aula 9
// Sem dependências e sem LLM: documentos fictícios -> chunking ->
// vetores TF-IDF -> busca por similaridade de cosseno -> resposta
// extrativa montada com os trechos citados.
//
// Limite proposital: TF-IDF é busca LEXICAL (palavras em comum),
// não semântica. Num RAG real, um modelo de embeddings gera os
// vetores e um LLM escreve a resposta a partir dos trechos.

const documentos = [
  {
    id: "politica-reembolso",
    titulo: "Política de reembolso (fictícia)",
    texto: `O cliente pode pedir reembolso em até 30 dias após a compra, desde que o produto não tenha sido usado. O pedido de reembolso é feito na página do pedido, no botão Solicitar devolução.

Depois que o produto devolvido chega ao centro de distribuição, a análise leva até 5 dias úteis. Se aprovado, o valor volta para o mesmo meio de pagamento usado na compra.

Produtos digitais já acessados não têm reembolso, exceto quando há defeito comprovado no arquivo entregue. Nesse caso, o suporte abre um chamado e avalia a troca ou a devolução do valor.`,
  },
  {
    id: "entrega-e-frete",
    titulo: "Entrega e frete (fictício)",
    texto: `O prazo de entrega padrão é de 3 a 7 dias úteis, contados a partir da confirmação do pagamento. O código de rastreio é enviado por e-mail quando o pedido sai para transporte.

O frete é gratuito em compras acima de 199 reais para a região Sudeste. Para as demais regiões, o valor do frete aparece no carrinho antes da confirmação do pedido.

Se o endereço de entrega estiver errado, o cliente deve falar com o suporte antes do envio. Depois que o pedido sai para transporte, não é possível trocar o endereço.`,
  },
  {
    id: "conta-e-senha",
    titulo: "Conta e senha (fictício)",
    texto: `Para recuperar a senha, use o link Esqueci minha senha na tela de login. Enviamos um e-mail com um link de redefinição válido por 1 hora.

A senha precisa ter pelo menos 10 caracteres, com letras e números. Nunca compartilhe sua senha com o suporte: nenhum atendente pede a senha do cliente.

Se o e-mail de recuperação não chegar, confira a caixa de spam e confirme se o endereço cadastrado é o mesmo usado na compra.`,
  },
  {
    id: "garantia-e-suporte",
    titulo: "Garantia e suporte (fictício)",
    texto: `Todos os produtos têm garantia de 12 meses contra defeitos de fabricação. A garantia não cobre danos por queda, água ou mau uso.

O suporte atende de segunda a sexta, das 9h às 18h, pelo chat do site e por e-mail. Fora desse horário, o cliente pode abrir um chamado que será respondido no próximo dia útil.

Para acionar a garantia, tenha em mãos o número do pedido e uma foto do defeito. O suporte informa o endereço de envio para análise técnica.`,
  },
];

// ---------- 1. Chunking: um parágrafo por chunk (simples e legível) ----------
// Num projeto real, o tamanho do chunk é uma decisão com trade-off:
// pequeno demais perde contexto; grande demais dilui o assunto e
// desperdiça janela de contexto. Aqui, parágrafos já são unidades
// naturais de assunto, então cada um vira um chunk com metadados.
function dividirEmChunks(documentos) {
  const chunks = [];
  for (const doc of documentos) {
    const paragrafos = doc.texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    paragrafos.forEach((texto, indice) => {
      chunks.push({
        fonte: doc.id,
        titulo: doc.titulo,
        indice: indice + 1,
        texto,
      });
    });
  }
  return chunks;
}

// ---------- 2. "Embeddings" de brinquedo: vetores TF-IDF ----------
const STOPWORDS = new Set(
  "a o e de do da dos das em no na nos nas um uma uns umas que para por pelo pela com sem se ao aos à às é são foi ser como mais meu minha seu sua já ou".split(" "),
);

function tokenizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // remove acentos: "reembolso" casa com "reembolso"
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));
}

function construirIndice(chunks) {
  const tokensPorChunk = chunks.map((c) => tokenizar(c.texto));
  const vocabulario = [...new Set(tokensPorChunk.flat())].sort();

  // IDF: palavra que aparece em muitos chunks discrimina pouco.
  const idf = new Map();
  for (const termo of vocabulario) {
    const df = tokensPorChunk.filter((tokens) => tokens.includes(termo)).length;
    idf.set(termo, Math.log((1 + chunks.length) / (1 + df)) + 1);
  }

  const vetorizar = (texto) => {
    const tokens = tokenizar(texto);
    const frequencia = new Map();
    for (const t of tokens) frequencia.set(t, (frequencia.get(t) ?? 0) + 1);
    return vocabulario.map((termo) => {
      const tf = (frequencia.get(termo) ?? 0) / Math.max(tokens.length, 1);
      return tf * (idf.get(termo) ?? 0);
    });
  };

  return {
    vocabulario,
    vetorizar,
    vetores: chunks.map((c) => vetorizar(c.texto)),
  };
}

// ---------- 3. Busca por similaridade de cosseno (Aula 2) ----------
function similaridadeCosseno(a, b) {
  let produto = 0, normaA = 0, normaB = 0;
  for (let i = 0; i < a.length; i++) {
    produto += a[i] * b[i];
    normaA += a[i] ** 2;
    normaB += b[i] ** 2;
  }
  if (normaA === 0 || normaB === 0) return 0;
  return produto / (Math.sqrt(normaA) * Math.sqrt(normaB));
}

function buscar(pergunta, chunks, indice, topK = 3) {
  const vetorPergunta = indice.vetorizar(pergunta);
  return chunks
    .map((chunk, i) => ({ chunk, score: similaridadeCosseno(vetorPergunta, indice.vetores[i]) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

// ---------- 4. Resposta montada com fontes (extrativa, sem LLM) ----------
// Num RAG real, estes trechos iriam no prompt e o LLM redigiria a
// resposta citando as fontes. Aqui a "geração" é extrativa: devolvemos
// os trechos recuperados, para você conferir a recuperação sem
// depender de nenhum modelo. Sem trecho relevante, a resposta honesta
// é dizer que não encontrou — nunca inventar.
const LIMIAR = 0.05;

function responder(pergunta, chunks, indice) {
  const resultados = buscar(pergunta, chunks, indice, 3).filter((r) => r.score >= LIMIAR);
  console.log(`\nPergunta: ${pergunta}`);
  if (resultados.length === 0) {
    console.log("Resposta: não encontrei essa informação nos documentos indexados.");
    return;
  }
  console.log("Trechos recuperados (top-k):");
  for (const { chunk, score } of resultados) {
    console.log(`  [${chunk.fonte}#${chunk.indice}] score=${score.toFixed(3)} — ${chunk.texto}`);
  }
  const melhor = resultados[0].chunk;
  console.log(
    `Resposta (extrativa): segundo ${melhor.titulo} [${melhor.fonte}#${melhor.indice}]: ${melhor.texto}`,
  );
}

// ---------- Pipeline completo ----------
const chunks = dividirEmChunks(documentos);
const indice = construirIndice(chunks);
console.log(
  `Indexação: ${documentos.length} documentos -> ${chunks.length} chunks, ` +
    `vocabulário de ${indice.vocabulario.length} termos (dimensões do vetor TF-IDF).`,
);

const perguntaDaLinhaDeComando = process.argv.slice(2).join(" ").trim();
if (perguntaDaLinhaDeComando) {
  responder(perguntaDaLinhaDeComando, chunks, indice);
} else {
  // Perguntas de teste: duas dentro do acervo, uma fora dele.
  responder("Em quantos dias posso pedir reembolso da compra?", chunks, indice);
  responder("Esqueci minha senha, como recupero o acesso à conta?", chunks, indice);
  responder("Qual é a capital da França?", chunks, indice);
  // Experimento do limite lexical: paráfrase sem palavras em comum.
  responder("Quero meu dinheiro de volta, como faço?", chunks, indice);
}
