# Exemplo da Aula 4 — Classificador de frutas do zero

Módulo 1, Aula 4 — Sua primeira IA do zero, em JavaScript.

Projeto completo e pequeno em JavaScript puro, sem nenhuma dependência:
classificar frutas (maçã, laranja, limão) a partir de peso, diâmetro e
doçura, percorrendo o ciclo inteiro de um projeto de machine learning.

## Como rodar

Requer apenas Node.js instalado:

```bash
node classificador-de-frutas.mjs
```

## O que observar

- O **baseline** de 33,3%: é o que chutar sempre a mesma classe acerta, e
  a referência contra a qual a acurácia do modelo deve ser lida.
- As **curvas de perda** a cada 50 épocas: a de validação atinge o mínimo
  por volta da época 150 e volta a subir levemente, enquanto a de treino
  segue caindo — overfitting em câmera lenta, e o sinal para early
  stopping.
- A **matriz de confusão** no teste (95,6% de acurácia): os únicos erros
  são 2 laranjas previstas como maçã, na fronteira em que as classes se
  sobrepõem.
- A **inferência** em frutas novas, incluindo uma de fronteira em que o
  modelo expressa a dúvida (maçã 85,9% × laranja 14,0%).
- O código usa **seed fixa**: a saída é idêntica a cada execução.

## Conceitos ligados ao código

| Conceito da aula | Onde aparece no código |
| --- | --- |
| Dataset sintético | `gerarDataset`, com perfis por classe |
| Determinismo / seed fixa | `criarGeradorAleatorio(42)` |
| Split estratificado 70/15/15 | função `dividir` |
| Baseline ingênuo | bloco "baseline (sempre ...)" |
| Normalização sem leakage | `calcularNormalizacao` só com o treino; `normalizar` aplicado aos demais |
| Rede 3 → 8 → 3, tanh + softmax | `criarRede` e `forward` |
| Entropia cruzada | `perdaMedia` e o delta `probabilidade − alvo` em `treinarBatch` |
| Mini-batches e épocas | `treinar`, com `TAMANHO_BATCH` e `EPOCAS` |
| Acurácia, matriz de confusão, precisão/recall | `acuracia`, `matrizDeConfusao`, `precisaoERecall` |
| Inferência | seção final, com pesos fixos e a mesma normalização |

## Experimentos sugeridos

1. Mude `EPOCAS` para `30` e para `2000` e compare as perdas de validação
   e a acurácia de teste. Onde o early stopping pararia?
2. Desligue a normalização (passe as features cruas para a rede) e veja o
   efeito das escalas diferentes no aprendizado.
3. Calcule a normalização com os 300 exemplos em vez de só o treino —
   leakage de propósito — e reflita sobre por que o procedimento é errado
   mesmo mudando pouco o número.
4. Troque a seed (`criarGeradorAleatorio(42)`) por 7 e 123 e observe a
   variação da acurácia de teste entre splits.
