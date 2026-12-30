---
marp: true
paginate: true
title: "Módulo 1, Aula 4 — Sua primeira IA do zero, em JavaScript"
---

# Sua primeira IA do zero, em JavaScript

**Módulo 1, Aula 4** — Base de IA e LLMs para quem programa

Duração: 30–45 min · Pré-requisitos: Aulas 1–3 e JavaScript básico

---

## Objetivos

- Percorrer o ciclo completo: dados → treino → validação → teste → inferência
- Formular um problema de classificação: classes, features, rótulos
- Separar treino/validação/teste sem vazamento de dados
- Normalizar features do jeito certo
- Treinar com softmax + entropia cruzada
- Medir com baseline, acurácia, matriz de confusão, precisão e recall

---

## Da Aula 3 para cá

- Aula 3: rede mínima aprendendo XOR — o fenômeno isolado
- Aula 4: projeto completo e pequeno, de ponta a ponta
- O treino é **uma etapa** do ciclo, não o ciclo
- Fracasso típico de ML: dado mal preparado, avaliação otimista

---

## O ciclo completo

1. Formular o problema
2. Dados rotulados → split estratificado
3. Normalização (estatísticas só do treino)
4. Treino ⇄ validação
5. Teste: uma vez, no fim
6. Inferência com pesos fixos e mesmo pré-processamento

---

## O problema de hoje

Classificar frutas: **maçã, laranja ou limão**

- Features: peso (g), diâmetro (cm), doçura (0–10)
- Exemplo: `[175, 7.0, 8]` → rótulo `0` (maçã)
- Classificação multiclasse: uma de três categorias exclusivas
- O modelo só enxerga o que as features mostram

---

## Formular antes de treinar

- A previsão será usada para quê? Qual erro custa mais?
- As features existirão na hora da inferência?
- Feature que só aparece após o desfecho = vazamento
- O teto de desempenho nasce na formulação, não no treino

---

## Dados sintéticos, com seed fixa

- 300 frutas: 100 por classe, nuvens em torno de valores típicos
- Sobreposição proposital: casos de fronteira ensinam
- Seed fixa → mesmo dataset, split e resultado em toda máquina
- Limite: dado sintético valida o ciclo, não o desempenho no mundo

---

## Split: treino, validação, teste

- **Treino** 70% (210): único que ajusta pesos
- **Validação** 15% (45): guia decisões, não treina nada
- **Teste** 15% (45): trancado, consultado uma vez
- **Estratificado:** mesma proporção de classes nos três
- Usar o teste para decidir = inflar a estimativa final

---

## Data leakage: o erro silencioso

Informação da validação/teste ou do futuro no treino:

- Normalizar com média/desvio de todos os dados
- Duplicatas entre treino e teste
- Feature posterior ao desfecho

Não gera erro: gera métrica bonita e decepção em produção.

---

## Normalização (z-score)

- Peso ~centenas, diâmetro ~7, doçura 0–10
- Sem normalizar, a maior escala domina os gradientes
- `z = (valor − média) / desvio-padrão` → média 0, desvio 1
- Média e desvio **só do treino**, congelados para o resto
- Pré-processamento é parte do modelo

---

## A rede: 3 → 8 → 3

- Entradas: as 3 features normalizadas
- Oculta: 8 neurônios, ativação tanh
- Saída: 3 logits → **softmax** → probabilidades somando 1
- Perda: **entropia cruzada** (pune confiança errada)
- Delta da saída: `probabilidade − alvo`
- Treino em mini-batches de 32, 300 épocas

---

## Lendo as curvas

- Época 0: perda de validação 1,4061, acurácia 15,6%
- Época 50: validação já em 97,8%
- Perda de validação mínima ~época 150 (0,0526), depois sobe
- Perda de treino segue caindo → **overfitting** em câmera lenta
- Decisão guiada pela validação: early stopping

---

## Métricas: acurácia não basta

- **Baseline** (sempre a classe majoritária): 33,3% no teste
- **Acurácia** do modelo no teste: **95,6%**
- Sem baseline, nenhum percentual se interpreta
- Acurácia resume; o resto explica

---

## Matriz de confusão (teste)

| real \ previsto | maçã | laranja | limão |
|---|---:|---:|---:|
| maçã | 15 | 0 | 0 |
| laranja | 2 | 13 | 0 |
| limão | 0 | 0 | 15 |

Erros concentrados na fronteira maçã/laranja — onde as nuvens se sobrepõem.

---

## Precisão e recall

- **Precisão:** dos previstos como X, quantos eram X
- **Recall:** dos que eram X, quantos foram encontrados
- Maçã: precisão 88,2% · Laranja: recall 86,7% · Limão: 100%/100%
- Qual priorizar? O erro mais caro do problema decide

---

## Inferência: frutas novas

- Pesos fixos + mesma normalização do treino
- Frutas típicas: probabilidade arredondada em 100,0%
  - Confiança do softmax ≠ garantia
- Fruta de fronteira: maçã 85,9% × laranja 14,0%
  - A dúvida aparece onde ela realmente existe

---

## Armadilhas do ciclo

- Leakage e teste usado para decidir
- Acurácia sem baseline
- Esquecer o pré-processamento na inferência
- Probabilidade lida como certeza
- Sem seed fixa: comparar experimentos vira comparar ruído

---

## Resumo e próxima aula

- Ciclo completo em JS puro, sem dependências
- Formular, separar, normalizar, treinar, medir, inferir
- Validação manda no relógio; teste é uma vez só
- **Aula 5 — ML na web em projetos reais:** bibliotecas e modelos pré-treinados no browser, e o que continua sendo sua responsabilidade
