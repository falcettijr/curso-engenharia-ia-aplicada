---
marp: true
paginate: true
title: "Módulo 1 — Aula 9: Busca por significado: RAG, embeddings e o primeiro projeto"
---

# Busca por significado
## RAG, embeddings e o primeiro projeto

Módulo 1 — Base de IA e LLMs para quem programa
Aula 9 de 11 · Pré-requisitos: Aula 2 (embeddings e cosseno) + JavaScript básico

---

# Objetivos

Ao final, você:

- explica por que o LLM sozinho não basta
- desenha os pipelines de indexação e consulta
- decide chunking, top-k e limiar com trade-off
- monta contexto com fontes e "não encontrei"
- avalia com perguntas de teste

---

# O problema

"Em quantos dias posso pedir reembolso?"

- a resposta está na política **da sua loja**
- não estava no treino de nenhum modelo
- o LLM sozinho responde o padrão estatístico: fluente e errado

---

# Por que o LLM sozinho não basta

- conhecimento do pré-treino, com **data de corte**
- gera continuação **plausível**, não fato verificado
- janela de contexto **finita e paga** por token

> O acervo é a fonte. O LLM é o redator.

---

# O que é RAG

*Retrieval-augmented generation*:
geração **aumentada** por trechos **recuperados**

**Antes de gerar, buscar.**

Dois pipelines: **indexação** (bastidor) e **consulta** (usuário)

---

# Pipeline de indexação

Documentos → limpeza + metadados → **chunking** →
embedding de cada chunk → banco vetorial

- metadado = fonte, título, data, **permissão**
- chunk = unidade de busca, contexto e citação

---

# Chunking é decisão

- pequeno demais: perde contexto ("ele vale por 30 dias" — ele quem?)
- grande demais: mistura assuntos, desperdiça janela
- estratégias: parágrafo, seção, tamanho fixo com overlap

Sem número mágico: **medir com perguntas de teste**

---

# Embeddings no uso (Aula 2)

- modelo dedicado: texto inteiro → **um vetor** de significado
- pergunta e chunk: **mesmo modelo**, sempre
- cosseno perto de 1 = mesmo assunto

"dinheiro de volta" encontra "política de reembolso"
sem palavra em comum: busca **semântica**, não lexical

---

# Scores com cuidado

- similaridade ≠ probabilidade de estar certo
- sempre existe um chunk "mais próximo" — até fora do acervo
- **limiar mínimo** + resposta "não encontrei"

---

# Banco vetorial e pgvector

- guarda vetor + texto + metadados; busca vizinhos
- busca exata até certo tamanho; depois, índice aproximado (ANN)
- já usa Postgres? **pgvector**: um banco só para operar,
  filtro por metadado na mesma consulta

---

# Pipeline de consulta

Pergunta → embedding → busca **top-k** (+ filtros) →
montar contexto → LLM responde **com fontes**

k pequeno (3–5) com bons chunks vence k grande com ruído

---

# O prompt de consulta

> Responda usando SOMENTE os trechos abaixo.
> Cite a fonte de cada afirmação: [fonte].
> Se os trechos não responderem, diga que não encontrou.
> Não invente prazos, valores ou regras.

Citação não é prova: é convite à conferência

---

# Avaliação simples

10–30 perguntas de teste, três grupos:

1. resposta em trecho conhecido → chunk certo no top-k?
2. paráfrase sem palavras em comum → busca semântica funciona?
3. fora do acervo → responde "não encontrei"?

Erro de **recuperação** ≠ erro de **geração**

---

# Exemplo: RAG de brinquedo

`exemplos/modulo-01/aula-09/` — Node, sem dependências

- 4 documentos fictícios → 12 chunks, TF-IDF, cosseno
- reembolso: score 0,493 no chunk certo
- capital da França: **não encontrei**
- "dinheiro de volta": acerto lexical por acidente, chunk errado

TF-IDF mostra a mecânica; embeddings dão o significado

---

# Armadilhas

- **chunk ruim**: regra separada da exceção
- **contexto demais**: ruído dilui e encarece
- **alucinação com fonte errada**: afirmação fora da fonte citada
- **sem "não sei"**: responde tudo com o acervo errado
- **permissão depois da busca**: vazamento de documento
- **trocar modelo sem reindexar**: busca silenciosamente errada

---

# Primeiro projeto: JS + Postgres

- script de indexação: documentos → chunks → embeddings → pgvector
- endpoint: pergunta → top-k filtrado → prompt → resposta + fontes
- arquivo de perguntas de teste medindo as duas metades

Registre: chunking, modelo, k, limiar.
Aprofundamento: Módulo 2 (orquestração) e Módulo 8 (arquitetura)
