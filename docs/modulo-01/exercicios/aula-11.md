# Exercícios interativos — Módulo 1, Aula 11: Agentes em ação (panorama da automação avançada)

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-11">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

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

<div class="exercicio-form" data-exercicio="aula-11-ex1">
  <label class="exercicio-rotulo" for="aula-11-ex1-resposta">Sua resposta</label>
  <textarea id="aula-11-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-11-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-11-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-11-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Chatbot.** O modelo responde mensagens e a pessoa conduz a
       conversa; não há ação sobre sistemas nem decisão de próximos passos
       pelo modelo.
    b) **Workflow.** Há LLM e ferramentas, mas o caminho — classificar,
       desviar conforme o assunto, gerar ou preencher — está pré-definido no
       código. Quem decide o próximo passo é o programa, não o modelo.
    c) **Agente.** O objetivo é aberto, o número e a ordem das consultas
       dependem do que for encontrado, e é o modelo quem escolhe cada
       próximo passo até concluir.
    d) **Nem chatbot nem agente: assistência pontual.** A sugestão completa
       o trecho atual sem decidir sequência nenhuma; quem conduz é você. É a
       forma menos autônoma do espectro de agentes de codificação.

## Exercício 2 — Desenhe o loop (aplicação)

Para a tarefa "atualizar as dependências desatualizadas deste projeto e
garantir que nada quebrou", desenhe um agente em papel:

1. Qual é o objetivo, formulado com critério de aceitação verificável?
2. Quais ferramentas você ofereceria? Separe leitura e escrita.
3. Quais guardrails e critérios de parada você imporia?
4. Em que ponto(s) o humano entra no circuito? Por quê ali, e não em
   todos os passos?
5. Qual feedback objetivo permite ao agente se corrigir sozinho?

<div class="exercicio-form" data-exercicio="aula-11-ex2">
  <label class="exercicio-rotulo" for="aula-11-ex2-resposta">Sua resposta</label>
  <textarea id="aula-11-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-11-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-11-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-11-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Resposta-modelo (outras formulações são aceitáveis, desde que cubram os
    cinco pontos):

    1. Objetivo verificável: "atualizar as dependências desatualizadas para
       as versões mais recentes compatíveis, com a suíte de testes completa
       passando e sem alterar a API pública do projeto".
    2. Leitura: listar dependências e versões, ler o manifesto do projeto e
       notas de versão, buscar usos no código. Escrita: editar o manifesto,
       rodar a instalação, rodar os testes — escrita restrita aos arquivos
       do projeto, numa cópia/branch de trabalho.
    3. Guardrails: limite de passos e de tempo; proibido atualizar
       dependência com mudança incompatível conhecida sem aprovação; nada de
       publicar/deploy; log de cada decisão e comando. Parada: testes
       passando com tudo atualizado, limite estourado ou erro repetido na
       mesma dependência.
    4. Humano no circuito: aprovar a lista de atualizações antes de aplicar
       (ou ao menos as de maior risco) e revisar o resultado final antes de
       integrar. Não a cada passo, porque aprovar dezenas de microdecisões
       destrói o ganho e treina aprovação sem leitura; o risco se concentra
       no plano e na integração.
    5. Feedback objetivo: a suíte de testes (e o compilador/linter) diz, sem
       opinião, se uma atualização quebrou algo — é o sinal que permite ao
       agente desfazer, ajustar ou parar.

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

<div class="exercicio-form" data-exercicio="aula-11-ex3">
  <label class="exercicio-rotulo" for="aula-11-ex3-resposta">Sua resposta</label>
  <textarea id="aula-11-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-11-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-11-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-11-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. 0,95⁵ ≈ 0,77, ou seja, cerca de **77%** para 5 passos.
       0,95²⁰ ≈ 0,36, cerca de **36%** para 20 passos. A confiabilidade
       total é o produto da confiabilidade de cada passo, e cai rápido com
       o comprimento da tarefa.
    2. Porque limite maior, sem verificador, só dá mais passos para o
       desvio se acumular e contaminar os passos seguintes — além de custar
       mais e demorar mais. O problema da tarefa longa não é falta de
       tentativas; é falta de detecção e correção do erro no caminho.
    3. Exemplos: inserir verificadores objetivos entre etapas (testes,
       validações, conferência contra uma fonte); encurtar o loop,
       quebrando a tarefa em subtarefas com critério de aceitação próprio;
       melhorar as ferramentas e suas mensagens de erro para o feedback ser
       mais informativo; colocar humano nos pontos de maior risco. Quaisquer
       duas bem justificadas valem.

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

<div class="exercicio-form" data-exercicio="aula-11-ex4">
  <label class="exercicio-rotulo" for="aula-11-ex4-resposta">Sua resposta</label>
  <textarea id="aula-11-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-11-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-11-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-11-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Primeira execução: conclui em **5 ações** (rodar testes, buscar,
       ler, aplicar patch, rodar testes de novo). Segunda, com limite de 3
       passos: é interrompida no meio, com a mensagem de limite atingido, e
       devolve o controle.
    2. O guardrail bloqueia a escrita fora da lista permitida e o feedback
       volta como `BLOQUEADO pelo guardrail`. O "cérebro" de regras não tem
       nenhuma regra que interprete esse feedback — ele só sabe que o patch
       não foi aplicado —, então repete a mesma ação até o limite de passos.
       É a versão de brinquedo de um problema real: feedback que o agente
       não sabe interpretar vira loop, e quem salva é o critério de parada.
       (Num agente com LLM, o modelo poderia ler a mensagem e corrigir o
       caminho — se a mensagem for informativa.)
    3. É preciso registrar no estado que a ferramenta já foi usada (por
       exemplo, `estado.consultouChangelog = true` em
       `registrarFeedback`) e condicionar a decisão a essa marca. Sem
       memória do que já foi feito, a regra "chamar antes do patch" dispara
       em toda volta e o loop não avança — memória da tarefa é o que impede
       repetição infinita.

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

<div class="exercicio-form" data-exercicio="aula-11-ex5">
  <label class="exercicio-rotulo" for="aula-11-ex5-resposta">Sua resposta</label>
  <textarea id="aula-11-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-11-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-11-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-11-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Script sem IA** (ou workflow trivial). Consulta e formato são
       fixos: passos totalmente previsíveis, nenhum julgamento envolvido.
       Agente aqui é complexidade sem benefício.
    b) **Chatbot com fonte** (a página de perguntas frequentes como
       contexto/RAG, Aula 9). A resposta é texto e a pessoa conduz; não há
       sequência de ações a decidir.
    c) **Agente** — o caso legítimo. O número de arquivos e os ajustes
       dependem do que os testes apontarem, há feedback objetivo (a suíte)
       para se corrigir, e o valor da tarefa paga o loop, com humano
       revisando o resultado.
    d) **Workflow ou chamada única com validação.** Layout fixo, campos
       conhecidos, caminho desenhável; o cuidado aqui é validar a extração
       (formato do CPF, valor numérico) antes de lançar no financeiro, não
       delegar decisões ao modelo.
