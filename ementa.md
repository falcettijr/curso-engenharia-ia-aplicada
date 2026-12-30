# Ementa reorganizada — Engenharia de IA Aplicada

Ementa do curso derivada da ementa original da pós-graduação (12 módulos),
reorganizada em aulas completas: tópicos pequenos foram juntados, tópicos
grandes foram divididos e sobreposições foram resolvidas com a regra de
que **cada conceito é ensinado uma vez em profundidade** e depois apenas
referenciado. Os títulos de módulos e aulas foram reescritos com palavras
próprias (mantidos o sentido e os termos técnicos consagrados, como LLM,
MCP e RAG) — não são cópia dos títulos da ementa original. Este arquivo é
a fonte da verdade do andamento do curso:

- **Status** possíveis: `pendente`, `em andamento`, `concluída`, `revisada`.
- Ao concluir ou revisar uma aula, atualize a tabela do módulo aqui.
- Hoje: **104 aulas previstas, 11 concluídas** (o Módulo 1 inteiro;
  decisão de produzir e estudar um módulo por vez) e o restante pendente. Não prometa aula que não existe.

## Resumo

| Módulo | Título | Aulas | Concluídas |
|-------:|--------|------:|-----------:|
| 1 | Base de IA e LLMs para quem programa | 11 | 11 |
| 2 | APIs generativas e engenharia de prompts | 9 | 0 |
| 3 | MCP na prática: Model Context Protocol | 9 | 0 |
| 4 | Construindo agentes autônomos | 10 | 0 |
| 5 | IA aplicada a UX e interfaces | 7 | 0 |
| 6 | IA no dia a dia de DevOps | 12 | 0 |
| 7 | IA para gerir projetos | 10 | 0 |
| 8 | Arquitetando sistemas com IA | 7 | 0 |
| 9 | Dados e ajuste fino de modelos (fine-tuning) | 6 | 0 |
| 10 | Segurança, governança e responsabilidade em IA | 9 | 0 |
| 11 | Capstone: construindo um Micro-SaaS com IA | 5 | 0 |
| 12 | Carreira e entrevistas em IA aplicada | 9 | 0 |
| | **Total** | **104** | **11** |

## Módulo 1 — Base de IA e LLMs para quem programa (11 aulas)

**Reorganização:** Os 11 tópicos da ementa original viram 11 aulas, sem juntar nem dividir: cada um já tem tamanho de aula. Três deles (prompt engineering, MCP, agentes e RAG) são **panoramas introdutórios** aqui — o aprofundamento fica nos módulos próprios (ver Sobreposições).

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 1.1 | De onde veio a IA: história e contexto | concluída | Tópico original; piloto. |
| 1.2 | LLMs por dentro: transformers, embeddings e attention | concluída | Tópico original; piloto. |
| 1.3 | Machine Learning na web: tensores e redes neurais | concluída | Tópico original; piloto. |
| 1.4 | Sua primeira IA do zero, em JavaScript | concluída | Tópico original. |
| 1.5 | ML na web em projetos reais | concluída | Tópico original (vídeo no browser, jogos, deep learning aplicado). |
| 1.6 | Prompts que funcionam: o básico bem feito | concluída | Tópico original; nível básico — avançado no Módulo 2. |
| 1.7 | IA no editor: acelerando o trabalho de dev | concluída | Tópico original (editores com IA, regras de projeto, vibe coding). Nomes de ferramentas a conferir na escrita [VERIFICAR]. |
| 1.8 | MCP e automação no dia a dia: um panorama | concluída | Tópico original rebaixado a panorama: MCP é ensinado em profundidade no Módulo 3. |
| 1.9 | Busca por significado: RAG, embeddings e o primeiro projeto | concluída | Tópico original; introdução com projeto (JS + Postgres). Aprofundamento nos Módulos 2 e 8. |
| 1.10 | Modelo aberto ou fechado? Open-source vs. proprietário | concluída | Tópico original (roteadores de modelos e modelos locais). |
| 1.11 | Agentes em ação: um panorama da automação avançada | concluída | Tópico original rebaixado a panorama: agentes são ensinados em profundidade no Módulo 4. |

## Módulo 2 — APIs generativas e engenharia de prompts (9 aulas)

**Reorganização:** Os 8 tópicos viram 9 aulas: "RAG avançado" foi dividido em duas, porque juntava orquestração de RAG com erros/retries/observabilidade — assuntos grandes e independentes.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 2.1 | IA como serviço: onde está o mercado | pendente | Tópico original. |
| 2.2 | Quem fornece os modelos: provedores em comparação | pendente | Tópico original; conferir APIs/modelos atuais na escrita [VERIFICAR]. |
| 2.3 | Prompts avançados: encadeamento e templates | pendente | Tópico original; aprofunda a aula 6 do Módulo 1. |
| 2.4 | Resposta previsível e barata: consistência e custo | pendente | Tópico original (cache, reuso de contexto, tokens, reduzir alucinações). |
| 2.5 | RAG levado a sério | pendente | Primeira metade do tópico original (orquestração de fluxos de RAG). |
| 2.6 | Quando a IA falha: erros, retries e observabilidade | pendente | Segunda metade do tópico original, separada por ser tema próprio. |
| 2.7 | Ligando um LLM ao seu back-end | pendente | Tópico original (projeto). |
| 2.8 | Além do texto: modelos multimodais | pendente | Tópico original. |
| 2.9 | OCR, mídia e bots que enxergam e ouvem | pendente | Tópico original (projetos de aplicação). |

## Módulo 3 — MCP na prática: Model Context Protocol (9 aulas)

**Reorganização:** Os 9 tópicos viram 9 aulas, com um rearranjo: "casos de uso reais" e "cenários práticos" se sobrepunham e foram juntados; o hands-on final, que era grande demais, foi dividido em construir e integrar/testar. **Este é o módulo onde MCP é ensinado em profundidade.**

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 3.1 | O que é o MCP e por que ele importa | pendente | Tópico original. |
| 3.2 | Conectando LLMs a sistemas, do jeito padronizado | pendente | Tópico original. |
| 3.3 | MCP ou tools do provedor? Como decidir | pendente | Tópico original. |
| 3.4 | Escrevendo MCP em JavaScript e TypeScript | pendente | Tópico original. |
| 3.5 | Sua empresa pronta para IA: expondo serviços via MCP | pendente | Tópico original. |
| 3.6 | MCP sem brecha: segurança e governança | pendente | Tópico original (autenticação, rate limiting, WAF). |
| 3.7 | MCP no mundo real: casos e cenários | pendente | Junta "casos de uso reais em empresas" + "cenários práticos de aplicação". |
| 3.8 | Mãos à obra I: um servidor MCP do zero | pendente | Primeira metade do hands-on original. |
| 3.9 | Mãos à obra II: integrar, testar e compor | pendente | Segunda metade do hands-on original (front/back, vários clients, compor MCPs). |

## Módulo 4 — Construindo agentes autônomos (10 aulas)

**Reorganização:** As 9 unidades viram 10 aulas: a Unidade 2 (padrões de raciocínio) foi dividida em conceitos e implementação comparada, porque ReAct + Plan-and-Execute + Reflection + frameworks não cabem numa aula só. **Este é o módulo onde agentes são ensinados em profundidade.**

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 4.1 | Anatomia de um agente: loop, planner, memória e ferramentas | pendente | Unidade 1 original. |
| 4.2 | Como um agente pensa: ReAct, Plan-and-Execute e Reflection | pendente | Unidade 2 original (conceitos). |
| 4.3 | Padrões de raciocínio na prática: comparar e implementar | pendente | Unidade 2 original (comparativo prático + frameworks). |
| 4.4 | Dar ferramentas ao agente: function calling e tool use | pendente | Unidade 3 original; MCP entra aqui só como referência ao Módulo 3. |
| 4.5 | O que o agente lembra: memória e autorrevisão | pendente | Unidade 4 original. |
| 4.6 | Contexto sob controle: o que entra, o que sai | pendente | Unidade 5 original. |
| 4.7 | Fluxos complexos com LangGraph | pendente | Unidade 6 original. |
| 4.8 | Autonomia com freio: observabilidade e limites | pendente | Unidade 7 original (guardrails, human-in-the-loop, runaway loops). |
| 4.9 | Projeto: um agente que resolve tarefas de verdade | pendente | Unidade 8 original (projeto). |
| 4.10 | Vários agentes trabalhando juntos | pendente | Unidade 9 original. |

## Módulo 5 — IA aplicada a UX e interfaces (7 aulas)

**Reorganização:** As 5 unidades viram 7 aulas: as Unidades 2 e 5 eram grandes e misturavam conceito com mão na massa, então cada uma foi dividida em duas. Ferramentas citadas na ementa original (Firebase Studio, Gemini CLI, Firebase AI Logic, mcpui.dev) são tópicos a confirmar na escrita [VERIFICAR], não garantia de atualidade.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 5.1 | Interfaces na era da IA: o que muda | pendente | Unidade 1 original. |
| 5.2 | Do texto à tela: prototipar e gerar UI com IA | pendente | Unidade 2 original (conceitos e ferramentas). |
| 5.3 | Do design ao código, validando com IA | pendente | Unidade 2 original (mão na massa design→código + validação). |
| 5.4 | Agentes e CLI no fluxo de quem faz front-end | pendente | Unidade 3 original; agentes de codificação aplicados ao front — teoria de agentes é o Módulo 4. |
| 5.5 | Testar e operar a UI com agentes | pendente | Unidade 4 original (testes E2E com agentes consumindo o MCP da aplicação; MCP é o Módulo 3). |
| 5.6 | Onde roda a IA: cliente, servidor e os riscos | pendente | Unidade 5 original (conceitos, segurança de chamar API do front). |
| 5.7 | Projeto: recursos inteligentes com back-end de IA | pendente | Unidade 5 original (projeto: busca semântica, chatbot, personalização). |

## Módulo 6 — IA no dia a dia de DevOps (12 aulas)

**Reorganização:** As 12 unidades viram 12 aulas, uma por unidade: cada uma já traz 6 subtópicos e (na maioria) uma prática, ou seja, tamanho de aula cheia. A Unidade I se sobrepõe aos Módulos 1, 2 e 4 e vira **nivelamento aplicado a infraestrutura**, referenciando o que já foi ensinado em vez de repetir.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 6.1 | IA generativa para infraestrutura: o nivelamento | pendente | Unidade I original, sem repetir LLMs/APIs/agentes/RAG dos Módulos 1, 2 e 4 — só o recorte de infra e prompting para infraestrutura. |
| 6.2 | Infraestrutura descrita em linguagem natural (IaC Copilot) | pendente | Unidade II original + Prática 1 (copilot de módulos Terraform validados). |
| 6.3 | Kubernetes operado com ajuda de IA | pendente | Unidade III original + Prática 2. |
| 6.4 | Diagnosticar incidente com IA ao lado | pendente | Unidade IV original + Prática 3; ReAct é referência ao Módulo 4. |
| 6.5 | Observabilidade que aprende: AIOps | pendente | Unidade V original + Prática 4. |
| 6.6 | ChatOps com aprovação humana | pendente | Unidade VI original + Prática 5. |
| 6.7 | Segurança e compliance com assistência de IA | pendente | Unidade VII original. |
| 6.8 | Pipeline que se ajuda: CI/CD com IA | pendente | Unidade VIII original. |
| 6.9 | FinOps: caçar desperdício com IA | pendente | Unidade IX original. |
| 6.10 | Runbook que responde: RAG operacional e post-mortem | pendente | Unidade X original; RAG é referência aos Módulos 1, 2 e 8 — aqui é aplicação a runbooks. |
| 6.11 | Corrigir sozinho, sem quebrar: auto-remediação com guardrails | pendente | Unidade XI original. |
| 6.12 | Projeto integrador de DevOps com IA | pendente | Unidade XII original (projeto do módulo). |

## Módulo 7 — IA para gerir projetos (10 aulas)

**Reorganização:** As 10 unidades viram 10 aulas, sem juntar nem dividir: cada unidade é um tema fechado de gestão assistida por IA.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 7.1 | Do pedido ao escopo: requisitos com IA | pendente | Unidade 1 original. |
| 7.2 | Backlog priorizado com ajuda de IA | pendente | Unidade 2 original (RICE, WSJF, MoSCoW com IA). |
| 7.3 | Prazo e gente: cronograma e capacidade com IA | pendente | Unidade 3 original. |
| 7.4 | Estimar melhor: previsões com IA | pendente | Unidade 4 original (inclui Monte Carlo). |
| 7.5 | Enxergar o risco antes: mitigação assistida | pendente | Unidade 5 original. |
| 7.6 | Reunião que vira ação: notas e follow-ups automáticos | pendente | Unidade 6 original. |
| 7.7 | Status sem sofrimento: relatórios gerados com IA | pendente | Unidade 7 original. |
| 7.8 | Governança e qualidade do projeto com IA | pendente | Unidade 8 original; governança de IA em geral é o Módulo 10 — aqui é o recorte de projeto. |
| 7.9 | Automatizar Jira, Asana, Trello, Notion e Slack | pendente | Unidade 9 original. |
| 7.10 | Portfólio e OKRs alinhados com IA | pendente | Unidade 10 original. |

## Módulo 8 — Arquitetando sistemas com IA (7 aulas)

**Reorganização:** As 5 unidades viram 7 aulas: a Unidade 4 (padrões de design) e a Unidade 5 (arquitetura enterprise) eram densas demais e foram divididas. Single/multi-agent aqui é **decisão arquitetural**; a implementação de agentes é o Módulo 4 e não se repete.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 8.1 | Pensar AI-first: fundamentos de arquitetura | pendente | Unidade 1 original (quando usar IA vs. regras, trade-offs). |
| 8.2 | Um agente só: arquiteturas single-agent | pendente | Unidade 2 original, como padrão arquitetural — implementação no Módulo 4. |
| 8.3 | Time de agentes: arquiteturas multi-agent | pendente | Unidade 3 original, como padrão arquitetural — implementação no Módulo 4. |
| 8.4 | Padrões que importam I: RAG avançado e roteamento | pendente | Unidade 4 original (parte 1: RAG Basic/Hybrid/Multi-Index/Agentic, model/intent routing). |
| 8.5 | Padrões que importam II: cache, streaming e humano no circuito | pendente | Unidade 4 original (parte 2). |
| 8.6 | IA em produção na empresa: stack e implantação | pendente | Unidade 5 original (parte 1). |
| 8.7 | Modelo certo para cada tarefa: tiering e custo | pendente | Unidade 5 original (parte 2, prática). |

## Módulo 9 — Dados e ajuste fino de modelos (fine-tuning) (6 aulas)

**Reorganização:** As 6 unidades viram 6 aulas. Atenção: no PDF da ementa, o texto da Unidade 1 repete por engano o conteúdo da Unidade 5 do Módulo 8; a aula 1 é reconstruída a partir do título original ("quando fazer fine-tuning — decision framework") e do lugar dela no módulo.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 9.1 | Fine-tuning vale a pena? Como decidir | pendente | Unidade 1 original (título); texto do PDF estava trocado — ver nota do módulo. Inclui fine-tuning vs. RAG vs. prompt. |
| 9.2 | Dataset bem feito: preparar os dados | pendente | Unidade 2 original (limpeza, balanceamento, JSONL). |
| 9.3 | Ajustar via API: upload, treino e acompanhamento | pendente | Unidade 3 original; APIs atuais a conferir na escrita [VERIFICAR]. |
| 9.4 | LoRA e PEFT: ajuste leve, sem retreinar tudo | pendente | Unidade 4 original. |
| 9.5 | O modelo melhorou mesmo? Avaliação séria | pendente | Unidade 5 original (métricas, A/B, overfitting). |
| 9.6 | Projeto final: um modelo para o seu domínio | pendente | Unidade 6 original (projeto). |

## Módulo 10 — Segurança, governança e responsabilidade em IA (9 aulas)

**Reorganização:** Na ementa original este módulo é só uma lista solta de 8 itens, bem mais rasa que os outros. Ele foi **expandido para 9 aulas** no mesmo padrão do curso: os 8 itens viram 8 aulas e entra uma aula final de auditoria/avaliação/testes adversariais para fechar o ciclo (sem ela, governança fica sem verificação prática). Segurança também é transversal: cada módulo trata as armadilhas do seu tema, e este módulo aprofunda.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 10.1 | Governança de IA, sem juridiquês | pendente | Item original. |
| 10.2 | Por que o modelo respondeu isso? Interpretabilidade | pendente | Item original. |
| 10.3 | Viés e responsabilidade: quem responde pelo erro | pendente | Item original. |
| 10.4 | Risco em IA: mapear, priorizar, tratar | pendente | Item original (aparecia repetido no PDF; vira uma aula só). |
| 10.5 | O fator humano: ética e impacto nas pessoas | pendente | Item original. |
| 10.6 | Proteger dados e aplicação: segurança em sistemas de IA | pendente | Item original, expandido com os riscos típicos de aplicação (ex.: injeção de prompt, vazamento de dados) no nível de decisão do dev. |
| 10.7 | Lei e regulação: o que o dev precisa saber | pendente | Item original; legislação vigente a conferir na escrita [VERIFICAR] — sem inventar lei nem prazo. |
| 10.8 | Quanto custa e quem controla: governança de uso e custos | pendente | Item original. |
| 10.9 | Auditar e atacar o próprio sistema: avaliação adversarial | pendente | Aula de expansão (não estava na ementa): fecha o módulo com verificação prática do que foi governado. |

## Módulo 11 — Capstone: construindo um Micro-SaaS com IA (5 aulas)

**Reorganização:** As 5 unidades viram 5 aulas-sprint, uma por entrega do capstone. Nada de conceito novo aqui: RAG, agentes, MCP, front e deploy são **aplicados** e referenciados aos módulos onde foram ensinados.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 11.1 | Nasce o Micro-SaaS: problema, escopo e arquitetura | pendente | Unidade 1 original (problema, viabilidade, arquitetura, backlog). |
| 11.2 | O coração inteligente: RAG e agente principal | pendente | Unidade 2 original; Entrega 1 (protótipo RAG via CLI). |
| 11.3 | Back-end, orquestração e MCP na aplicação | pendente | Unidade 3 original; Entrega 2 (API + front com MCP). |
| 11.4 | Interface pronta e no ar: front-end e implantação | pendente | Unidade 4 original; Entrega 3 (solução implantada). Framework citado na ementa a confirmar na escrita [VERIFICAR]. |
| 11.5 | Defender o projeto: apresentação e arguição técnica | pendente | Unidade 5 original. |

## Módulo 12 — Carreira e entrevistas em IA aplicada (9 aulas)

**Reorganização:** Os 14 tópicos originais são curtos e vários se sobrepõem; foram juntados em 9 aulas temáticas (posicionamento, prova de trabalho, entrevistas, negociação), sem perder nenhum tópico — a origem de cada junção está na coluna de observações.

| Aula | Título | Status | Origem / observação |
|-----:|--------|--------|---------------------|
| 12.1 | LinkedIn que recrutador de IA encontra | pendente | Tópico original. |
| 12.2 | Ser conhecido pelo trabalho: networking e marca pessoal | pendente | Junta "networking estratégico" + "marca pessoal e posicionamento" + "técnicas de diferenciação" (presença e prova pública). |
| 12.3 | GitHub que prova: portfólio profissional | pendente | Tópico original (o capstone do Módulo 11 é a peça central). |
| 12.4 | Júnior a principal: o que muda em cada nível | pendente | Tópico original. |
| 12.5 | Entrevista de RH sem tropeçar: STAR e histórias | pendente | Tópico original. |
| 12.6 | Live coding: pensar em voz alta e entregar | pendente | Tópico original. |
| 12.7 | Desenhar sistema de IA na entrevista | pendente | Tópico original; usa a arquitetura do Módulo 8. |
| 12.8 | Responder o difícil: perguntas técnicas e decisões | pendente | Junta "perguntas técnicas específicas de IA" + "explicar decisões técnicas". |
| 12.9 | Dinheiro na mesa: salário, negociação e promoção | pendente | Junta "expectativas salariais" + "negociação salarial" + "pedido de aumento/promoção". Sem números inventados: método de pesquisa, não tabela salarial. |

## Sobreposições decididas

A ementa original repete vários conceitos em módulos diferentes. A decisão
abaixo vale para todo o curso: a coluna "ensinado em" é o único lugar com
explicação em profundidade; nos demais, a aula só referencia com link
interno e aplica ao seu contexto.

| Conceito | Ensinado em profundidade em | Apenas referenciado/aplicado em | Justificativa |
|----------|-----------------------------|---------------------------------|---------------|
| MCP | Módulo 3 (inteiro) | Módulo 1, aula 8 (panorama de uso); Módulo 4, aula 4 (tool use); Módulo 5, aula 5 (MCP da aplicação); Módulo 11, aula 3 (capstone) | MCP tem módulo próprio; no Módulo 1 o aluno só precisa reconhecer e usar, sem construir servidor. |
| Agentes autônomos | Módulo 4 (inteiro) | Módulo 1, aula 11 (panorama); Módulo 5, aula 4 (agentes de codificação); Módulo 6, aulas 3, 10 e 11 (agentes de infra); Módulo 8, aulas 2 e 3 (padrão arquitetural); Módulo 11, aulas 2 e 3 (capstone) | Teoria e implementação uma vez; os outros módulos aplicam ao domínio (front, DevOps, arquitetura) sem reexplicar agent loop. |
| RAG e busca semântica | Introdução + primeiro projeto no Módulo 1, aula 9; aprofundamento no Módulo 2, aula 5; padrões arquiteturais no Módulo 8, aula 4 | Módulo 6, aula 10 (runbooks); Módulo 11, aula 2 (capstone); Módulo 12, aula 8 (entrevista) | Progressão deliberada: usar → orquestrar bem → decidir arquitetura. Cada etapa pressupõe a anterior e não a repete. |
| Prompt engineering | Básico no Módulo 1, aula 6; avançado no Módulo 2, aula 3 | Módulo 5, aula 4 (prompt para gerar código); Módulo 6, aula 1 (prompting para infraestrutura) | Básico cedo porque destrava o uso diário; avançado junto das APIs, onde chaining/templates fazem sentido. |
| Embeddings | Conceito no Módulo 1, aula 2; uso em busca na aula 9 do mesmo módulo | Módulo 4, aula 5 (memória de agentes); Módulo 8, aula 4 (RAG) | Embeddings nascem com LLMs e são reutilizados; reexplicar em cada uso viraria repetição. |
| Como LLMs funcionam (transformers, attention) | Módulo 1, aulas 2 e 3 | Módulo 6, aula 1 (nivelamento aplicado a infra) | A Unidade I de DevOps repetia fundamentos; vira recorte aplicado com referência ao Módulo 1. |
| Ferramentas de IA para programar (editores, CLI, regras de projeto) | Panorama no Módulo 1, aula 7; fluxo front-end no Módulo 5, aula 4 | Módulo 7, aula 9 (automação em ferramentas de gestão, outro domínio) | Panorama cedo para o aluno já usar; profundidade no módulo de UX/UI, onde o fluxo é o tema. |
| Multimodalidade | Módulo 2, aulas 8 e 9 (APIs multimodais) | Módulo 1, aula 5 (ML clássico no browser: vídeo, detecção, jogos) | São coisas diferentes: ML no browser ≠ modelo multimodal via API. A aula do Módulo 1 deixa a fronteira explícita. |
| Segurança e governança | Módulo 10 (expandido, 9 aulas) | Transversal: Módulo 3, aula 6 (MCP); Módulo 4, aula 8 (autonomia); Módulo 5, aula 6 (front chamando API); Módulo 6, aulas 7 e 11 (infra); Módulo 7, aula 8 (projeto) | Segurança não pode esperar o Módulo 10 para aparecer, mas também não cabe inteira em cada módulo: armadilha local em cada aula, aprofundamento no 10. |
| Observabilidade | Por escopo: apps de IA no Módulo 2, aula 6; agentes no Módulo 4, aula 8; infraestrutura no Módulo 6, aula 5; enterprise no Módulo 8, aula 6 | — | Não é repetição: cada escopo tem sinais e ferramentas próprios. Cada aula referencia a anterior e foca o seu escopo. |
| Custos | Por escopo: chamadas de API no Módulo 2, aula 4; FinOps de infra no Módulo 6, aula 9; model tiering no Módulo 8, aula 7; governança financeira no Módulo 10, aula 8 | Módulo 12, aula 9 trata de salário, não de custo de sistema | Mesmo raciocínio da observabilidade: custo de token, de nuvem e de governança são decisões diferentes. |
| Frameworks de orquestração (LangChain, LangGraph e similares) | Uso em RAG no Módulo 2, aula 5; agentes e grafos no Módulo 4, aulas 3 e 7 | Módulo 6, aula 1 (só citação no nivelamento) | Framework se aprende usando, no contexto do problema; nada de aula-tour de framework repetida. |
| Fine-tuning vs. RAG vs. prompt | Decisão no Módulo 9, aula 1 | Módulo 12, aula 8 (como responder isso em entrevista) | A decisão técnica é do Módulo 9; o Módulo 12 só treina comunicar a decisão. |
| Multiagente | Implementação no Módulo 4, aula 10 | Padrão arquitetural no Módulo 8, aula 3 | Implementar ≠ decidir arquitetura; a ordem (4 antes de 8) faz a aula do 8 pressupor a do 4. |

## Notas de produção

- Nomes de ferramentas e provedores citados nas observações vêm da ementa
  original e **mudam rápido**: ao escrever cada aula, conferir na
  documentação oficial, citar com data de consulta e marcar `[VERIFICAR]`
  o que não der para confirmar (regra do [CLAUDE.md](CLAUDE.md)).
- O Módulo 10 foi expandido de propósito (ver nota do módulo); se o Sergio
  preferir enxugar, a aula candidata a sair é a 10.9 — decisão dele, não
  automática.
- A ordem dos módulos segue a ementa original. Produção é módulo a módulo,
  com revisão entre eles; status atualizado aqui a cada aula.
