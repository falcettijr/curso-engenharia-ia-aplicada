# Gabarito — Módulo 1, Aula 3: Machine Learning na web: tensores e redes neurais

## Exercício 1

a) **IA sem ML.** Comportamento definido por regras e busca escritas à mão; nada é aprendido de dados.
b) **ML clássico.** Aprende de dados, mas as características (renda, idade, histórico) foram projetadas por um humano e o modelo não é uma rede profunda.
c) **Deep learning.** Rede transformer profunda treinada em texto bruto em larga escala.
d) **IA sem ML.** Lista manual é regra escrita à mão, mesmo que a tarefa pareça "inteligente".
e) **Deep learning.** Rede profunda aprendendo representações direto dos pixels, sem características projetadas.

## Exercício 2

a) Imagem: `[224, 224, 3]`. Lote: `[32, 224, 224, 3]`. Embedding: `[768]`. Pesos: `[128, 64]` (ou `[64, 128]`, conforme a convenção de linhas/colunas — o importante é uma dimensão para cada camada).
b) Matriz `[128, 64]` × vetor `[64]` **encaixa**: a dimensão interna (64) coincide, e o resultado tem shape `[128]`. Com vetor `[128]` **não encaixa** nessa ordem: 64 ≠ 128. A regra: dimensões internas adjacentes precisam ser iguais.
c) `float32` = 4 bytes por parâmetro → 10 milhões × 4 = 40 MB. Int8 = 1 byte → 10 MB. Só os pesos já pesam no download; é por isso que tamanho do modelo e quantização são decisões centrais no Web ML.

## Exercício 3

a) Soma ponderada: `0.5×2 + (-1.0)×1 + 0.25 = 0.25`. Saída: `sigmoid(0.25) ≈ 0.562`.
b) Soma: `0 + 0 + 0.25 = 0.25`, saída ≈ 0,562. O responsável é o **viés**: sem ele, a soma seria 0 e a sigmoid devolveria 0,5. É o viés que desloca o ponto de ativação.
c) Peso `0` anula a entrada: ela deixa de influenciar a saída (o neurônio a ignora). Pesos iniciais todos iguais geram **simetria**: neurônios ocultos recebem gradientes iguais, permanecem iguais e a camada se comporta como um neurônio só.

## Exercício 4

a) Um neurônio traça uma fronteira **reta** (combinação linear das entradas), e os pontos do XOR — zeros e uns em cantos opostos — não são separáveis por uma reta. Mais épocas não mudam o que a arquitetura consegue representar: é underfitting estrutural.
b) **Não.** Sem não linearidade, a composição de camadas lineares é uma única função linear, equivalente a um neurônio só. Profundidade sem ativação não aumenta a capacidade de representação.
c) Ela **transforma o espaço** dos dados: cada neurônio oculto cria uma representação intermediária, e no espaço dessas ativações os pontos do XOR tornam-se separáveis por uma reta, que a camada de saída traça.

## Exercício 5

a) **Overfitting.** O modelo decorou o treino e piora em dados novos. Ações: parar mais cedo (early stopping), reduzir o modelo, conseguir mais dados ou regularizar.
b) **Learning rate grande demais** (primeira suspeita): passos enormes fazem a perda explodir até `NaN`. Reduza a taxa e rode de novo.
c) **Underfitting.** Modelo incapaz de representar o problema ou treino insuficiente. Aumente a capacidade (mais neurônios/camadas) ou treine mais, verificando se a perda responde.
d) **Platô normal.** Gradientes pequenos no início, depois a rede encontra uma direção boa e a perda despenca — exatamente o comportamento do exemplo. Não conclua que quebrou só pelo começo lento; observe a curva inteira.

## Exercício 6

a) Referência (seed fixa, resultado determinístico): perda ≈ 0,2527 na época 0, ≈ 0,2397 na época 1.000, ≈ 0,0049 na época 2.000 e ≈ 0,0002 na época 10.000. Previsões finais perto de 0,01 para `[0,0]` e `[1,1]`, e de 0,99 para `[0,1]` e `[1,0]` — 4/4 acertos.
b) Com 1 neurônio oculto a rede **não converge** para XOR: a perda estaciona bem acima de zero e pelo menos um caso é classificado errado. É a prova prática do Exercício 4 — sem camada oculta de verdade, não há transformação de espaço suficiente.
c) Com `0.05`, o treino anda muito mais devagar: em 10.000 épocas a rede ainda está no platô (perda ≈ 0,25, só 2/4 acertos). Com `5`, neste problema minúsculo ela converge até mais rápido (perda final ≈ 0,00003) — mas não generalize: passos grandes demais costumam oscilar ou divergir em problemas reais, e o resultado depende da seed. Learning rate é equilíbrio entre velocidade e estabilidade, e só a curva de perda diz se o valor está bom.
d) Remoção de fundo: **browser** — fotos pessoais (privacidade: o dado não sai do dispositivo), resposta em tempo quase real (latência) e tarefa delimitada, viável com modelo pequeno. Resumo com LLM grande: **servidor** — o modelo é grande demais para baixar e rodar no aparelho do usuário com performance previsível, e os pesos não ficam expostos no cliente. Combinações também são aceitáveis se justificadas (ex.: pré-processamento leve no cliente, modelo pesado no servidor).
