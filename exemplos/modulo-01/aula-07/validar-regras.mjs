#!/usr/bin/env node
// Validador de arquivo de regras de projeto para IA — Aula 7.
// Node.js sem dependências. Uso:
//   node validar-regras.mjs [caminho-do-arquivo.md]
// Sem argumento, valida o regras-ia-exemplo.md ao lado deste script.
//
// Erro  (reprova, saída 1): seção obrigatória ausente, possível segredo,
//                           arquivo sem título ou sem nenhuma regra.
// Aviso (não reprova):      regra vaga, regra longa demais, seção com
//                           poucas regras, placeholder não preenchido.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SECOES_OBRIGATORIAS = [
  "Contexto do projeto",
  "Stack e comandos",
  "Convenções de código",
  "Segurança",
  "Fluxo de trabalho",
  "Proibições",
];
const TERMOS_VAGOS = /\b(código limpo|boas práticas|seja cuidadoso|capriche|qualidade)\b/i;
const PADRAO_SEGREDO =
  /(api[_-]?key|senha|password|token|secret|chave)\s*[:=]\s*["']?[A-Za-z0-9_\-./+]{8,}/i;
const TAMANHO_MAX_REGRA = 220;

const caminho =
  process.argv[2] ??
  join(dirname(fileURLToPath(import.meta.url)), "regras-ia-exemplo.md");

let texto;
try {
  texto = readFileSync(caminho, "utf8");
} catch {
  console.error(`Erro: não consegui ler "${caminho}".`);
  process.exit(1);
}

const erros = [];
const avisos = [];
const secoes = new Map(); // nome da seção -> lista de regras
let secaoAtual = null;
let temTitulo = false;
let dentroDeComentario = false;

const linhas = texto.split("\n");
linhas.forEach((linhaBruta, indice) => {
  const numero = indice + 1;
  let linha = linhaBruta;

  // Ignora comentários HTML (explicações para humanos, não para a IA).
  if (dentroDeComentario) {
    if (linha.includes("-->")) {
      linha = linha.slice(linha.indexOf("-->") + 3);
      dentroDeComentario = false;
    } else return;
  }
  linha = linha.replace(/<!--[\s\S]*?-->/g, "");
  if (linha.includes("<!--")) {
    linha = linha.slice(0, linha.indexOf("<!--"));
    dentroDeComentario = true;
  }
  linha = linha.trim();
  if (!linha) return;

  // Segredo é erro em qualquer linha fora de comentário, mesmo fora de regra.
  // Linhas que apenas proíbem segredo ("nunca inclua chave...") não têm
  // o formato nome=valor, então não disparam o padrão.
  if (PADRAO_SEGREDO.test(linha)) {
    erros.push(
      `Linha ${numero}: possível segredo. Remova, revogue o valor real e use variável de ambiente.`,
    );
  }
  if (/\[VERIFICAR\]|<[^>]+>|\bTODO\b/i.test(linha) && !linha.startsWith("#")) {
    avisos.push(`Linha ${numero}: placeholder não preenchido: "${linha}"`);
  }

  if (linha.startsWith("# ") && !linha.startsWith("## ")) {
    temTitulo = true;
    return;
  }
  if (linha.startsWith("## ")) {
    secaoAtual = linha.slice(3).trim();
    if (!secoes.has(secaoAtual)) secoes.set(secaoAtual, []);
    return;
  }
  if (linha.startsWith("- ") && secaoAtual) {
    const regra = linha.slice(2).trim();
    secoes.get(secaoAtual).push(regra);
    if (TERMOS_VAGOS.test(regra)) {
      avisos.push(
        `Regra vaga em "${secaoAtual}" (não verificável): "${regra}"`,
      );
    }
    if (regra.length > TAMANHO_MAX_REGRA) {
      avisos.push(
        `Regra longa em "${secaoAtual}" (${regra.length} caracteres): divida ou encurte.`,
      );
    }
  }
});

if (!temTitulo) erros.push('Arquivo sem título ("# ...") na primeira seção.');
for (const secao of SECOES_OBRIGATORIAS) {
  if (!secoes.has(secao)) {
    erros.push(`Seção obrigatória ausente: "## ${secao}".`);
  } else if (secoes.get(secao).length < 2) {
    avisos.push(
      `Seção "${secao}" com menos de 2 regras: provavelmente incompleta.`,
    );
  }
}

const totalRegras = [...secoes.values()].reduce((s, r) => s + r.length, 0);
if (totalRegras === 0) erros.push("Nenhuma regra encontrada (itens com \"- \").");

console.log(`Arquivo: ${caminho}`);
console.log(`\nResumo das regras por seção:`);
for (const [nome, regras] of secoes) {
  const obrigatoria = SECOES_OBRIGATORIAS.includes(nome) ? "" : " (extra)";
  console.log(`- ${nome}${obrigatoria}: ${regras.length} regra(s)`);
}
console.log(`Total: ${totalRegras} regra(s) em ${secoes.size} seção(ões).`);

if (avisos.length) {
  console.log(`\nAvisos (${avisos.length}):`);
  for (const aviso of avisos) console.log(`  ! ${aviso}`);
}
if (erros.length) {
  console.log(`\nErros (${erros.length}):`);
  for (const erro of erros) console.log(`  X ${erro}`);
  console.log("\nResultado: REPROVADO — corrija os erros antes de usar.");
  process.exit(1);
}
console.log("\nResultado: APROVADO — estrutura válida, nenhum segredo detectado.");
