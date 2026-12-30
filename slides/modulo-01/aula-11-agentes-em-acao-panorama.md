---
marp: true
theme: default
paginate: true
lang: pt-BR
title: "Módulo 1 — Aula 11: Agentes em ação — um panorama da automação avançada"
description: "Chatbot, workflow e agente; o loop de decisão em etapas; guardrails, custo e quando agente é exagero. Fecha o Módulo 1."
---

# Agentes em ação
## um panorama da automação avançada

Módulo 1 — Base de IA e LLMs para quem programa
Aula 11 · fecha o módulo · Pré-requisitos: Aulas 1–10

---

# Objetivos

Ao final, você vai saber:

- diferenciar chatbot, workflow e agente
- descrever o loop percepção → raciocínio → ação → feedback
- explicar ferramentas, memória, guardrails e humano no circuito
- estimar custo, latência e erro composto
- decidir quando agente é exagero

---

# Por que isso importa

- "Agente" virou rótulo para tudo — e rótulo errado vira arquitetura errada
- risco 1: complexidade cara para tarefa simples
- risco 2: autonomia sem limite, sem log e sem aprovação
- agente de código é o caso que você já vive

---

# Quem decide o próximo passo?

- **Chatbot** — a pessoa decide; o modelo só responde texto
- **Workflow** — o código decide; caminho fixo, LLM em pontos específicos
- **Agente** — o modelo decide, a cada passo, em tempo de execução

A pergunta certa: quanta decisão delegar ao modelo?

---

# Chatbot × workflow × agente

| | Chatbot | Workflow | Agente |
|---|---|---|---|
| Decide | pessoa | código | modelo |
| Passos | 1 por mensagem | conhecidos | desconhecidos |
| Previsibilidade | alta | alta | menor |
| Custo/latência | baixos | estimáveis | maiores e variáveis |

---

# O loop do agente

```text
Objetivo + limites
      ↓
Percepção → Raciocínio → Ação (ferramenta)
   ↑                          ↓
   └──────── Feedback ────────┘
   para quando: objetivo atingido OU limite estourado
```

Raciocínio refeito a cada volta, com informação nova.

---

# Critério de parada não é detalhe

- objetivo atingido
- limite de passos, tempo e custo
- erro repetido

Sem isso: **runaway loop** — repete sem progredir,
gastando tempo e dinheiro até alguém desligar.

---

# Ferramentas: as mãos do agente

- LLM sozinho só produz texto
- ferramenta = função com nome, finalidade e parâmetros
- modelo emite a chamada; seu código executa; resultado volta ao contexto
- erro informativo → o modelo se corrige no passo seguinte
- a lista de ferramentas já é um guardrail

---

# Memória e contexto

- **contexto** — o que o modelo enxerga agora (finito, pago por token)
- **memória da tarefa** — registro do que já foi feito, guardado pelo programa
- **memória de longo prazo** — entre sessões, num banco de dados

O modelo não lembra sozinho: seu programa recoloca no contexto.

---

# Autonomia é um grau

- só sugere → executa o reversível e pede aprovação no resto → trabalha sozinho e reporta
- **guardrail** é imposto no código: permissão, validação, teto de passos, sandbox, log
- prompt orienta probabilidade; guardrail impõe possibilidade
- **humano no circuito**: nos pontos irreversíveis, não a cada passo

---

# Agentes que escrevem código

Autonomia crescente, mesmo loop:

1. sugestão no editor
2. chat acoplado ao projeto
3. agente no editor/terminal: explora, edita, roda testes, itera
4. agente em segundo plano: devolve proposta para revisão

Por que funciona: **feedback objetivo e barato** (testes, compilador).

---

# O preço do loop

- **custo** — cada passo é uma chamada, com contexto maior
- **latência** — passos sequenciais somam; minutos, não segundos
- **erro composto** — 95% por passo × 10 passos ≈ 60% sem desvio

Verificador no caminho vale mais que passo "mais inteligente".

---

# Quando agente é exagero

- caminho conhecido e fixo → workflow
- resposta em texto, pessoa decide → chatbot
- regra/consulta resolve → script, sem IA
- erro caro e irreversível, sem verificador
- tarefa curta demais para pagar o loop

---

# Exemplo: agente de brinquedo

`exemplos/modulo-01/aula-11/agente-de-brinquedo.mjs`
Node, sem dependências, sem LLM — o "cérebro" são regras

- ferramentas simuladas + guardrail de escrita
- conclui o bug do desconto em 5 ações
- com limite de 3 passos: para e devolve o controle

---

# Armadilhas

- **chamar tudo de agente** → caminho fixo é workflow, e isso é bom
- **sem critério de parada** → runaway loop
- **guardrail só no prompt** → quem impede é o código
- **confiar no resumo do agente** → confira diff, testes e log

---

# Resumo + fechamento do Módulo 1

**Agente = modelo decidindo em loop, com ferramentas, limites e feedback.**

- Fundamentos (1–5) · Uso prático (6–7) · Panoramas (8–11)
- MCP → Módulo 3 · Agentes → Módulo 4 · RAG → Módulos 2 e 8
- Exercício: classifique 4 cenários e defenda o desenho de cada um

Próxima parada: **Módulo 2 — APIs generativas e engenharia de prompts**.
