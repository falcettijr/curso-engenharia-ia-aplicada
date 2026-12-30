# Exemplo da Aula 3 — Rede neural do zero (XOR)

Módulo 1, Aula 3 — Machine Learning na web: tensores e redes neurais.

Rede neural mínima escrita à mão em JavaScript puro, sem nenhuma
dependência, que aprende a função XOR por backpropagation manual.

## Como rodar

Requer apenas Node.js instalado:

```bash
node rede-neural-do-zero.mjs
```

## O que observar

- A **perda (MSE)** impressa a cada 1.000 épocas: ela começa perto de
  0,25 (a rede praticamente chutando), fica um tempo em platô e depois
  despenca em direção a zero.
- As **previsões finais**: entradas `[0,1]` e `[1,0]` com saída perto de
  1; `[0,0]` e `[1,1]` com saída perto de 0.
- O código usa **seed fixa**, então o resultado é o mesmo a cada execução.

## Conceitos ligados ao código

| Conceito da aula | Onde aparece no código |
| --- | --- |
| Tensor como array | `entrada` (vetor), `pesosOcultos` (matriz 2×4) |
| Pesos e viés | `pesosOcultos`, `viesesOcultos`, `pesosSaida`, `viesSaida` |
| Função de ativação | `sigmoid` e sua derivada |
| Forward pass | função `forward` |
| Função de perda | `calcularPerda` (erro quadrático médio) |
| Backpropagation | cálculo dos `delta`s no laço de treino |
| Gradiente descendente | atualização `peso -= taxa * gradiente` |
| Época e batch | laço de épocas; batch completo com os 4 exemplos |
| Learning rate | constante `TAXA_APRENDIZAGEM` |
| Inferência | seção final, com os pesos já treinados e fixos |

## Experimentos sugeridos

1. Reduza `NEURONIOS_OCULTOS` para 1 e veja a rede falhar em XOR — é a
   prova prática de por que a camada oculta importa.
2. Mude `TAXA_APRENDIZAGEM` para `0.05` e depois para `5` e compare a
   velocidade e a estabilidade do treino.
3. Troque a seed (`criarGeradorAleatorio(42)`) por outros valores e veja
   como a inicialização afeta o caminho do treino.
