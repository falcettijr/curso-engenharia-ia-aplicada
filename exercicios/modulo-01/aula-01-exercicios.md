# Exercícios — Módulo 1, Aula 1: De onde veio a IA: história e contexto

Responda com suas palavras. O gabarito está em arquivo separado
(`aula-01-gabarito.md`); tente antes de consultar.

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

## Exercício 2 — Qual abordagem para cada problema?

Para cada cenário, escolha a abordagem mais adequada entre **regra
explícita**, **ML clássico**, **deep learning** e **LLM**, justificando em
uma ou duas frases (considere custo, previsibilidade e tipo de dado):

a) Calcular o desconto de um pedido a partir de uma tabela comercial fixa.
b) Prever inadimplência a partir de uma planilha histórica de clientes.
c) Classificar fotos de produtos em categorias a partir de milhares de imagens rotuladas.
d) Resumir atas de reunião em texto livre e extrair tarefas e responsáveis.
e) Bloquear transações quando o valor passa de um limite definido por compliance.

## Exercício 3 — Hype ou capacidade?

Uma startup anuncia: "Nosso agente autônomo resolve 100% do suporte da sua
empresa, sem humanos, a partir de amanhã." Liste pelo menos quatro
perguntas de engenharia que você faria antes de acreditar, usando os
critérios da aula (tarefa mensurável, erro, custo, dependência).

## Exercício 4 — Prático: rodando o exemplo

Na pasta `exemplos/modulo-01/aula-01/`:

1. Rode `node linha-do-tempo.mjs` e anote os três maiores intervalos entre marcos.
2. Rode com `--era "Era dos LLMs"` e com `--desde 2010`; anote quantos marcos cada filtro exibe.
3. Adicione ao array `marcos` um marco de 2016 (AlphaGo) com era e resumo
   próprios, rode de novo e descreva o que mudou nos intervalos.
4. Modifique `filtrarPorEra` para aceitar parte do nome da era
   (ex.: `--era deep` deve encontrar "Deep Learning"). Cole o trecho alterado.

## Exercício 5 — Explicando um inverno

Em um parágrafo (5 a 8 linhas), explique para um gestor sem formação
técnica por que aconteceu um dos invernos da IA e qual lição ele deixa
para quem compra tecnologia de IA hoje.

## Exercício 6 — Conceitos sem confundir

Defina, em uma frase cada, e dê um exemplo: IA simbólica, machine
learning, deep learning, LLM e agente. Depois responda: todo LLM é deep
learning? Todo deep learning é LLM? Justifique.
