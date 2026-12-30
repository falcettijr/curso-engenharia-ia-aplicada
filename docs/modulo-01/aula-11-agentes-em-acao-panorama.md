# Módulo 1 — Aula 11: Agentes em ação — um panorama da automação avançada

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 11 — Agentes em ação: um panorama da automação avançada
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático
**Pré-requisitos:** Aulas 1–10 deste módulo, em especial a Aula 2 (como um LLM funciona), a Aula 7 (IA no editor), a Aula 8 (panorama de MCP) e a Aula 9 (panorama de RAG); JavaScript básico
**Nível:** iniciante em IA, intermediário em programação

Última aula do Módulo 1 e, como as Aulas 8 e 9, um **panorama**: reconhecer o que é um agente, como ele decide em etapas e quando é a ferramenta certa — não construir um agente de produção, que é o Módulo 4. Agentes amarram o módulo: modelo (Aulas 2 e 3), prompts (Aula 6), IA no editor (Aula 7), conexão com sistemas (Aula 8) e conhecimento externo (Aula 9) passam a trabalhar em ciclo, com o modelo decidindo o próximo passo.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Diferenciar chatbot, workflow e agente pelo critério de quem decide o próximo passo.
2. Descrever o loop percepção → raciocínio → ação → feedback e o papel das ferramentas nele.
3. Distinguir, em visão geral, contexto, memória da tarefa e memória de longo prazo.
4. Explicar por que autonomia exige guardrails e humano no circuito.
5. Estimar como custo, latência e erro se compõem ao longo dos passos de um agente.
6. Decidir se uma tarefa pede agente, workflow ou chamada simples; situar a aula no mapa do Módulo 1 e na ponte para o Módulo 2.

## Por que isso importa

"Agente" virou a palavra da moda em IA, usada para quase tudo: de um chatbot com um botão a mais até sistemas que passam horas executando tarefas sozinhos. Para quem programa, o risco é duplo. O primeiro é comprar o rótulo: montar uma arquitetura complexa, cara e difícil de depurar para uma tarefa que uma chamada simples ao modelo — ou um script comum, sem IA nenhuma — resolveria melhor. O segundo é o oposto: tratar um agente de verdade como chatbot, sem limite de passos, sem registro do que ele fez e sem aprovação humana antes de ele apagar, enviar ou publicar alguma coisa.

Agentes que escrevem código são o exemplo mais próximo da sua rotina: você pede "corrija este bug" e recebe uma alteração pronta para revisão, com testes rodados no caminho. Entender o mecanismo muda como você delega trabalho a essas ferramentas e como julga o resultado — e é a base do Módulo 3 (MCP) e do Módulo 4 (agentes em profundidade).

## Conceitos

### Chatbot, workflow e agente: quem decide o próximo passo?

O critério é **quem controla o fluxo**. Num **chatbot**, o modelo responde e para; quem decide o depois é a pessoa. Há histórico no contexto, mas nenhuma ação sobre o mundo: só texto.

Num **workflow**, o caminho é pré-definido no código: classificar o e-mail; se for reclamação, resumir e gerar rascunho; se for orçamento, extrair os itens. O LLM entra em pontos específicos, mas ordem e desvios foram escritos por você — comportamento previsível, depuração seguindo o desenho.

Num **agente**, quem decide o próximo passo é o próprio modelo, em tempo de execução. Você entrega um objetivo ("corrija o bug do desconto e prove com os testes"), ferramentas que ele pode usar e limites; ele escolhe a sequência: rodar os testes, ler um arquivo, editar outro, rodar os testes de novo. O número de passos não é conhecido de antemão, porque depende do que ele encontrar. É essa decisão dinâmica — e não "usar ferramentas" isoladamente — que caracteriza um agente.

| | Chatbot | Workflow | Agente |
|---|---|---|---|
| Quem decide o próximo passo | A pessoa | O código (caminho fixo) | O modelo, a cada passo |
| Age sobre sistemas externos | Não | Sim, nos pontos previstos | Sim, escolhendo quando e como |
| Número de passos | 1 resposta por mensagem | Conhecido pelo desenho | Desconhecido até executar |
| Previsibilidade | Alta | Alta | Menor; varia entre execuções |
| Custo e latência típicos | Baixos | Moderados e estimáveis | Maiores e variáveis |

Na prática, os três convivem num mesmo produto. A pergunta de engenharia nunca é "agente ou nada?", e sim "quanta decisão eu preciso delegar ao modelo nesta tarefa?".

### O loop do agente: perceber, raciocinar, agir, receber feedback

Um agente trabalha em ciclo, e em cada volta quatro coisas acontecem. Na **percepção**, ele recebe o estado atual: o objetivo, o que já foi feito e o resultado da última ação. No **raciocínio**, o modelo avalia esse estado e escolhe a próxima ação — ou conclui que o objetivo foi atingido, ou que está travado. Na **ação**, a escolha é executada de verdade: uma ferramenta é chamada, um arquivo é editado. No **feedback**, o resultado volta para o contexto — a saída dos testes, o conteúdo do arquivo, o erro da API — e vira a percepção da volta seguinte.

```mermaid
flowchart TD
    O[Objetivo + limites] --> P[Percepção<br/>estado atual e histórico]
    P --> R[Raciocínio<br/>o modelo escolhe a próxima ação]
    R --> D{Objetivo atingido<br/>ou limite estourado?}
    D -->|sim| F[Fim: entrega o resultado<br/>ou devolve o controle]
    D -->|não| G[Guardrails<br/>a ação é permitida?]
    G -->|bloqueada / pede aprovação| H[Humano no circuito]
    H --> P
    G -->|permitida| A[Ação<br/>chama uma ferramenta]
    A --> FB[Feedback<br/>resultado ou erro da ferramenta]
    FB --> P
```

Dois detalhes: o raciocínio é refeito a cada volta, com informação nova — é isso que permite reagir ao imprevisto em vez de executar um roteiro cego. E o loop precisa de **critérios de parada** explícitos (objetivo atingido, limite de passos, tempo ou custo, erro repetido). Sem eles, um agente confuso entra em *runaway loop*, gastando tempo e dinheiro sem progredir. Limite de passos é parte do desenho, não detalhe.

### Ferramentas: as mãos do agente

Um LLM, sozinho, só produz texto (Aula 2). **Ferramentas** (*tools*) são as funções que o seu programa oferece ao modelo para ele agir e observar: buscar no código, ler e editar arquivos, rodar testes, consultar um banco, chamar uma API. Cada ferramenta é descrita por nome, finalidade e parâmetros; quando o modelo decide usá-la, emite uma chamada estruturada (ferramenta + argumentos), o seu código executa a função e devolve o resultado, que entra no contexto para a próxima decisão. Esse mecanismo é o *function calling* / *tool use*, aprofundado no Módulo 4; e o MCP, visto em panorama na Aula 8, é um protocolo para padronizar como essas ferramentas são oferecidas, aprofundado no Módulo 3.

A qualidade das ferramentas decide boa parte da qualidade do agente: nome claro, parâmetros bem descritos e erro informativo ("arquivo não encontrado; arquivos próximos: …") permitem ao modelo se corrigir na volta seguinte; erro mudo ("falhou") empurra para tentativa e erro, e cada tentativa custa um passo. E oferecer a ferramenta é decisão sua: um agente que só pode **consultar** pedidos é muito mais seguro que um que pode **cancelar** e **reembolsar** — a lista de ferramentas é, ela mesma, um guardrail.

### Memória e contexto, em visão geral

"Memória" de agente é um termo guarda-chuva para três coisas diferentes. A primeira é a **janela de contexto** (Aula 2): tudo o que o modelo enxerga na chamada atual — instruções, objetivo, histórico de ações e resultados. É a memória de trabalho, e tem tamanho finito: numa tarefa longa, o histórico cresce, custa mais a cada passo e eventualmente precisa ser resumido ou cortado, com perda de detalhe. A segunda é a **memória da tarefa**: o registro estruturado do que já foi feito e descoberto (arquivos lidos, hipóteses descartadas), guardado pelo programa fora do modelo e injetado no contexto conforme a necessidade. A terceira é a **memória de longo prazo**, entre tarefas e sessões: preferências do usuário, fatos sobre o projeto, lições de execuções anteriores, geralmente num banco de dados — muitas vezes com busca por significado, reaproveitando embeddings (Aula 2) e a ideia de RAG (Aula 9).

O ponto do panorama é um só: o modelo não "lembra" entre chamadas; tudo o que parece memória é o seu programa guardando informação e recolocando-a no contexto na hora certa (o como, em profundidade, é o Módulo 4). Contexto é escasso e pago por token: despejar tudo em toda chamada deixa o agente caro, lento e menos focado.

### Autonomia com guardrails e humano no circuito

Autonomia não é um interruptor, é um **grau**. Na ponta contida, o agente só sugere e a pessoa executa. Um degrau acima, ele executa ações reversíveis sozinho (ler, buscar, rodar testes, editar numa cópia de trabalho) e pede aprovação para as irreversíveis ou caras (publicar, apagar, enviar, gastar). Na ponta mais autônoma, trabalha por longos períodos e só reporta no fim — adequado apenas quando o erro é barato, detectável e reversível.

**Guardrails** são limites impostos pelo programa, não pedidos no prompt: ferramentas e arquivos permitidos, validação de argumentos, teto de passos/tempo/custo, *sandbox* para código executado e *log* das decisões. Prompt orienta o comportamento provável; guardrail impõe o possível. Ação que não pode acontecer precisa ser impossível ou bloqueada no código.

**Humano no circuito** (*human-in-the-loop*) é o desenho em que pontos de decisão voltam para a pessoa: aprovar um plano, confirmar uma ação irreversível, revisar o resultado. Coloque o humano nos pontos de maior risco e menor frequência: aprovação a cada passo destrói o ganho e treina a pessoa a aprovar sem ler; nenhuma aprovação, com efeitos reais, é apostar que o modelo não erra — e ele erra (Aula 2).

### Agentes que escrevem código: o exemplo que você já vive

O caso mais maduro de agente, para o seu dia a dia, é o **agente de codificação**. Conceitualmente — sem entrar em produtos, versões ou preços, que mudam rápido e foram tratados na Aula 7 — ele aparece em formas com autonomia crescente: a **sugestão no editor**, que completa o trecho que você escreve e não decide nada sozinha; o **chat acoplado ao projeto**, que lê arquivos indicados por você e propõe trechos para você aplicar; o **agente no editor ou no terminal**, que recebe uma tarefa ("adicione validação neste formulário e rode os testes"), explora o repositório, edita vários arquivos, executa comandos e itera sobre os erros; e o **agente em segundo plano**, que trabalha numa cópia isolada do código e devolve uma proposta de alteração pronta para revisão, como um colega abriria para você revisar.

Em todas, o loop é o mesmo — muda o tamanho da delegação e onde o humano entra. Programação é terreno favorável porque existe **feedback objetivo e barato**: compilador, testes, linter e tipos dizem, sem opinião, se a ação funcionou. Sem um verificador assim ("escreva um texto bom"), o resultado depende quase só do primeiro palpite.

Para acelerar de verdade: delegue tarefas com critério verificável ("os testes X passam", "sem mudar a API pública"), dê o contexto que um colega novo precisaria e revise lendo o diff, não só o resumo que o agente escreveu sobre si mesmo.

### O preço do loop: custo, latência e erro composto

Cada volta é uma nova chamada ao modelo, com contexto maior que o anterior. **Custo**: vinte passos são vinte chamadas com contextos crescentes — ordens de grandeza acima da resposta única de um chatbot. **Latência**: os passos são sequenciais, então o tempo soma; tarefas de agente se medem em minutos. **Erro composto**: com 95% de acerto por passo, dez passos têm 0,95¹⁰ ≈ 60% de atravessar sem desvio; com 90%, ≈ 35% (números ilustrativos, curva real). Tarefa longa pede verificadores que detectem o desvio cedo.

"Funcionou na demonstração" e "funciona de forma confiável, todo dia, a custo aceitável" são afirmações muito diferentes. A engenharia de agentes (Módulo 4) é, em boa parte, encurtar o loop, baratear cada volta e inserir verificação onde o erro composto mais morde.

### Quando agente é exagero

A decisão mais valiosa aqui é saber **não** usar um agente. Sinais de algo mais simples: caminho conhecido e fixo (workflow ou uma chamada só); resposta em texto e a pessoa decide o resto (chatbot); solução determinística barata (consulta, regra, script — IA não é obrigatória); erro caro e irreversível sem verificador; tarefa curta demais para pagar ferramentas, guardrails e logs.

Teste rápido, em três perguntas: **(1)** os passos são imprevisíveis de verdade, ou consigo desenhar o fluxo? Se consigo, workflow. **(2)** Existe feedback objetivo para se corrigir? Sem ele, o loop vira chute repetido. **(3)** O valor da tarefa paga custo, latência e revisão? Agente se justifica quando a tarefa é aberta, as etapas dependem do que for encontrado, há como verificar e o preço do loop compensa. Fora disso, é complexidade sem necessidade — e complexidade, em sistema probabilístico, cobra juros em depuração.

## Exemplo prático comentado

O exemplo é um **agente de brinquedo** em Node, sem dependências e sem LLM: `exemplos/modulo-01/aula-11/agente-de-brinquedo.mjs`. O "cérebro" é uma função de regras que escolhe a próxima ferramenta pelo estado acumulado — num agente real, esse papel é do modelo. O esqueleto é o de verdade: loop, ferramentas simuladas (`rodarTestes`, `buscarTexto`, `lerArquivo`, `aplicarPatch`), guardrail, limite de passos e log. A tarefa: corrigir um `calcularTotal` que ignora o desconto.

O coração do programa é o loop, e ele cabe em poucas linhas:

```js
for (let passo = 1; passo <= limiteDePassos; passo++) {
  const decisao = decidirProximaAcao(estado); // raciocínio
  if (decisao.tipo === "concluir") break;     // critério de parada
  const resultado = executarComGuardrail(decisao); // ação + guardrail
  registrarFeedback(estado, decisao, resultado);   // feedback -> estado
}
```

Rodando `node agente-de-brinquedo.mjs`, o log mostra a tarefa se resolvendo em etapas — cada decisão usa o feedback anterior: só depois de ver o teste falhar ele procura o código; só depois de ler o arquivo propõe o patch; e não declara vitória ao aplicar o patch, roda os testes de novo para verificar:

```text
[passo 1] decisão: antes de mexer, reproduzir a falha
[passo 1] ação: rodarTestes({})
[passo 1] feedback: FALHA — 1 teste falhou: ... esperado 90, obtido 100
[passo 2] ação: buscarTexto({"termo":"calcularTotal"})
[passo 4] ação: aplicarPatch({"caminho":"src/precos.js", ...})
[passo 5] decisão: patch aplicado; verificar se a falha sumiu
[passo 5] feedback: ok — 3 testes passaram, 0 falharam
[passo 6] CONCLUÍDO em 5 ações.
```

Na segunda execução, com limite de 3 passos, o loop é interrompido no meio e devolve o controle — parar e reportar, em vez de insistir para sempre. Detalhes no README da pasta do exemplo.

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-11/agente-de-brinquedo.mjs` e leia o log inteiro. Resultado esperado: a primeira execução conclui em 5 ações; a segunda para no limite de 3 passos, com a mensagem de interrupção.
2. Mude o limite da segunda execução de `3` para `10` e rode de novo. Resultado esperado: as duas execuções concluem — o limite era o único freio.
3. Provoque o guardrail: em `decidirProximaAcao`, troque o caminho do patch para `"src/outro.js"` e rode. Resultado esperado: feedback `BLOQUEADO pelo guardrail`, patch nunca aplicado e passos restantes consumidos tentando de novo. Desfaça ao terminar.
4. Mapeie uma execução real de um agente de codificação nas quatro etapas do loop. Onde estavam guardrails e aprovação humana?

## Armadilhas e erros comuns

- **Chamar tudo de agente:** chatbot com ferramenta ou workflow com LLM no meio não é agente. Caminho fixo no código é workflow — e isso é ótimo: mais barato, previsível e depurável.
- **Agente sem critério de parada:** sem limite de passos, tempo e custo, o agente confuso repete ações sem progredir (*runaway loop*) e a conta chega antes do resultado.
- **Guardrail só no prompt:** instruir "nunca apague arquivos" não impede a tentativa; quem impede é permissão, validação e lista de ferramentas no código.
- **Ferramentas poderosas demais, cedo demais:** escrita, exclusão e envio antes de o agente provar que acerta leitura e consulta. Comece só-leitura, meça, amplie com evidência.
- **Confiar no resumo do próprio agente:** o relatório final ("corrigi e testei") é texto gerado, não prova. Confira o diff, os testes e o log.
- **Ignorar o erro composto:** funcionar uma vez na demonstração não diz a taxa de sucesso em cem execuções. Tarefa longa sem verificador acumula desvio até o resultado ficar inutilizável.

## Boas práticas e trade-offs

Comece pelo desenho mais simples que resolve: chamada única, depois workflow, só então agente — cada degrau compra flexibilidade pagando com previsibilidade, custo e depuração. Sendo agente o desenho certo, invista nas bordas: ferramentas claras, permissão mínima, limites explícitos, log completo e humano nos pontos irreversíveis. O trade-off central é autonomia versus controle. E meça taxa de sucesso, passos médios e custo por execução: são eles que dizem se o agente paga o próprio loop.

## Resumo da aula

Um agente é um sistema em que o modelo decide, a cada passo, a próxima ação — diferente do chatbot (a pessoa conduz) e do workflow (o código fixa o caminho). Ele gira o loop percepção → raciocínio → ação → feedback, usando ferramentas e observando o resultado antes de decidir de novo. Memória é o programa recolocando informação no contexto, finito e pago por token. Autonomia é um grau, e graus maiores exigem guardrails no código e humano nos pontos irreversíveis. O loop tem preço — custo, latência e erro composto —, o que torna verificadores objetivos, como testes, o melhor amigo de um agente. E a decisão mais importante é não usar agente quando algo mais simples resolve.

**Depois desta aula, você deve saber fazer:** classificar um sistema como chatbot, workflow ou agente justificando pelo controle do fluxo; desenhar o loop de um agente com ferramentas, guardrails e critérios de parada; e defender, para uma tarefa concreta, se ela merece um agente — ou algo mais simples.

### Fechamento do Módulo 1: o mapa do que você aprendeu

O módulo construiu a base em três movimentos. **Fundamentos (Aulas 1–5):** história e contexto da IA; LLMs por dentro (tokens, embeddings, attention, contexto, alucinação); ML na web; sua primeira IA do zero em JavaScript; ML no browser em projetos reais. **Uso prático (Aulas 6–7):** prompts no básico bem feito e IA no editor. **Panoramas e escolhas (Aulas 8–11):** MCP, RAG com primeiro projeto, modelo aberto ou fechado e agentes. Cada panorama apontou para seu aprofundamento — MCP no Módulo 3, agentes no 4, RAG nos Módulos 2 e 8 — porque cada conceito é ensinado uma vez, em profundidade, no lugar certo.

### Ponte para o Módulo 2

Até aqui, você usou IA como usuário avançado. O **Módulo 2 — APIs generativas e engenharia de prompts** muda seu papel para construtor: provedores em comparação, prompts avançados, resposta previsível e barata, RAG levado a sério, erros/retries/observabilidade, LLM no seu back-end e modelos multimodais. É onde o panorama vira sistema seu, com suas regras de custo, erro e qualidade.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Agente | Sistema em que o LLM decide dinamicamente os próximos passos e o uso de ferramentas para atingir um objetivo. |
| Workflow | Sistema em que LLMs e ferramentas são orquestrados por um caminho pré-definido no código. |
| Loop do agente | Ciclo percepção → raciocínio → ação → feedback, repetido até o objetivo ou um limite. |
| Ferramenta (tool) | Função oferecida ao modelo, com nome e parâmetros descritos, para agir ou consultar sistemas externos. |
| Function calling / tool use | Mecanismo pelo qual o modelo emite uma chamada estruturada a uma ferramenta e recebe o resultado no contexto. |
| Guardrail | Limite imposto pelo programa — permissão, validação, teto de passos/custo — que restringe o que o agente pode fazer. |
| Humano no circuito | Desenho em que pontos de decisão ou aprovação voltam para uma pessoa durante a execução. |
| Runaway loop | Loop sem progresso nem critério de parada, consumindo tempo e custo até ser interrompido. |
| Erro composto | A confiabilidade total é o produto das confiabilidades por passo; tarefas longas acumulam desvio. |
| Sandbox | Ambiente isolado onde ações do agente, como executar código, rodam sem afetar o sistema real. |

## Perguntas e respostas

**1. Qual é a diferença essencial entre workflow e agente?**
Quem decide o próximo passo. No workflow, o caminho está pré-definido no código e o LLM preenche pontos específicos; no agente, o modelo escolhe dinamicamente a sequência de ações e ferramentas, e o número de passos só se conhece executando.

**2. Por que o feedback das ferramentas é tão importante?**
Porque transforma chute em correção. O resultado de cada ação — saída de teste, conteúdo de arquivo, erro de API — volta ao contexto e informa a próxima decisão. Sem feedback objetivo, o agente repete palpites; com feedback claro, detecta o desvio e se corrige no passo seguinte.

**2. O agente "lembra" da conversa anterior sozinho?**
Não. O modelo não guarda estado entre chamadas; tudo o que parece memória é o seu programa armazenando informação e recolocando-a na janela de contexto quando necessário. Contexto é finito e custa por token, então guardar e recuperar bem é parte do desenho.

**2. Por que guardrail não pode ser só uma instrução no prompt?**
Porque prompt influencia probabilidade, não garante comportamento: o modelo pode interpretar mal ou simplesmente errar. Guardrail de verdade é imposto no código — ferramenta não oferecida, argumento validado, escrita bloqueada fora da lista, limite de passos — e vale mesmo quando o modelo pede o contrário.

**2. Por que agentes de codificação funcionam relativamente bem?**
Porque programação oferece feedback objetivo e barato: compilador, testes, linter e tipos dizem sem opinião se a ação funcionou. Isso permite ao agente errar, observar e corrigir dentro do loop, em vez de depender só do primeiro palpite.

**2. Como custo e erro crescem numa tarefa de agente?**
Cada passo é uma nova chamada ao modelo, com contexto maior que o anterior, então custo e latência somam por passo. E a confiabilidade total é o produto da de cada passo: mesmo com 95% por passo, dez passos dão cerca de 60% de atravessar sem desvio — daí os verificadores no caminho.


## Flashcards

| Frente | Verso |
|--------|-------|
| Chatbot, workflow ou agente: qual o critério? | Quem decide o próximo passo: a pessoa, o código ou o modelo. |
| Quais são as quatro etapas do loop do agente? | Percepção, raciocínio, ação e feedback. |
| Por que limite de passos é obrigatório? | Sem critério de parada, o agente pode entrar em runaway loop, gastando tempo e custo sem progredir. |
| Guardrail no prompt basta? | Não: prompt orienta probabilidade; guardrail é imposto no código. |
| Onde colocar o humano no circuito? | Nos pontos irreversíveis, caros ou de alto risco — não a cada passo. |
| O que é erro composto? | A confiabilidade total é o produto da de cada passo; tarefas longas acumulam desvio. |
| Por que agente de código funciona bem? | Testes e compilador dão feedback objetivo e barato para ele se corrigir. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-11-exercicios.md`
(gabarito em arquivo separado, na mesma pasta).

## Leituras e fontes oficiais

- [Building effective agents — Anthropic](https://www.anthropic.com/engineering/building-effective-agents) — a distinção entre workflows e agentes e quando cada um vale a pena, na fonte. Consultado em 2026-12-30.
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — artigo que formaliza intercalar raciocínio e ação com observação do ambiente, base conceitual do loop desta aula. Consultado em 2026-12-30.
- [Model Context Protocol](https://modelcontextprotocol.io) — site oficial do MCP, protocolo de conexão de ferramentas visto em panorama na Aula 8 e aprofundado no Módulo 3. Consultado em 2026-12-30.

## Próxima aula

Você fechou o Módulo 1. O **Módulo 2 — APIs generativas e engenharia de prompts** começa pelo mercado de IA como serviço e por quem fornece os modelos: é onde você passa a construir com IA, controlando custo, erro e qualidade.
