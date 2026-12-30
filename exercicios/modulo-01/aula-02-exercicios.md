# Exercícios — Módulo 1, Aula 2: LLMs por dentro (transformers, embeddings e attention)

Pré-requisitos: Aula 1, Aula 2 e JavaScript básico. O gabarito está em
`aula-02-gabarito.md` — tente antes de consultar.

## Exercício 1 — Tokens não são palavras (conceitual)

Considere os trechos abaixo:

a) `const resultadoDaConsulta = await buscarUsuariosAtivos();`
b) "A reunião de amanhã foi remarcada para quinta-feira."
c) "anticonstitucionalissimamente"

1. Para cada trecho, estime se o número de tokens tende a ser maior,
   menor ou parecido com o número de palavras. Justifique.
2. Um colega pede ao modelo para contar quantas letras "s" há em
   "anticonstitucionalissimamente" e ele erra. Explique o erro usando
   o conceito de tokenização, sem dizer que o modelo "é burro".
3. Por que um prompt em português pode custar mais que o equivalente
   em inglês, mesmo com o mesmo significado?

## Exercício 2 — Similaridade de cosseno na mão (conceitual + cálculo)

Dados os vetores de brinquedo `gato = [0, 0.3, 0.95, 0.9, 0, 0]` e
`cachorro = [0, 0.4, 0.95, 0.95, 0, 0]` (dimensões da Aula 2):

1. Calcule o produto escalar dos dois vetores.
2. Calcule a norma (comprimento) de cada um.
3. Calcule a similaridade de cosseno e interprete o valor.
4. Se um terceiro vetor tivesse similaridade 0 com `gato`, o que isso
   significaria geometricamente? E similaridade −1?

## Exercício 3 — Estenda o exemplo prático (prático, com código)

Use `exemplos/modulo-01/aula-02/embeddings-e-attention.mjs`.

1. Rode o arquivo e registre os vizinhos de "rei", "gato" e
   "computador" e os pesos de attention de "ele".
2. Adicione as palavras "princesa" e "notebook" ao objeto
   `embeddings`, com valores coerentes nas seis dimensões. Rode de novo
   e anote os vizinhos de cada uma. Os resultados fazem sentido?
   Se não, ajuste os valores e explique o que mudou.
3. Teste a analogia `rainha − mulher + homem`. Qual palavra aparece?
   Isso era esperado? Por quê?
4. Na parte de attention, altere a query de "ele" para favorecer a
   dimensão "lugar/objeto" e reduzir "ser vivo". O que acontece com os
   pesos de "gato" e "telhado"? Relacione com a ideia de que contexto
   muda interpretação.

## Exercício 4 — Diagnóstico de cenários (aplicação)

Para cada cenário, identifique o conceito da aula que explica o
problema e proponha uma correção de engenharia:

a) Um chatbot de suporte inventa, com confiança, uma política de
   reembolso que a empresa nunca teve.
b) Uma aplicação cola o histórico inteiro de 200 mensagens em todo
   prompt; a conta mensal e a latência disparam.
c) Numa conversa longa, o assistente "esquece" uma instrução dada no
   início.
d) Um extrator de dados de notas fiscais, com temperatura alta, ora
   devolve JSON válido, ora devolve texto livre com valores diferentes.

## Exercício 5 — Decisões de configuração (aplicação)

Para cada tarefa, escolha temperatura (baixa, média ou alta) e
estratégia de contexto, justificando pelo mecanismo do modelo:

a) Classificar e-mails de suporte em 5 categorias fixas.
b) Gerar 10 slogans diferentes para uma campanha.
c) Responder perguntas sobre um contrato de 80 páginas fornecido pela
   empresa.
d) Conversar com um usuário sobre o pedido dele, mantendo o histórico
   da conversa atual.

## Exercício 6 — Proprietário ou pesos abertos? (decisão)

Uma clínica quer um assistente interno que resume prontuários. Os dados
não podem sair da infraestrutura da clínica. Outra empresa, uma
startup, quer o melhor modelo possível para gerar código, sem equipe
de infraestrutura. Para cada caso, indique o campo mais adequado
(proprietário via API ou pesos abertos) e dois trade-offs da escolha.
Cite um cuidado com licenças no caso dos pesos abertos.
