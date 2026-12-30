# Exercícios — Módulo 1, Aula 8: MCP e automação no dia a dia (panorama)

Pré-requisitos: Aula 8 e JavaScript básico. O gabarito está em
`aula-08-gabarito.md` — tente antes de consultar.

## Exercício 1 — Conte as integrações (conceitual)

Uma empresa usa 4 aplicações de IA (editor com assistente, chat interno,
script de suporte e painel de gestão) e quer conectar todas a 5 serviços
(repositório, documentação, chamados, banco de leitura e agenda).

1. Sem protocolo comum, quantas integrações aplicação–serviço existem no
   pior caso? E com um protocolo comum, quantas implementações de cada lado?
2. Entra um sexto serviço. Quantas integrações novas surgem em cada desenho?
3. Além de escrever código, cite dois custos de manutenção que o desenho
   N×M multiplica.

## Exercício 2 — Tool, resource ou prompt? (conceitual)

Classifique cada capacidade oferecida por um servidor hipotético e
justifique em uma frase:

a) `buscar_chamados(termo, limite)` — retorna chamados que combinam com o termo.
b) O conteúdo atual do arquivo `CONTRIBUTING.md` do projeto, para leitura.
c) "Revisar pull request" — roteiro pronto que pede diff, aplica o checklist
   do time e devolve comentários neste formato.
d) `criar_chamado(titulo, descricao, prioridade)` — abre um chamado novo.
e) O esquema das tabelas do banco de leitura, para o modelo montar consultas.
f) "Resumir reunião" — modelo de interação que recebe a transcrição e
   devolve decisões, responsáveis e prazos.

## Exercício 3 — Estenda a simulação (prático, com código)

Use `exemplos/modulo-01/aula-08/servidor-de-ferramentas-de-brinquedo.mjs`.
Lembrete: é simulação didática, não MCP real.

1. Rode o arquivo e registre quais chamadas foram aceitas e quais foram
   recusadas, com o motivo de cada recusa.
2. Adicione a ferramenta `contar_palavras`, com `texto` obrigatório
   (string, mínimo 1) e schema fechado. Chame-a com um texto válido e
   confira o resultado e o log.
3. Faça três chamadas inválidas à sua ferramenta: sem o campo obrigatório,
   com tipo errado e com um campo extra. As três devem ser recusadas sem
   executar. Se alguma passar, corrija o schema ou a validação.
4. Reescreva a descrição de `buscar_na_documentacao` de forma vaga
   ("mexe com documentação") e explique, em duas ou três frases, que
   escolha errada um modelo poderia fazer com essa descrição. Restaure a
   descrição original ao terminar.

## Exercício 4 — Desenhe um fluxo de automação (aplicação)

Cenário: toda segunda de manhã, o time quer um resumo dos chamados abertos
na semana anterior, agrupados por tema, publicado num canal interno —
mas nada pode ser publicado sem um humano ver antes.

1. Desenhe o fluxo com gatilho, passos, verificação e ponto de aprovação
   humana. Diga quais passos são determinísticos e qual (se algum) usa modelo.
2. Onde entra a idempotência nesse fluxo? O que aconteceria se ele rodasse
   duas vezes na mesma segunda sem esse cuidado?
3. O passo de busca retorna 400 chamados, muito mais que o normal. O que o
   fluxo deve fazer — e por que "seguir mesmo assim" é a pior opção?

## Exercício 5 — Auditoria de uma conexão proposta (aplicação)

Um colega quer conectar ao assistente do editor um servidor de terceiro,
desconhecido, que oferece uma única tool: `executar_comando(comando)`,
"roda qualquer comando no seu terminal e retorna a saída". Ele argumenta
que "é só não pedir nada perigoso".

1. Avalie a proposta pelos quatro riscos da aula: permissão, dados, custo
   e confiança.
2. Por que o argumento do colega não se sustenta, mesmo que ele seja
   cuidadoso? Relacione com quem propõe as chamadas e com o conteúdo que
   ferramentas retornam.
3. Proponha uma alternativa mais segura para o objetivo provável dele
   (rodar testes e comandos do projeto pelo assistente), com pelo menos
   três restrições concretas.

## Exercício 6 — Interativo, automatizar ou não automatizar? (decisão)

Para cada tarefa, decida: uso interativo com ferramentas, fluxo de
automação com aprovação, automação sem supervisão ou não automatizar.
Justifique pelo custo do erro e pela verificabilidade do resultado.

a) Gerar casos de teste para uma função nova, revisados por você antes do commit.
b) Publicar em produção sempre que o assistente julgar o diff "seguro".
c) Resumir, toda manhã, os chamados novos e deixar o rascunho pronto para você enviar.
d) Apagar automaticamente arquivos que o assistente classificar como "temporários".
e) Consultar a documentação vigente da biblioteca antes de responder como usar uma função.
