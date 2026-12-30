# Exercícios interativos — Módulo 1, Aula 1: De onde veio a IA: história e contexto

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-01">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Ordenar e justificar

Coloque em ordem cronológica e, para cada item, escreva uma frase dizendo
o que ele destravou ou revelou:

- AlexNet vence o ImageNet
- Conferência de Dartmouth
- "Attention Is All You Need"
- Teste de Turing
- Sistemas especialistas comerciais
- GPT-3 executa tarefas a partir do prompt
- Perceptron de Rosenblatt
- Deep Blue vence Kasparov

<div class="exercicio-form" data-exercicio="aula-01-ex1">
  <label class="exercicio-rotulo" for="aula-01-ex1-resposta">Sua resposta</label>
  <textarea id="aula-01-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-01-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-01-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-01-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Ordem correta:

    1. **Teste de Turing (1950)** — trocou a pergunta filosófica por um critério observável de comportamento.
    2. **Conferência de Dartmouth (1956)** — deu nome e programa de pesquisa ao campo.
    3. **Perceptron de Rosenblatt (1958)** — mostrou uma rede simples aprendendo pesos a partir de exemplos.
    4. **Sistemas especialistas comerciais (anos 1980)** — provaram que regras de especialistas viram produto em domínio estreito (e depois gargalo de manutenção).
    5. **Deep Blue vence Kasparov (1997)** — busca massiva + heurísticas + hardware vencem em domínio fechado e formal.
    6. **AlexNet vence o ImageNet (2012)** — provou a receita modelo grande + muitos dados + GPU para aprender representações.
    7. **"Attention Is All You Need" (2017)** — transformers destravaram linguagem em escala com atenção e treino paralelo.
    8. **GPT-3 via prompt (2020)** — modelo grande executando tarefas novas só com instruções e exemplos no texto.

## Exercício 2 — Qual abordagem para cada problema?

Para cada cenário, escolha a abordagem mais adequada entre **regra
explícita**, **ML clássico**, **deep learning** e **LLM**, justificando em
uma ou duas frases (considere custo, previsibilidade e tipo de dado):

a) Calcular o desconto de um pedido a partir de uma tabela comercial fixa.
b) Prever inadimplência a partir de uma planilha histórica de clientes.
c) Classificar fotos de produtos em categorias a partir de milhares de imagens rotuladas.
d) Resumir atas de reunião em texto livre e extrair tarefas e responsáveis.
e) Bloquear transações quando o valor passa de um limite definido por compliance.

<div class="exercicio-form" data-exercicio="aula-01-ex2">
  <label class="exercicio-rotulo" for="aula-01-ex2-resposta">Sua resposta</label>
  <textarea id="aula-01-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-01-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-01-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-01-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Regra explícita.** Tabela fixa, resultado determinístico e auditável; modelo só adicionaria custo e imprevisibilidade.
    b) **ML clássico.** Dado tabular histórico com rótulo; regressão ou árvores são eficientes, interpretáveis e baratas.
    c) **Deep learning.** Imagem crua em volume pede rede que aprende representações (convolucional ou transformer de visão).
    d) **LLM.** Texto livre variado, tarefa de linguagem aberta; com validação da saída e revisão onde o erro custa caro.
    e) **Regra explícita.** Limite de compliance exige decisão determinística, explicável e sem variação entre chamadas.

## Exercício 3 — Hype ou capacidade?

Uma startup anuncia: "Nosso agente autônomo resolve 100% do suporte da sua
empresa, sem humanos, a partir de amanhã." Liste pelo menos quatro
perguntas de engenharia que você faria antes de acreditar, usando os
critérios da aula (tarefa mensurável, erro, custo, dependência).

<div class="exercicio-form" data-exercicio="aula-01-ex3">
  <label class="exercicio-rotulo" for="aula-01-ex3-resposta">Sua resposta</label>
  <textarea id="aula-01-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-01-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-01-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-01-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Perguntas esperadas (quatro ou mais, nesta linha):

    1. Em que conjunto de casos reais vocês mediram "100%"? Qual a taxa de erro e de escalonamento para humano?
    2. O que acontece quando o agente erra: ele percebe, pede ajuda ou responde errado com confiança? Quem responde pelo erro?
    3. Quanto custa por atendimento resolvido, incluindo chamadas ao modelo, latência e supervisão?
    4. De qual modelo/fornecedor depende? O que acontece se preço, limite ou comportamento mudarem?
    5. Posso testar com meus dados históricos antes de contratar, com métrica combinada?

    Resposta fraca: aceitar o adjetivo ("autônomo", "100%") sem número, condição e custo.

## Exercício 4 — Prático: rodando o exemplo

Na pasta `exemplos/modulo-01/aula-01/`:

1. Rode `node linha-do-tempo.mjs` e anote os três maiores intervalos entre marcos.
2. Rode com `--era "Era dos LLMs"` e com `--desde 2010`; anote quantos marcos cada filtro exibe.
3. Adicione ao array `marcos` um marco de 2016 (AlphaGo) com era e resumo
   próprios, rode de novo e descreva o que mudou nos intervalos.
4. Modifique `filtrarPorEra` para aceitar parte do nome da era
   (ex.: `--era deep` deve encontrar "Deep Learning"). Cole o trecho alterado.

<div class="exercicio-form" data-exercicio="aula-01-ex4">
  <label class="exercicio-rotulo" for="aula-01-ex4-resposta">Sua resposta</label>
  <textarea id="aula-01-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-01-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-01-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-01-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Maiores intervalos da versão original: 17 anos (sistemas especialistas
       comerciais → Deep Blue), 11 anos (perceptron → limites do perceptron) e
       11 anos (limites do perceptron → sistemas especialistas).
    2. `--era "Era dos LLMs"` exibe 3 marcos (GPT-3, ChatGPT e modelos
       multimodais/ferramentas). `--desde 2010` exibe 7 marcos (2012, 2017,
       2018, 2020, 2022, 2023 e 2024).
    3. Ao adicionar AlphaGo (2016), ele entra entre AlexNet (2012) e
       transformers (2017); os intervalos vizinhos passam a 4 e 1 anos, sem
       alterar os três maiores intervalos históricos.
    4. Exemplo de alteração válida:

    ```js
    export function filtrarPorEra(lista, era) {
      const termo = era.toLowerCase();
      return lista.filter((m) => m.era.toLowerCase().includes(termo));
    }
    ```

## Exercício 5 — Explicando um inverno

Em um parágrafo (5 a 8 linhas), explique para um gestor sem formação
técnica por que aconteceu um dos invernos da IA e qual lição ele deixa
para quem compra tecnologia de IA hoje.

<div class="exercicio-form" data-exercicio="aula-01-ex5">
  <label class="exercicio-rotulo" for="aula-01-ex5-resposta">Sua resposta</label>
  <textarea id="aula-01-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-01-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-01-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-01-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Resposta-modelo (aceite variações com os mesmos elementos): no primeiro
    inverno, os pesquisadores prometeram máquinas que raciocinariam como gente
    em poucos anos, mas os sistemas só funcionavam em problemas de brinquedo e
    quebravam no mundo real; quando governos e empresas perceberam a distância
    entre promessa e entrega, cortaram o financiamento. A lição para hoje é
    comprar capacidade demonstrada em casos reais e mensuráveis, não promessa
    de palco — e desconfiar de quem promete 100% sem mostrar taxa de erro,
    custo e plano para quando o sistema errar.

## Exercício 6 — Conceitos sem confundir

Defina, em uma frase cada, e dê um exemplo: IA simbólica, machine
learning, deep learning, LLM e agente. Depois responda: todo LLM é deep
learning? Todo deep learning é LLM? Justifique.

<div class="exercicio-form" data-exercicio="aula-01-ex6">
  <label class="exercicio-rotulo" for="aula-01-ex6-resposta">Sua resposta</label>
  <textarea id="aula-01-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-01-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-01-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-01-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    - **IA simbólica**: conhecimento como símbolos e regras explícitas; ex.: sistema especialista de diagnóstico.
    - **Machine learning**: aprender padrões a partir de dados; ex.: prever inadimplência de uma planilha histórica.
    - **Deep learning**: ML com redes neurais profundas que aprendem representações; ex.: classificar imagens com rede convolucional.
    - **LLM**: modelo de linguagem grande pré-treinado em muito texto; ex.: resumir atas e extrair tarefas.
    - **Agente**: sistema em que o modelo planeja, chama ferramentas, observa e itera; ex.: assistente que busca documentos, roda código e entrega um relatório.

    Todo LLM é deep learning (é uma rede transformer profunda), mas nem todo
    deep learning é LLM: redes de visão e de fala, por exemplo, são deep
    learning sem serem modelos de linguagem.
