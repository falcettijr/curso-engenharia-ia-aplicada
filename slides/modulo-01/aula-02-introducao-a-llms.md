---
marp: true
paginate: true
title: "Módulo 1 — Aula 2: LLMs por dentro — transformers, embeddings e attention"
---

# LLMs por dentro
## transformers, embeddings e attention

Módulo 1 — Base de IA e LLMs para quem programa
Aula 2 · 30–45 min · Pré-requisitos: Aula 1 + JavaScript básico

---

# Objetivos

Ao final, você explica:

- IA ⊃ ML ⊃ DL ⊃ LLM
- token ≠ palavra
- embeddings e similaridade de cosseno
- attention e Q/K/V
- pré-treino, instruction tuning e RLHF
- temperatura, janela de contexto e alucinação

---

# A frase central

> **Um LLM é um previsor estatístico do próximo token, treinado em escala.**

Conversa, código e resumo **emergem** desse mecanismo.
Ninguém programou regra por regra.

---

# O mapa: IA ⊃ ML ⊃ DL

- **IA** — tarefas que exigiriam inteligência
- **ML** — aprender padrões de exemplos, sem regras à mão
- **DL** — redes neurais profundas, representações abstratas
- **LLM** — DL em escala, treinado com texto para prever o próximo token

---

# Tokenização

O modelo não lê palavras: lê **tokens**
(palavra comum, pedaço de palavra, pontuação)

- custo e contexto são contados em tokens
- português tende a gastar mais tokens que inglês
- contar letras é difícil: a letra pode nem ser unidade de entrada

---

# Embeddings

Significado como **posição num espaço**

- cada token vira um vetor (centenas/milhares de dimensões)
- vetores próximos = significados próximos
- `rei − homem + mulher ≈ rainha`
- semelhança medida por **similaridade de cosseno** (1 = máxima)

---

# Attention

"O gato subiu no telhado porque **ele** estava quente"
→ ele = gato ou telhado?

Para cada token, o modelo pesa **quanto considerar os outros**
e mistura as informações proporcionalmente.

---

# Q, K, V sem matemática pesada

- **Query** — "o que eu procuro?"
- **Key** — "pelo que posso ser encontrado?"
- **Value** — "o que eu entrego?"

Compatibilidade Q·K → **softmax** → pesos somando 1
Saída = soma dos values ponderada

Várias cabeças em paralelo + informação de posição.

---

# Transformer em blocos

```mermaid
flowchart LR
    A[Texto] --> B[Tokens] --> C[Embeddings + posição]
    C --> D[Attention + feed-forward] --> E[... dezenas de blocos ...]
    E --> F[Probabilidades do próximo token] --> G[Amostragem]
    G -.->|repete| A
```

---

# Como um LLM é treinado

1. **Pré-treino** — prever o próximo token em texto em massa
   → conhecimento difuso, modelo-base
2. **Instruction tuning** — exemplos de instrução → resposta
   → comportamento de assistente
3. **RLHF** — preferências humanas refinam o comportamento
   → utilidade, honestidade, recusas

---

# Inferência: um token de cada vez

Texto entra → probabilidades → escolhe token → anexa → repete

**Temperatura** controla a amostragem:

- baixa → previsível, segura (extração, classificação)
- alta → variada, criativa, mais risco de desvio

---

# Janela de contexto

A **memória de trabalho** do modelo, em tokens

- fora da janela, não existe para o modelo
- contexto maior = mais custo e latência
- contexto gigante ≠ atenção perfeita

Contexto enxuto e relevante vence despejo de documentos.

---

# Por que alucina?

Treinado para **continuação plausível**, não para verificar fatos.

Sem fonte no contexto, fato específico é aposta estatística.

Defesa: fonte no prompt (RAG), citação verificável,
executar código, validar saída, revisão humana.

---

# Proprietários × pesos abertos

- **Proprietários** (ChatGPT, Gemini, Claude): serviço pronto,
  fronteira de capacidade, dependência do fornecedor
- **Pesos abertos** (Llama, Mistral, Qwen): controle e privacidade,
  você opera a infraestrutura; licença varia

Decida por capacidade, custo, latência, privacidade e controle.

---

# Exemplo prático

`exemplos/modulo-01/aula-02/embeddings-e-attention.mjs`
Node, sem dependências, vetores escritos à mão

- vizinhos de "rei": rainha 0,855 · homem 0,830
- `rei − homem + mulher ≈ rainha` (0,997)
- foco de "ele": gato 36,4% · telhado 21,2%

---

# Armadilhas

- achar que o modelo "sabe" ou consulta banco de dados
- confundir token com palavra
- ignorar custo e latência do contexto
- temperatura como "inteligência"
- supor memória entre conversas

---

# Resumo + exercício

**Token → embedding → attention → próximo token.**
Alucinação, custo e esquecimento são consequências do mecanismo.

Exercício: rode o exemplo, adicione uma palavra nova aos
embeddings e mude a query de "ele" — observe vizinhos e foco.

Próxima aula: Machine Learning na web — tensores e redes neurais.
