# Exercícios — Módulo 1, Aula 4: Sua primeira IA do zero, em JavaScript

Pré-requisitos: Aula 4 concluída e o exemplo `exemplos/modulo-01/aula-04/classificador-de-frutas.mjs` rodando na sua máquina. Gabarito em `aula-04-gabarito.md` — tente antes de olhar.

## Exercício 1 — Formulando o problema

Para cada cenário, defina: tipo de tarefa (classificação binária, multiclasse ou regressão), classes ou alvo, três features plausíveis disponíveis na hora da inferência e qual erro custa mais.

a) Uma feira automatizada quer separar maçãs, laranjas e limões numa esteira com balança e câmera.
b) Um app quer avisar se um e-mail recebido é spam ou não.
c) Uma imobiliária quer estimar o preço de venda de um apartamento a partir do anúncio.
d) Um hospital quer sinalizar exames que merecem revisão prioritária de um médico.

## Exercício 2 — Caçando vazamento de dados

Um colega montou o fluxo abaixo para classificar frutas. Aponte **todos** os vazamentos e problemas de avaliação, explicando o efeito de cada um na métrica reportada.

1. Juntou as 300 frutas, calculou média e desvio de cada feature usando todas elas e normalizou o dataset inteiro.
2. Separou 80% para treino e 20% para teste, sem embaralhar — o arquivo estava ordenado por classe.
3. Treinou várias configurações (épocas, learning rate, neurônios ocultos) e escolheu a de melhor acurácia **no teste**.
4. Reportou a acurácia dessa configuração no mesmo teste como "desempenho esperado em produção".
5. No produto, a fruta nova entra na rede com peso, diâmetro e doçura crus, sem normalização.

## Exercício 3 — Normalização na mão

No conjunto de treino, o peso tem média 173 g e desvio-padrão 52 g; a doçura tem média 5,4 e desvio 2,1.

a) Calcule o z-score de uma fruta com 225 g e doçura 7,5.
b) E de uma fruta com 121 g e doçura 3,3?
c) Por que média e desvio precisam vir só do treino, e não de todos os dados disponíveis?
d) O que acontece se, na inferência, você normalizar usando a média do lote de frutas que chegou naquele dia?

## Exercício 4 — Métricas a partir da matriz de confusão

Um modelo de triagem de e-mails foi avaliado num teste com 200 mensagens (100 spam, 100 legítimas). Matriz de confusão (linhas = real, colunas = previsto):

| real \ previsto | spam | legítimo |
|---|---:|---:|
| spam | 90 | 10 |
| legítimo | 5 | 95 |

a) Qual é a acurácia? E o baseline de chutar sempre a classe majoritária?
b) Calcule precisão e recall da classe spam.
c) Se o produto não pode perder e-mail legítimo de jeito nenhum, qual número você quer melhorar, e qual tende a piorar em troca?
d) Refaça o raciocínio do item (a) para um teste com 190 legítimos e 10 spams, em que o modelo acerta 191 mensagens. A acurácia conta a história toda?

## Exercício 5 — Diagnosticando o treino

Para cada cenário, diga o diagnóstico mais provável e a primeira ação que você tomaria:

a) Perda de treino caindo até 0,01; perda de validação mínima na época 120 e subindo desde então; acurácia de validação estável.
b) Acurácia de teste de 99%, mas em produção o modelo acerta pouco mais da metade. No treino havia muitas fotos duplicadas das mesmas frutas, espalhadas entre treino e teste.
c) Acurácia de 96% num problema em que 95% dos exemplos são da classe majoritária.
d) Cada execução do mesmo código dá uma acurácia diferente, variando de 88% a 97%, e ninguém sabe qual configuração produziu o melhor número.

## Exercício 6 — Prático: experimentos no classificador de frutas

a) Rode o exemplo como está e registre: baseline, perda de validação nas épocas 0, 150 e 300, acurácia de teste e a matriz de confusão.
b) Mude `EPOCAS` para `30` e depois para `2000`. Compare perda de validação final e acurácia de teste nos três casos e diga onde o early stopping pararia.
c) Desligue a normalização (passe as features cruas para a rede, mantendo o restante igual) e rode. Descreva o que muda e explique com as escalas das features.
d) Introduza leakage: calcule a normalização com os 300 exemplos em vez de só o treino. O resultado muda muito? Por que, mesmo mudando pouco, o procedimento continua errado?
e) Troque a seed por 7 e por 123 e anote a acurácia de teste. O que a variação entre seeds diz sobre reportar a métrica de um único split?
