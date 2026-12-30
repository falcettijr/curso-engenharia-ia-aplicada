---
marp: true
paginate: true
title: "Módulo 1 — Aula 6: Prompts que funcionam: o básico bem feito"
---

# Prompts que funcionam
## o básico bem feito

Módulo 1 — Base de IA e LLMs para quem programa
Aula 6 · nível básico · Pré-requisito: Aula 2 (tokens, contexto, alucinação)

---

# Objetivos

Ao final, você:

- decompõe um prompt em 5 partes
- reescreve prompt fraco nomeando o que falta
- usa padrões para codar, debugar, documentar e aprender
- itera em vez de recomeçar
- verifica a saída antes de usar

---

# A regra que organiza tudo

> **Decida no prompt tudo o que você não quer que o modelo adivinhe.**

O que você não especifica, o modelo preenche
pela **média dos dados de treino** — não pelo seu projeto.

---

# Prompt é especificação

- Você programa em linguagem natural
- O "compilador" não reclama de ambiguidade
- Ele preenche as lacunas **em silêncio**
- Prompt bom = issue clara, assinatura bem pensada

Sem frase mágica. Sem truque secreto.

---

# Anatomia: as 5 partes

1. **Contexto** — stack, arquivo, o que já existe
2. **Tarefa** — verbo de ação, uma principal
3. **Restrições** — o que NÃO fazer
4. **Formato de saída** — só código, tabela, JSON...
5. **Exemplos** — few-shot básico, quando há padrão

---

# Contexto e tarefa

**Contexto** tira a resposta do genérico:

- "Node.js, JS puro, já existe `src/validadores.js`"
- Cole o trecho relevante — não o repositório

**Tarefa** com verbo e objeto preciso:

- implemente · corrija · explique · documente
- "X e também Y e aproveita Z" = tudo pela metade

---

# Restrições e formato

**Restrições** são o antídoto mais barato:

- sem dependências novas
- sem mudar a API pública
- não inventar função que não existe

**Formato** quem define é você:

- só o código · código + testes · tabela · JSON
- formato também é ferramenta de verificação

---

# Exemplos: few-shot básico

- **Zero-shot:** nenhum exemplo
- **Few-shot:** 1–3 exemplos entrada → saída
- Mostrar vence descrever: o modelo continua padrões
- Cubra o caso típico **e** um caso de borda
- Exemplo ruim ensina o padrão errado

---

# Antes / depois — codar

❌ `faz uma função de validar cpf`

✅ Contexto (Node, arquivo existente) + tarefa
(`validarCpf` com dígitos verificadores) + restrições
(sem dependências, rejeitar repetidos) + formato
(só código + casos de teste) + exemplos

Mesmo modelo. Outra especificação. Outro resultado.

---

# Pedir passo a passo

- Para **raciocínio e diagnóstico**: hipóteses antes da conclusão
- Cada token gerado condiciona os seguintes
- Para tarefa **mecânica**: peça direto
- Raciocínio convincente **não é prova** de correção

---

# O ciclo de trabalho

**Montar → resposta → verificar → refinar → usar**

- Verificar: roda? testa? confere com a fonte?
- Refinar: corrigir **a parte que faltou**, na mesma conversa
- Recomeçar do zero só se o contexto degradou
- Guardar o prompt que funcionou

---

# Verificar: nunca confiar cegamente

Fluência ≠ veracidade (Aula 2: alucinação)

- Execute o código, rode e escreva testes
- Confira API na **documentação oficial**
- Desconfie de número, data e citação sem fonte
- Revisão proporcional ao risco

Saída de LLM = PR de colega rápido e confiante.

---

# Padrão: debugar

❌ `meu código não funciona, arruma aí`

✅ Trecho mínimo que reproduz + erro completo +
esperado vs. observado + o que já tentou

Peça **hipóteses em ordem** antes da menor correção.
Sem reescrever tudo, sem esconder a causa.

---

# Padrões: documentar e aprender

**Documentar:** público + formato + "documente só o que
está no código; o ambíguo vira pergunta, não invenção"

**Aprender:** calibre seu nível, peça exemplo mínimo →
uso real → erro comum, e feche com perguntas para
**você** responder e ser corrigido

---

# Armadilhas

- Pedido vago, expectativa precisa
- Despejar contexto "por garantia"
- Empilhar cinco tarefas num prompt
- Confiar porque "parece certo"
- Colar segredo/dado pessoal no prompt
- Recomeçar do zero a cada erro

---

# Resumo

- Prompt = especificação para um previsor de tokens
- 5 partes: contexto · tarefa · restrições · formato · exemplos
- Passo a passo para raciocinar; direto para o mecânico
- Iterar corrigindo a parte que faltou
- Verificar sempre, proporcional ao risco
- Avançado (chaining, templates): **Módulo 2**

Próxima aula: IA no editor.
