# Gabarito — Módulo 1, Aula 11: Agentes em ação (panorama da automação avançada)

## Exercício 1 — Chatbot, workflow ou agente?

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

## Exercício 2 — Desenhe o loop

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

## Exercício 3 — Custo e erro composto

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

## Exercício 4 — Rode e quebre o exemplo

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

## Exercício 5 — Agente é exagero?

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
