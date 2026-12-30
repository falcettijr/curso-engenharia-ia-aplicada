# Exercícios — Módulo 1, Aula 3: Machine Learning na web: tensores e redes neurais

Pré-requisitos: Aula 3 concluída e o exemplo `exemplos/modulo-01/aula-03/rede-neural-do-zero.mjs` rodando na sua máquina. Gabarito em `aula-03-gabarito.md` — tente antes de olhar.

## Exercício 1 — IA, ML ou deep learning?

Classifique cada sistema como **IA sem ML**, **machine learning clássico** ou **deep learning**, justificando em uma frase:

a) Um motor de xadrez que avalia posições com regras e busca em árvore escritas por programadores.
b) Um modelo de regressão que prevê inadimplência a partir de renda, idade e histórico de pagamentos escolhidos por um analista.
c) Um LLM respondendo perguntas em português.
d) Um filtro de spam baseado em lista de palavras proibidas mantida manualmente.
e) Uma rede com dezenas de camadas que classifica fotos a partir dos pixels brutos.

## Exercício 2 — Shapes de tensores

Considere: uma imagem colorida de 224×224 pixels; um lote de 32 dessas imagens; um embedding de 768 dimensões; os pesos entre uma camada de 128 neurônios e outra de 64.

a) Escreva o shape de cada tensor.
b) Uma matriz de shape `[128, 64]` pode multiplicar um vetor de shape `[64]`? E um vetor de shape `[128]`? Justifique com a regra de encaixe de dimensões.
c) Um modelo com 10 milhões de parâmetros em `float32` ocupa quantos megabytes só de pesos? E em int8 (1 byte por parâmetro)? O que isso sugere para download no browser?

## Exercício 3 — Um neurônio na mão

Um neurônio tem pesos `[0.5, -1.0]`, viés `0.25` e ativação sigmoid, `sigmoid(x) = 1 / (1 + e^-x)`.

a) Calcule a soma ponderada e a saída para a entrada `[2, 1]`.
b) E para a entrada `[0, 0]`? Qual termo é responsável pela saída não ser 0,5?
c) Se o peso da segunda entrada fosse `0`, o que aconteceria com a influência dessa entrada? E se todos os pesos de uma camada oculta fossem inicializados iguais?

## Exercício 4 — XOR e não linearidade

a) Explique por que um único neurônio não aprende XOR, por mais épocas que treine.
b) Uma rede com 10 camadas ocultas, mas **sem** função de ativação (ou com ativação identidade), aprende XOR? Por quê?
c) O que a camada oculta faz, geometricamente, para tornar XOR aprendível?

## Exercício 5 — Diagnosticando curvas de perda

Para cada cenário, diga o diagnóstico mais provável (platô normal, learning rate inadequada, overfitting ou underfitting) e a primeira ação que você tomaria:

a) Perda de treino caindo até quase zero; perda de validação subindo desde a época 50.
b) Perda vira `NaN` na terceira época.
c) Perda de treino e de validação altas e estáveis, mesmo após muitas épocas, num modelo muito pequeno para o problema.
d) Perda quase parada por mil épocas e depois despencando, como no exemplo da aula.

## Exercício 6 — Prático: mexendo na rede e decidindo onde rodar

a) Rode o exemplo como está e registre a perda nas épocas 0, 1.000, 2.000 e 10.000 e as previsões finais.
b) Mude `NEURONIOS_OCULTOS` para `1`, rode e explique o resultado com o Exercício 4.
c) Volte a 4 neurônios e teste `TAXA_APRENDIZAGEM` em `0.05` e em `5`. Descreva o efeito em cada caso.
d) Cenário de decisão: um app web precisa remover o fundo de fotos que o usuário envia, em tempo quase real, e as fotos são pessoais. Outro recurso resume documentos longos com um LLM grande. Para cada um, decida browser ou servidor e justifique com pelo menos dois critérios da aula (privacidade, latência, custo, offline, tamanho, performance, exposição dos pesos).
