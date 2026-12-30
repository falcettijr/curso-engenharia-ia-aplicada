# Exercícios — Módulo 1, Aula 6: Prompts que funcionam: o básico bem feito

Pré-requisitos: Aula 2 (tokens, contexto e alucinação), Aula 6 e JavaScript
básico. O gabarito está em `aula-06-gabarito.md` — tente antes de consultar.
Nos exercícios de reescrita, não existe uma única resposta certa: o gabarito
mostra uma reescrita comentada e os critérios para julgar a sua.

## Exercício 1 — Diagnóstico: qual parte falta? (conceitual)

Para cada prompt fraco abaixo, identifique quais das cinco partes da
anatomia (contexto, tarefa, restrições, formato de saída, exemplos) estão
ausentes ou ambíguas, e qual problema concreto isso tende a causar na
resposta.

a) `melhora esse código`
b) `escreve uma função que busca usuários no banco e retorna ordenado`
c) `explica recursão`
d) `documenta esse módulo, faz um texto bem completo e detalhado sobre tudo que ele faz e poderia fazer`
e) `corrige o bug da tela de login e também aproveita e refatora o CSS e adiciona dark mode`

## Exercício 2 — Reescreva o prompt de codar (aplicação)

Reescreva o prompt abaixo usando as cinco partes da anatomia. Cenário que
você pode assumir: API em Node.js com JavaScript puro, já existe
`src/rotas/pedidos.js`, e a lista de pedidos vem de um array em memória
por enquanto.

> `faz um endpoint que lista pedidos com paginação`

Sua reescrita deve deixar explícitos, no mínimo: onde o código entra, o
que a paginação recebe e devolve, o que não deve ser alterado, o formato
da resposta do assistente e um exemplo de entrada → saída.

## Exercício 3 — Reescreva o prompt de debugar (aplicação)

Um colega colou num assistente apenas isto:

> `meu formulário não salva, dá erro no console, arruma aí`

1. Liste as informações que faltam para o modelo ter chance de diagnosticar
   (pense no padrão "debugar" da aula).
2. Escreva o prompt completo que você mandaria no lugar, inventando um
   cenário plausível e coerente (trecho mínimo, erro, esperado vs.
   observado, o que já foi tentado) e pedindo hipóteses antes da correção.

## Exercício 4 — Reescreva para documentar e para aprender (aplicação)

a) Reescreva `documenta essa função` para uma função `calcularFrete(pesoKg,
distanciaKm)` de um e-commerce, definindo público, formato e a restrição
que evita documentação inventada.
b) Reescreva `explica o que é uma Promise` para alguém que já programa
JavaScript com callbacks há um ano, de forma que a resposta termine com
verificação do entendimento de quem perguntou.

## Exercício 5 — Few-shot: mostre o padrão (conceitual + prático)

Você quer que o assistente gere mensagens de commit no padrão do seu time,
mas descrever o padrão em palavras saiu confuso nas tentativas anteriores.

1. Escreva um prompt zero-shot tentando descrever o padrão e aponte onde a
   descrição fica ambígua.
2. Reescreva usando few-shot básico: 3 exemplos de mudança → mensagem,
   cobrindo um caso típico, um de correção de bug e um de borda (ex.:
   mudança só de documentação).
3. Explique por que os exemplos tendem a funcionar melhor que a descrição
   — usando o mecanismo da Aula 2, não "porque sim".

## Exercício 6 — Valide com o exemplo executável (prático, com código)

Use `exemplos/modulo-01/aula-06/construtor-prompts.mjs`.

1. Rode o arquivo e registre as notas do prompt fraco e do bem feito.
2. Transcreva sua reescrita do Exercício 2 para um objeto de partes
   (`contexto`, `tarefa`, `restricoes`, `formato`, `exemplos`), valide com
   `validarPrompt` e registre a nota. Se algum item reprovar, corrija a
   parte correspondente — não o validador — e rode de novo.
3. A nota alta garante que a resposta do modelo virá certa? Responda em
   2–3 frases, dizendo o que o checklist mede e o que continua sendo sua
   responsabilidade.

## Exercício 7 — Verificação da saída (aplicação)

O assistente devolveu uma função que "funciona" no exemplo que ele mesmo
mostrou, usando um método de uma biblioteca que você não reconhece, e
afirmou que ela trata todos os casos de borda.

1. Liste, em ordem, as verificações que você faz antes de commitar esse
   código.
2. Para cada verificação, diga o que ela é capaz de pegar que as outras
   não pegam.
3. Escreva o prompt de iteração que você mandaria de volta se o método
   citado não existisse na documentação oficial — corrigindo sem
   recomeçar a conversa do zero.
