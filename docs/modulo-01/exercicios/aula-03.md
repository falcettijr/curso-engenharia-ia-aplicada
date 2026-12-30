# Exercícios interativos — Módulo 1, Aula 3: Machine Learning na web: tensores e redes neurais

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-03">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — IA, ML ou deep learning?

Classifique cada sistema como **IA sem ML**, **machine learning clássico** ou **deep learning**, justificando em uma frase:

a) Um motor de xadrez que avalia posições com regras e busca em árvore escritas por programadores.
b) Um modelo de regressão que prevê inadimplência a partir de renda, idade e histórico de pagamentos escolhidos por um analista.
c) Um LLM respondendo perguntas em português.
d) Um filtro de spam baseado em lista de palavras proibidas mantida manualmente.
e) Uma rede com dezenas de camadas que classifica fotos a partir dos pixels brutos.

<div class="exercicio-form" data-exercicio="aula-03-ex1">
  <label class="exercicio-rotulo" for="aula-03-ex1-resposta">Sua resposta</label>
  <textarea id="aula-03-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-03-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-03-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-03-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **IA sem ML.** Comportamento definido por regras e busca escritas à mão; nada é aprendido de dados.
    b) **ML clássico.** Aprende de dados, mas as características (renda, idade, histórico) foram projetadas por um humano e o modelo não é uma rede profunda.
    c) **Deep learning.** Rede transformer profunda treinada em texto bruto em larga escala.
    d) **IA sem ML.** Lista manual é regra escrita à mão, mesmo que a tarefa pareça "inteligente".
    e) **Deep learning.** Rede profunda aprendendo representações direto dos pixels, sem características projetadas.

## Exercício 2 — Shapes de tensores

Considere: uma imagem colorida de 224×224 pixels; um lote de 32 dessas imagens; um embedding de 768 dimensões; os pesos entre uma camada de 128 neurônios e outra de 64.

a) Escreva o shape de cada tensor.
b) Uma matriz de shape `[128, 64]` pode multiplicar um vetor de shape `[64]`? E um vetor de shape `[128]`? Justifique com a regra de encaixe de dimensões.
c) Um modelo com 10 milhões de parâmetros em `float32` ocupa quantos megabytes só de pesos? E em int8 (1 byte por parâmetro)? O que isso sugere para download no browser?

<div class="exercicio-form" data-exercicio="aula-03-ex2">
  <label class="exercicio-rotulo" for="aula-03-ex2-resposta">Sua resposta</label>
  <textarea id="aula-03-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-03-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-03-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-03-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Imagem: `[224, 224, 3]`. Lote: `[32, 224, 224, 3]`. Embedding: `[768]`. Pesos: `[128, 64]` (ou `[64, 128]`, conforme a convenção de linhas/colunas — o importante é uma dimensão para cada camada).
    b) Matriz `[128, 64]` × vetor `[64]` **encaixa**: a dimensão interna (64) coincide, e o resultado tem shape `[128]`. Com vetor `[128]` **não encaixa** nessa ordem: 64 ≠ 128. A regra: dimensões internas adjacentes precisam ser iguais.
    c) `float32` = 4 bytes por parâmetro → 10 milhões × 4 = 40 MB. Int8 = 1 byte → 10 MB. Só os pesos já pesam no download; é por isso que tamanho do modelo e quantização são decisões centrais no Web ML.

## Exercício 3 — Um neurônio na mão

Um neurônio tem pesos `[0.5, -1.0]`, viés `0.25` e ativação sigmoid, `sigmoid(x) = 1 / (1 + e^-x)`.

a) Calcule a soma ponderada e a saída para a entrada `[2, 1]`.
b) E para a entrada `[0, 0]`? Qual termo é responsável pela saída não ser 0,5?
c) Se o peso da segunda entrada fosse `0`, o que aconteceria com a influência dessa entrada? E se todos os pesos de uma camada oculta fossem inicializados iguais?

<div class="exercicio-form" data-exercicio="aula-03-ex3">
  <label class="exercicio-rotulo" for="aula-03-ex3-resposta">Sua resposta</label>
  <textarea id="aula-03-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-03-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-03-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-03-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Soma ponderada: `0.5×2 + (-1.0)×1 + 0.25 = 0.25`. Saída: `sigmoid(0.25) ≈ 0.562`.
    b) Soma: `0 + 0 + 0.25 = 0.25`, saída ≈ 0,562. O responsável é o **viés**: sem ele, a soma seria 0 e a sigmoid devolveria 0,5. É o viés que desloca o ponto de ativação.
    c) Peso `0` anula a entrada: ela deixa de influenciar a saída (o neurônio a ignora). Pesos iniciais todos iguais geram **simetria**: neurônios ocultos recebem gradientes iguais, permanecem iguais e a camada se comporta como um neurônio só.

## Exercício 4 — XOR e não linearidade

a) Explique por que um único neurônio não aprende XOR, por mais épocas que treine.
b) Uma rede com 10 camadas ocultas, mas **sem** função de ativação (ou com ativação identidade), aprende XOR? Por quê?
c) O que a camada oculta faz, geometricamente, para tornar XOR aprendível?

<div class="exercicio-form" data-exercicio="aula-03-ex4">
  <label class="exercicio-rotulo" for="aula-03-ex4-resposta">Sua resposta</label>
  <textarea id="aula-03-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-03-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-03-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-03-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Um neurônio traça uma fronteira **reta** (combinação linear das entradas), e os pontos do XOR — zeros e uns em cantos opostos — não são separáveis por uma reta. Mais épocas não mudam o que a arquitetura consegue representar: é underfitting estrutural.
    b) **Não.** Sem não linearidade, a composição de camadas lineares é uma única função linear, equivalente a um neurônio só. Profundidade sem ativação não aumenta a capacidade de representação.
    c) Ela **transforma o espaço** dos dados: cada neurônio oculto cria uma representação intermediária, e no espaço dessas ativações os pontos do XOR tornam-se separáveis por uma reta, que a camada de saída traça.

## Exercício 5 — Diagnosticando curvas de perda

Para cada cenário, diga o diagnóstico mais provável (platô normal, learning rate inadequada, overfitting ou underfitting) e a primeira ação que você tomaria:

a) Perda de treino caindo até quase zero; perda de validação subindo desde a época 50.
b) Perda vira `NaN` na terceira época.
c) Perda de treino e de validação altas e estáveis, mesmo após muitas épocas, num modelo muito pequeno para o problema.
d) Perda quase parada por mil épocas e depois despencando, como no exemplo da aula.

<div class="exercicio-form" data-exercicio="aula-03-ex5">
  <label class="exercicio-rotulo" for="aula-03-ex5-resposta">Sua resposta</label>
  <textarea id="aula-03-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-03-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-03-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-03-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Overfitting.** O modelo decorou o treino e piora em dados novos. Ações: parar mais cedo (early stopping), reduzir o modelo, conseguir mais dados ou regularizar.
    b) **Learning rate grande demais** (primeira suspeita): passos enormes fazem a perda explodir até `NaN`. Reduza a taxa e rode de novo.
    c) **Underfitting.** Modelo incapaz de representar o problema ou treino insuficiente. Aumente a capacidade (mais neurônios/camadas) ou treine mais, verificando se a perda responde.
    d) **Platô normal.** Gradientes pequenos no início, depois a rede encontra uma direção boa e a perda despenca — exatamente o comportamento do exemplo. Não conclua que quebrou só pelo começo lento; observe a curva inteira.

## Exercício 6 — Prático: mexendo na rede e decidindo onde rodar

a) Rode o exemplo como está e registre a perda nas épocas 0, 1.000, 2.000 e 10.000 e as previsões finais.
b) Mude `NEURONIOS_OCULTOS` para `1`, rode e explique o resultado com o Exercício 4.
c) Volte a 4 neurônios e teste `TAXA_APRENDIZAGEM` em `0.05` e em `5`. Descreva o efeito em cada caso.
d) Cenário de decisão: um app web precisa remover o fundo de fotos que o usuário envia, em tempo quase real, e as fotos são pessoais. Outro recurso resume documentos longos com um LLM grande. Para cada um, decida browser ou servidor e justifique com pelo menos dois critérios da aula (privacidade, latência, custo, offline, tamanho, performance, exposição dos pesos).

<div class="exercicio-form" data-exercicio="aula-03-ex6">
  <label class="exercicio-rotulo" for="aula-03-ex6-resposta">Sua resposta</label>
  <textarea id="aula-03-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-03-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-03-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-03-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Referência (seed fixa, resultado determinístico): perda ≈ 0,2527 na época 0, ≈ 0,2397 na época 1.000, ≈ 0,0049 na época 2.000 e ≈ 0,0002 na época 10.000. Previsões finais perto de 0,01 para `[0,0]` e `[1,1]`, e de 0,99 para `[0,1]` e `[1,0]` — 4/4 acertos.
    b) Com 1 neurônio oculto a rede **não converge** para XOR: a perda estaciona bem acima de zero e pelo menos um caso é classificado errado. É a prova prática do Exercício 4 — sem camada oculta de verdade, não há transformação de espaço suficiente.
    c) Com `0.05`, o treino anda muito mais devagar: em 10.000 épocas a rede ainda está no platô (perda ≈ 0,25, só 2/4 acertos). Com `5`, neste problema minúsculo ela converge até mais rápido (perda final ≈ 0,00003) — mas não generalize: passos grandes demais costumam oscilar ou divergir em problemas reais, e o resultado depende da seed. Learning rate é equilíbrio entre velocidade e estabilidade, e só a curva de perda diz se o valor está bom.
    d) Remoção de fundo: **browser** — fotos pessoais (privacidade: o dado não sai do dispositivo), resposta em tempo quase real (latência) e tarefa delimitada, viável com modelo pequeno. Resumo com LLM grande: **servidor** — o modelo é grande demais para baixar e rodar no aparelho do usuário com performance previsível, e os pesos não ficam expostos no cliente. Combinações também são aceitáveis se justificadas (ex.: pré-processamento leve no cliente, modelo pesado no servidor).
