---
marp: true
theme: default
paginate: true
lang: pt-BR
title: "Módulo 1, Aula 7 — IA no editor: acelerando o trabalho de dev"
description: "Autocomplete, chat e agente no editor, contexto do codebase, regras de projeto, revisão do código gerado e os limites do vibe coding."
---

# IA no editor: acelerando o trabalho de dev

**Módulo 1, Aula 7** — Base de IA e LLMs para quem programa

Duração: 35–50 min + prática · Pré-requisito: Aula 6 (prompts básicos)

---

## Objetivos

- Diferenciar autocomplete, chat e agente — e escolher o modo certo
- Controlar o contexto do codebase sem vazar segredo
- Comparar ferramentas por critérios, não por propaganda
- Escrever regras de projeto específicas, verificáveis e curtas
- Revisar e testar tudo o que a IA gera
- Saber onde vibe coding funciona e onde quebra

---

## Por que isso importa

- A IA ataca o trabalho mecânico: digitar deixa de ser o gargalo
- Decidir, revisar e testar viram o gargalo
- Código gerado *parece* certo — e pode estar sutilmente errado
- Aceitar sem revisar troca escrita por depuração futura, com juros

---

## Três modos de interação

- **Autocomplete:** sugere enquanto você digita; você decide trecho a trecho
- **Chat:** pergunta, explica, propõe edição; você aplica
- **Agente:** planeja, edita vários arquivos, roda comandos; você supervisiona

Autonomia e revisão necessárias crescem juntas.

---

## Qual modo para qual tarefa?

- Sabe o que escrever, falta digitar → **autocomplete**
- Precisa entender, decidir ou transformar um trecho → **chat**
- Tarefa mecânica em vários arquivos, com critério de pronto → **agente**

Passo pequeno, diff revisável, sempre.

---

## Contexto do codebase

- O que a ferramenta envia ao modelo junto do seu pedido
- Contexto de menos → a IA inventa o que falta
- Contexto errado → imita o padrão errado, com confiança
- Tudo que entra no contexto sai da sua máquina

Qualidade da resposta ≤ qualidade do contexto.

---

## Editores com IA: dois arquétipos

- **Editor generalista + assistente** (ex.: VS Code): mantém seu ambiente `[VERIFICAR]`
- **Editor orientado a IA** (ex.: Cursor, Windsurf): IA no centro do fluxo `[VERIFICAR]`

Sem vencedor declarado: recurso, plano e preço mudam rápido.

---

## Critérios de comparação

- Contexto e controle: vê o que foi enviado? exclui pastas sensíveis?
- Privacidade: retenção, treino, política da empresa `[VERIFICAR]`
- Autonomia com aprovação antes de editar/rodar comando
- Integração: terminal, testes, Git, sua stack
- Regras de projeto, custo/limites, facilidade de saída

Teste com tarefa real: tempo até o código revisado e testado.

---

## Regras de projeto para IA

Arquivo no repositório, lido em toda interação:

- Contexto em 3 linhas, stack e comandos de teste/lint
- Convenções específicas + proibições curtas
- **Específica, verificável e curta** — "código limpo" não orienta
- Regra nova nasce de erro real repetido
- Nunca contém segredo

---

## Exemplo da aula

```js
// Seção obrigatória ausente reprova o arquivo de regras
if (!secoes.has(secao)) erros.push(`Seção ausente: "## ${secao}"`);
// Regra vaga não orienta: "código limpo", "boas práticas" → aviso
// Padrão de segredo (nome=valor) → erro, saída 1
```

`exemplos/modulo-01/aula-07/` — regras comentadas + validador em Node, sem dependências.

---

## Fluxo que funciona

1. **Delimite:** uma tarefa, critério de pronto
2. **Contextualize:** arquivos certos, erro completo, regras no lugar
3. **Gere em passo pequeno**
4. **Revise o diff inteiro**, linha a linha
5. **Teste:** suíte, lint, typecheck — e leia as asserções

Não consegue explicar o que aceitou? Não revisou.

---

## Segurança: nunca colar segredo

- Chave, senha, token, `.env`, dado de cliente: fora do prompt
- Mostre a *forma* da configuração com valores falsos
- Colou um segredo real? Trate como vazado: revogue e gere outro
- Arquivo de regras também é enviado à ferramenta

---

## Vibe coding

Guiar a IA por descrições e aceitar pelo "funcionou, segue",
sem ler o código em detalhe.

- **Funciona:** protótipo descartável, script pessoal, exploração
- **Quebra:** produção, autenticação, pagamento, dados de clientes
- Sintoma: anda rápido, depois trava — ninguém entende o código

Velocidade sim; terceirizar o entendimento, não.

---

## Armadilhas

- **Aceitar o diff sem ler** → reduza o passo até caber na leitura
- **Tarefa gigante de uma vez** → uma decisão por aprovação
- **Confiar no teste da própria IA** → leia as asserções
- **Regras vagas ou arquivo gigante** → específico e curto
- **Adotar por demonstração** → critério + fonte oficial + teste real

---

## Resumo

- Autocomplete, chat e agente: autonomia pede revisão proporcional
- Contexto certo vale mais que contexto enorme
- Compare ferramentas por critérios verificáveis `[VERIFICAR]`
- Regras de projeto: específicas, verificáveis, curtas, sem segredo
- Delimitar → contextualizar → gerar pequeno → revisar → testar
- Vibe coding para descartável; produção exige entendimento

---

## Exercício

Escreva o arquivo de regras de um projeto seu, valide com
`validar-regras.mjs` e faça um pedido pequeno em modo chat
conferindo no diff se a convenção foi respeitada.

Gabarito e demais exercícios: `exercicios/modulo-01/`

---

## Próxima aula

**Aula 8 — MCP e automação no dia a dia: um panorama**:
depois do contexto do projeto, o acesso controlado a sistemas
externos por um protocolo comum. Aprofundamento no Módulo 3.
