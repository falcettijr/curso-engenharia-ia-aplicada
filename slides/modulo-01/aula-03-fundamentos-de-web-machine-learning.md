---
marp: true
paginate: true
title: "Módulo 1, Aula 3 — Machine Learning na web: tensores e redes neurais"
---

# Machine Learning na web: tensores e redes neurais

**Módulo 1, Aula 3** — Base de IA e LLMs para quem programa

Duração: 30–45 min · Pré-requisitos: Aulas 1–2 e JavaScript básico

---

## Objetivos

- Diferenciar IA, machine learning e deep learning
- Ler shape e dtype de um tensor
- Explicar neurônio, pesos, viés e ativação
- Descrever como uma rede aprende: perda, gradiente, backpropagation
- Diferenciar treino de inferência; decidir browser × servidor
- Treinar uma rede neural à mão em JavaScript

---

## Por que ML no browser?

**Vantagens**

- Privacidade: o dado não sai do dispositivo
- Latência: sem viagem de rede
- Custo: inferência no cliente não é paga em servidor
- Offline: modelo cacheado continua funcionando

**Limites**

- Tamanho do download, memória da aba
- Performance imprevisível do aparelho
- Pesos expostos no cliente

---

## IA ⊃ ML ⊃ Deep Learning

- **IA:** campo amplo, inclui regras escritas à mão
- **Machine learning:** comportamento aprendido de dados
- **Deep learning:** redes neurais profundas, aprendem representações do dado bruto

LLM = deep learning em escala enorme.
Nossa rede de hoje = a mesma ideia, 17 parâmetros.

---

## Tensores

Array multidimensional de números:

- Escalar `27.5` · Vetor `[0.12, -0.98, ...]` · Matriz (imagem)
- **Shape:** tamanho de cada dimensão — `[224, 224, 3]`
- **Dtype:** `float32`, `float16`, int8… memória × velocidade × precisão

Erro mais comum de quem começa: **erro de shape**.

---

## Por que GPU (e por que o browser consegue)

- Operações da rede = álgebra linear sobre tensores
- Milhões de multiplicações **independentes** → paralelismo massivo
- GPU: milhares de núcleos simples
- No browser: TensorFlow.js despacha para a GPU via WebGL/WebGPU

À mão com `for`: mesmo resultado, outra velocidade.

---

## O neurônio artificial

```
saída = ativação(peso₁·entrada₁ + peso₂·entrada₂ + ... + viés)
```

- **Peso:** importância e direção de cada entrada
- **Viés:** desloca o ponto em que o neurônio ativa
- **Ativação:** sigmoid (0 a 1), ReLU…

Sem não linearidade, 100 camadas = 1 camada linear.

---

## XOR: por que camada oculta?

`[0,0]→0` · `[0,1]→1` · `[1,0]→1` · `[1,1]→0`

- Não é separável por uma reta → 1 neurônio sempre erra
- Camada oculta **transforma o espaço** até separar
- Nossa rede: 2 → 4 → 1, sigmoid, 17 parâmetros

Mesma ideia dos embeddings, em miniatura.

---

## Como a rede aprende

1. **Função de perda:** um número para "quão errada está?"
2. **Gradiente:** como a perda muda ao mexer em cada peso
3. **Backpropagation:** gradiente de todos os pesos, de trás para frente (regra da cadeia)
4. **Atualização:** `peso -= learningRate × gradiente`

Descer a montanha no escuro, sentindo a inclinação.

---

## Época, batch, learning rate

- **Época:** uma passagem completa pelos dados
- **Batch:** lote processado antes de cada atualização
- **Learning rate:** tamanho do passo
  - Pequena demais → platô eterno
  - Grande demais → oscila, diverge, `NaN`
- **Hiperparâmetros:** escolhas suas, a rede não aprende

---

## Treino × inferência

| | Treino | Inferência |
|---|---|---|
| Pesos | sendo ajustados | fixos |
| Custo | caro, único | barato, a cada uso |
| Onde | servidor/GPU | pode ir ao browser |

Web ML típico = **inferência no cliente**, modelo treinado fora.

---

## Overfitting e underfitting

- **Overfitting:** decorou o treino (com ruído), falha em dados novos
- **Underfitting:** simples demais, erra até no treino
- Objetivo: **generalizar**

Dados separados: **treino** ajusta · **validação** detecta · **teste** só no fim.

---

## Exemplo: rede do zero em JS

`exemplos/modulo-01/aula-03/rede-neural-do-zero.mjs`

- Node, zero dependências, seed fixa
- Perda: 0,25 (chutando) → platô → 0,0002
- Previsões: ~0,01 / ~0,99 nas quatro classes

Platô → queda → refinamento: curva típica de treino real.

---

## Armadilhas

- Pesos iniciais iguais → simetria, camada oculta inútil
- Learning rate errada → platô ou `NaN`
- Sem ativação não linear → rede linear disfarçada
- Perda de treino caindo ≠ modelo bom (overfitting)
- Modelo grande no browser sem medir download/memória/aparelho fraco

---

## Browser ou servidor?

**Browser:** modelo pequeno · baixa latência/offline · dado sensível · custo de servidor relevante

**Servidor:** modelo grande (LLMs) · troca frequente · hardware imprevisível · pesos sigilosos

Meça antes: tamanho, download, latência no aparelho-alvo, memória.

---

## Resumo

- IA ⊃ ML ⊃ deep learning
- Tudo é tensor: shape, dtype, operações paralelizáveis na GPU
- Neurônio = soma ponderada + viés + ativação não linear
- Aprender = minimizar perda via gradiente e backpropagation
- Treino ≠ inferência; Web ML leva a inferência ao cliente
- Sem validação, overfitting passa despercebido

---

## Exercício

1. Rode o exemplo e anote a perda nas épocas 0, 1.000 e 10.000
2. `NEURONIOS_OCULTOS = 1`: o que acontece? Por quê?
3. Learning rate `0.05` e depois `5`: compare
4. Troque a seed e observe o platô mudar

**Próxima aula:** Sua primeira IA do zero, em JavaScript.
