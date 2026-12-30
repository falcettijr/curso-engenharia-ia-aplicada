# Exercícios — Módulo 1, Aula 9: Busca por significado (RAG, embeddings e o primeiro projeto)

Pré-requisitos: Aula 2, Aula 9 e JavaScript básico. O gabarito está em
`aula-09-gabarito.md` — tente antes de consultar.

## Exercício 1 — Desenhe os dois pipelines (conceitual)

Uma clínica quer um assistente que responde dúvidas de pacientes a
partir de 200 documentos internos (convênios, preparo de exames,
horários), atualizados toda semana.

1. Desenhe, em texto ou diagrama, o pipeline de indexação e o de
   consulta, nomeando o que entra e sai de cada etapa.
2. Em qual pipeline entra o filtro "paciente só vê documentos
   públicos; equipe vê também os internos"? Por quê?
3. Um documento de preparo de exame mudou. O que precisa acontecer
   para o assistente responder com a versão nova? O que acontece se
   ninguém fizer isso?

## Exercício 2 — Chunking com trade-off (aplicação)

Considere um manual de 80 páginas de uma impressora, com capítulos,
tabelas de códigos de erro e procedimentos passo a passo.

1. Proponha uma estratégia de chunking e justifique em relação a
   duas alternativas (por exemplo: página inteira e frases isoladas).
2. Um procedimento tem 12 passos e a exceção do passo 9 está numa
   nota no fim do capítulo. Que risco isso cria para a resposta?
   Como seu chunking mitiga?
3. Como você saberia, medindo, se os chunks estão grandes ou
   pequenos demais?

## Exercício 3 — Estenda o RAG de brinquedo (prático, com código)

Use `exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs`.

1. Rode o arquivo e registre os scores das quatro perguntas de teste.
2. Adicione um quinto documento fictício (tema livre, 3 parágrafos) e
   uma pergunta cuja resposta esteja nele. O chunk certo entrou no
   top-k? Em que posição?
3. Escreva uma paráfrase da sua pergunta sem nenhuma palavra em comum
   com o documento e rode pela linha de comando. O que aconteceu?
   Explique usando a diferença entre busca lexical e semântica.
4. Monte sua lista de perguntas de teste: 3 com resposta em trecho
   conhecido, 2 paráfrases e 2 fora do acervo. Rode todas e anote
   acertos de recuperação (chunk certo no top-k) separados dos
   acertos de resposta.

## Exercício 4 — Diagnóstico de erros (aplicação)

Para cada cenário, diga se o erro é de recuperação ou de geração (ou
de desenho) e proponha a correção:

a) Perguntam o prazo de troca e o sistema responde o prazo de
   entrega, citando o documento de entrega.
b) O chunk com a política certa está no prompt, mas a resposta cita
   um prazo que não aparece em nenhum trecho.
c) Perguntam sobre um assunto que a empresa não documentou e o
   sistema responde com o trecho menos irrelevante, sem avisar.
d) Um cliente externo recebe um trecho do manual interno de custos.
e) Depois de trocar o modelo de embeddings só para as perguntas
   novas, a busca passou a trazer trechos sem relação.

## Exercício 5 — Projeto: primeiro RAG com JS e Postgres (arquitetura)

Desenhe, em uma página, o primeiro RAG de um produto seu ou fictício
com JavaScript e Postgres (pgvector em visão geral, sem sintaxe
detalhada):

1. Que documentos entram, de onde vêm e com que metadados?
2. Qual estratégia de chunking, qual k e qual limiar inicial — e como
   você vai medir se estão bons?
3. Escreva o esqueleto do prompt de consulta, incluindo citação e
   "não encontrei".
4. Como documentos atualizados entram no índice?
5. Liste duas decisões que, se mudarem depois, obrigam reindexação
   ou mudam o comportamento inteiro — e como você as registraria.
