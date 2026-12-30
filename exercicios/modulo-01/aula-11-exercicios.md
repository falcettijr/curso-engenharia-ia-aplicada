# Exercícios — Módulo 1, Aula 11: Agentes em ação (panorama da automação avançada)

Pré-requisitos: Aulas 1–11 do Módulo 1 e JavaScript básico. O gabarito
está em `aula-11-gabarito.md` — tente antes de consultar.

## Exercício 1 — Chatbot, workflow ou agente? (conceitual)

Classifique cada sistema e justifique pelo critério da aula (quem decide
o próximo passo):

a) Uma página de ajuda em que o usuário conversa com um assistente que
   responde perguntas sobre o produto, sem acessar nenhum sistema.
b) Um programa que, ao receber um e-mail, classifica o assunto com um
   LLM; se for reclamação, gera um resumo e um rascunho de resposta; se
   for orçamento, extrai os itens e preenche uma planilha. A ordem e os
   desvios estão escritos no código.
c) Um sistema que recebe "investigue por que as vendas caíram nesta
   semana", consulta relatórios, cruza com o calendário de campanhas,
   faz novas consultas a partir do que encontra e entrega um relatório
   com hipóteses.
d) Um assistente no editor que completa a linha de código que você está
   escrevendo.

## Exercício 2 — Desenhe o loop (aplicação)

Para a tarefa "atualizar as dependências desatualizadas deste projeto e
garantir que nada quebrou", desenhe um agente em papel:

1. Qual é o objetivo, formulado com critério de aceitação verificável?
2. Quais ferramentas você ofereceria? Separe leitura e escrita.
3. Quais guardrails e critérios de parada você imporia?
4. Em que ponto(s) o humano entra no circuito? Por quê ali, e não em
   todos os passos?
5. Qual feedback objetivo permite ao agente se corrigir sozinho?

## Exercício 3 — Custo e erro composto (cálculo)

Suponha, só para estimar, que cada passo de um agente acerta com
probabilidade de 95% e que os passos são independentes.

1. Qual a probabilidade de uma tarefa de 5 passos atravessar sem nenhum
   desvio? E uma de 20 passos?
2. Um colega propõe "resolver" a tarefa longa aumentando o limite de
   passos de 20 para 60, sem nenhum verificador no caminho. Por que isso
   pode piorar o resultado em vez de melhorar?
3. Cite duas mudanças de desenho que atacam o erro composto sem trocar
   de modelo.

## Exercício 4 — Rode e quebre o exemplo (prático, com código)

Use `exemplos/modulo-01/aula-11/agente-de-brinquedo.mjs`.

1. Rode o arquivo e registre quantas ações a primeira execução usou e o
   que aconteceu na segunda.
2. Troque o caminho do patch para `"src/outro.js"`, rode de novo e
   explique, usando os conceitos da aula, por que o agente não se
   recupera sozinho dessa vez. Desfaça a alteração.
3. Adicione uma ferramenta simulada nova (por exemplo, `consultarChangelog`)
   e faça o "cérebro" chamá-la uma vez antes do patch. O que você
   precisou mudar no estado para o loop não chamá-la infinitamente?

## Exercício 5 — Agente é exagero? (decisão)

Para cada tarefa, escolha o desenho mais simples que resolve (script sem
IA, chatbot, workflow ou agente) e justifique com as três perguntas da
aula:

a) Gerar, toda segunda-feira, o relatório de vendas da semana anterior
   sempre no mesmo formato, a partir de uma consulta fixa.
b) Responder dúvidas de clientes sobre o horário de funcionamento,
   usando uma página de perguntas frequentes.
c) Migrar um módulo legado para uma biblioteca nova, ajustando o que os
   testes apontarem, arquivo por arquivo, sem saber de antemão quantos
   arquivos serão afetados.
d) Extrair nome, CPF e valor de notas fiscais sempre no mesmo layout,
   para lançar num sistema financeiro.
