---
marp: true
paginate: true
title: "Módulo 1 — Aula 10: Modelo aberto ou fechado? Open-source vs. proprietário"
---

# Modelo aberto ou fechado?
## Open-source vs. proprietário

Módulo 1 — Base de IA e LLMs para quem programa
Aula 10 · 35–50 min · Pré-requisito: Aula 2

---

# Objetivos

Ao final, você:

- distingue pesos abertos de open source completo
- compara fechado, aberto hospedado e local
- explica roteadores, agregadores e modelo local
- decide com vetos + critérios ponderados + medição

---

# A pergunta certa

Não é "qual é o melhor modelo?"

> Qual arranjo atende a **esta tarefa**, com **este dado**,
> neste **volume**, com este **time** e este **risco**?

Nomes, preços e versões mudam: **[VERIFICAR]** na data da decisão.
O método fica.

---

# Três arranjos, não dois

1. **API proprietária (fechado)** — pesos com o fornecedor, paga por uso
2. **Pesos abertos hospedados** — você baixa e roda na sua infra
3. **Pesos abertos locais** — roda no dispositivo ou servidor local

Eixos separados: quem tem os pesos ≠ onde roda ≠ para onde vai o dado.

---

# Pesos abertos ≠ open source completo

Open source completo abriria:

- pesos + código de treino e inferência
- dados de treino (ou procedência detalhada)
- licença permissiva de uso, modificação e redistribuição

Na prática, muitos abrem **só os pesos**, com licença própria.

---

# Licença importa

Pode restringir:

- uso comercial e escala
- derivados e redistribuição
- certos tipos de uso

Licença incompatível = **veto**, por melhor que seja o modelo.
Leia e registre versão e termos [VERIFICAR por modelo].

---

# Lado fechado (API)

**Ganha:** qualidade de fronteira [VERIFICAR], zero operação,
começa em minutos, paga só pelo uso

**Entrega:** dado sai da fronteira, versão do fornecedor,
sem offline, custo variável por token

Ponto de partida certo para validar produto.

---

# Aberto hospedado

**Ganha:** controle, versão congelada, auditoria, ajuste próprio,
custo marginal baixo em volume estável

**Paga:** operar GPU, servir sob concorrência, monitorar, atualizar

Qualidade se prova com **eval própria**, não com fama do modelo.

---

# Rodar localmente

**Ganha:** privacidade máxima, offline, custo zero por requisição

**Limite é físico:** pesos + cache do contexto precisam caber
na memória, gerando rápido o bastante

Distribuir pesos e suportar hardware heterogêneo também custa.

---

# Quantização

Guardar cada peso com **menos bits**:

- ocupa menos memória → cabe em hardware menor
- muitas vezes gera mais rápido
- preço: alguma perda de qualidade

Quanto perde? Só a sua avaliação mede [VERIFICAR método/formato].

---

# Roteadores e agregadores

- **Agregador:** uma API e uma conta para vários fornecedores
- **Roteador:** escolhe o modelo por tarefa, custo ou dificuldade

Ganha integração, troca fácil e resiliência.
Paga mais um intermediário: leia termos [VERIFICAR]
e **registre qual modelo respondeu** cada chamada.

---

# Custo total, não preço por token

Custo certo = **custo total por tarefa bem-sucedida**

- API: tokens + repetições; começa ~grátis, cresce com volume
- Infra própria: máquina + ociosidade + engenharia; vence
  com volume alto, estável e bem utilizado
- Local: hardware + distribuição + retrabalho por qualidade

---

# Latência, qualidade, lock-in

- **Latência:** primeiro token e total; rede, fila, contexto, hardware
- **Qualidade:** acerto na **sua** tarefa, não ranking público
- **Lock-in:** custo de sair; cai com camada fina sua,
  saída validada, eval portável e registro por chamada

---

# Privacidade e compliance

Pergunte: qual dado entra, para onde vai, quem acessa,
quanto tempo fica, treina modelo?, qual a base legal (LGPD)?

- Dado que não pode sair = veto ao arranjo externo
- Auditoria pede modelo + versão + registro reproduzível

Privacidade vem da implantação, não do rótulo "aberto".

---

# Estratégia híbrida

Rotear por tarefa:

- simples e volumosa → modelo pequeno aberto ou local
- difícil e rara → modelo de fronteira via API
- dado sensível → dentro da fronteira

Ganha custo e privacidade; paga complexidade.
Comece simples, migre onde a medição mostra ganho.

---

# Framework de decisão

1. **Vetos** primeiro: proibição não se compensa com média
2. **Critérios e pesos** do cenário
3. **Notas com evidência sua**: eval, preço na data, latência, licença
4. **Margem pequena = empate**: protótipo medido decide

Exemplo: `exemplos/modulo-01/aula-10/decisao-modelo.mjs`

---

# Resumo

- Pesos abertos ≠ open source completo; licença pode vetar
- Fechado: qualidade e facilidade; hospedado: controle e escala;
  local: privacidade e offline
- Decida com vetos, pesos, medição própria e registro

**Próxima aula:** do modelo escolhido ao uso em produto.
