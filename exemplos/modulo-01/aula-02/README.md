# Exemplo — Aula 2: embeddings e attention de brinquedo

Código de apoio da Aula 2 do Módulo 1 (LLMs por dentro: transformers, embeddings e attention). Sem
dependências; basta Node.js instalado.

## Como rodar

```bash
node embeddings-e-attention.mjs
```

## O que ele mostra

1. **Embeddings**: palavras representadas como vetores escritos à mão,
   vizinhos semânticos por similaridade de cosseno e a analogia
   `rei - homem + mulher ≈ rainha`.
2. **Attention**: pesos (softmax) de foco do token "ele" sobre os outros
   tokens da frase "O gato subiu no telhado porque ele estava quente".

É um modelo de brinquedo para enxergar as ideias. Num LLM real, os
vetores têm centenas ou milhares de dimensões e são aprendidos no
treino, não escritos à mão.
