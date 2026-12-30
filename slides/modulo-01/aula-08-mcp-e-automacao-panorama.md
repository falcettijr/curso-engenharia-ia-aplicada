---
marp: true
paginate: true
title: "Módulo 1 — Aula 8: MCP e automação no dia a dia — um panorama"
---

# MCP e automação no dia a dia
## um panorama

Módulo 1 — Base de IA e LLMs para quem programa
Aula 8 · Panorama: construir servidor MCP é o Módulo 3

---

# Objetivos

Ao final, você explica:

- o problema N×M das integrações customizadas
- host, cliente MCP e servidor MCP
- tools, resources e prompts
- MCP × function calling, sem confundir
- usos no dia a dia e desenho de automação
- os quatro riscos ao conectar ferramentas

---

# Por que isso importa

- LLM sozinho não lê seu repositório nem roda testes
- conectado, responde com **fonte e ação reais**
- conectado demais, vaza dado, apaga e gasta
- entender o desenho **antes** de conectar

---

# O problema: N×M

- 3 aplicações × 4 serviços = até 12 integrações
- cada uma: autenticação, formato, erro, manutenção
- qualidade varia: uma valida, outra age em silêncio
- protocolo comum troca N×M por **N+M**

---

# O que é o MCP

**Model Context Protocol**: protocolo aberto que padroniza
como uma aplicação de IA descobre e usa capacidades
externas oferecidas por **servidores MCP**

- servidor anuncia o que oferece
- aplicação apresenta ao modelo
- chamada estruturada, argumentos com schema

---

# Host, cliente e servidor

- **Host** — a aplicação que você usa (editor, chat)
- **Cliente MCP** — dentro do host, fala o protocolo
- **Servidor MCP** — encapsula API, banco, arquivos, site

Modelo **propõe** a chamada; quem executa é o servidor.
Servidor = fronteira de confiança e de credenciais.

---

# O desenho

```text
Você → Host ── Modelo
        │
        ├─ Cliente MCP ⇄ Servidor MCP → documentação/API
        └─ Cliente MCP ⇄ Servidor MCP → repositório/CI
```

Um host, vários servidores.
Um servidor, vários hosts.

---

# Tools, resources e prompts

- **Tools agem** — funções executáveis com schema
  (buscar, criar, rodar teste)
- **Resources informam** — dados para leitura
  (arquivo, registro, esquema de tabela)
- **Prompts orientam** — modelos de interação reutilizáveis

---

# Uma chamada, passo a passo

1. você pede; host apresenta as capacidades ao modelo
2. modelo propõe tool + argumentos (pelo schema)
3. aprovação humana, se escreve/apaga/custa
4. servidor valida e executa; resultado volta ao contexto

Controles: schema · aprovação · validação · log

---

# MCP × function calling

- **Function calling**: como o modelo propõe uma chamada
  dentro da integração com um provedor
- **MCP**: como ferramentas e dados são expostos de forma
  portável, por servidores reutilizáveis

Camadas diferentes: **combinam, não competem**

---

# Usos no dia a dia

- **Gerar testes** lendo função, vizinhos e convenções
  — ciclo fecha rodando a suíte
- **Documentação atualizada** — fonte no lugar da memória
- **Navegar/extrair de sites** — cuidado: conteúdo de
  terceiros, injeção de prompt, agir logado é outro nível

---

# Automação: de chamada a fluxo

**Gatilho → passos → verificação → aprovação humana**

- **idempotência**: rodar de novo não duplica o efeito
- **falha visível**: erro para o fluxo, nunca finge sucesso
- etapa com modelo pede validação depois
- automação boa é chata: previsível, registrada, desligável

---

# Exemplo da aula (simulação!)

Registro de ferramentas + schema + validação + log,
em um arquivo Node sem dependências

- 3 chamadas válidas executam e são logadas
- 3 recusadas: obrigatório faltando, tipo errado com
  campo `apagarTudo`, tool inexistente
- **não é MCP real** — protocolo é o Módulo 3

`exemplos/modulo-01/aula-08/`

---

# Riscos: os quatro nomes

- **Permissão** — menor privilégio; leitura ≠ escrita
- **Dados** — retorno entra no contexto e pode vazar
- **Custo** — laço de chamadas vira fatura; ponha limite
- **Confiança** — servidor de terceiro é código alheio
  com suas credenciais; retorno é dado, não ordem

---

# Armadilhas

- conectar tudo de uma vez → comece com leitura
- tool ≠ verdade → fonte reduz invenção, não dispensa conferir
- descrição vaga → modelo escolhe a tool errada
- automatizar sem freio → erro pequeno, estrago repetido

---

# Resumo

- MCP troca N×M por N+M com um padrão comum
- tools agem, resources informam, prompts orientam
- modelo propõe; servidor valida e executa
- fluxo bom: gatilho, verificação, aprovação, log
- conectar é decisão de segurança, não só conveniência

---

# Exercício

Desenhe um fluxo de automação do seu trabalho com
gatilho, três passos, uma verificação e um ponto de
aprovação — e marque onde moram permissão, dados,
custo e confiança.

Demais exercícios e gabarito: `exercicios/modulo-01/`

---

# Próxima aula

**Aula 9 — Busca por significado: RAG, embeddings e o
primeiro projeto**: de conectar ferramentas para
conectar conhecimento.
