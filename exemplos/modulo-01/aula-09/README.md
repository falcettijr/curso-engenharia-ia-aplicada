# Exemplo — Aula 9: RAG de brinquedo

Código de apoio da Aula 9 do Módulo 1 (Busca por significado: RAG,
embeddings e o primeiro projeto). Sem dependências e sem LLM; basta
Node.js instalado.

## Como rodar

```bash
node rag-de-brinquedo.mjs
# ou com a sua pergunta:
node rag-de-brinquedo.mjs "O frete é gratuito acima de qual valor?"
```

## O que ele mostra

O pipeline completo de um RAG em miniatura, sobre quatro documentos
fictícios de uma loja (reembolso, entrega, senha, garantia):

1. **Chunking** por parágrafo, com metadados de fonte.
2. **Vetores TF-IDF** no lugar de embeddings de verdade — busca
   lexical, em que cada dimensão é uma palavra do vocabulário.
3. **Busca por similaridade de cosseno** (Aula 2), com top-k e limiar.
4. **Resposta extrativa** montada com os trechos citados — e
   "não encontrei" quando nenhum trecho passa do limiar.

As perguntas de teste embutidas incluem uma fora do acervo ("Qual é a
capital da França?") e uma paráfrase ("Quero meu dinheiro de volta"),
que expõe o limite da busca lexical: ela acerta o documento por
acidente da palavra "volta", com o chunk errado. Num RAG real, um
modelo de embeddings gera os vetores (busca por significado) e um LLM
redige a resposta a partir dos trechos recuperados.
