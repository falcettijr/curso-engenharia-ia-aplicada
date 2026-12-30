---
marp: true
theme: default
paginate: true
title: "De onde veio a IA: história e contexto"
---

# De onde veio a IA: história e contexto

Módulo 1 — Base de IA e LLMs para quem programa
Aula 1 · 30–45 min · Nível iniciante em IA

---

# Objetivos

- Explicar a origem da ideia de "máquina inteligente"
- Ordenar os marcos: Turing → Dartmouth → perceptron → especialistas → ML → deep learning → transformers → LLMs
- Explicar os invernos da IA
- Distinguir IA, ML, deep learning e LLM
- Separar hype de capacidade real

---

# A ideia é antiga

- Mitos: Talos, Golem — fabricar um agente e controlá-lo
- Autômatos: imitam comportamento sem entender
- Babbage e Lovelace: máquina programável + algoritmo
- Boole: lógica como álgebra
- Faltava meio de execução: computador rápido e barato

---

# Turing (1950)

- "As máquinas podem pensar?" → pergunta trocada por teste
- Jogo de imitação: comportamento em conversa
- Lição permanente: fluência ≠ verdade
- Espírito moderno: avaliação (evals) com números

1943: neurônio artificial de McCulloch e Pitts

---

# Dartmouth (1956) e perceptron (1958)

- Nasce o nome "inteligência artificial"
- IA simbólica: símbolos, regras, lógica e busca
- Perceptron (Rosenblatt): aprender pesos de exemplos
- Duas linhagens nascem juntas e disputam a área

---

# Primeiro inverno

- Sistemas bons em mundos de brinquedo, frágeis no mundo real
- Explosão combinatória da busca
- 1969: limites do perceptron de uma camada (XOR)
- Promessa > capacidade → financiamento some

---

# Sistemas especialistas (anos 1980)

- Regras de especialistas viram produto (MYCIN, XCON)
- Gargalo: manutenção de milhares de regras
- Custo de extrair conhecimento humano
- Fim dos anos 1980: segundo inverno

Regra à mão: ótima em domínio estável, passivo quando cresce.

---

# Virada estatística: ML

- Aprender padrões dos dados, com probabilidade
- Anos 1990–2000: regressão, árvores, SVM, bayesianos
- Spam, recomendação, fraude, busca — sem alarde
- 1997: Deep Blue vence Kasparov (busca + hardware)

---

# Deep learning e ImageNet (2012)

- AlexNet: rede convolucional profunda em GPU
- Receita: modelo grande + muitos dados + GPU
- A rede aprende as representações sozinha
- Visão, fala, tradução, jogos (AlphaGo, 2016)

---

# Transformers (2017)

- "Attention Is All You Need"
- Atenção substitui processamento sequencial
- Treino paralelo + relações de longa distância
- 2018: BERT e GPT — pré-treino em escala
- 2020: GPT-3 executa tarefas via prompt

---

# Era dos LLMs e agentes

- Fim de 2022: ChatGPT populariza a conversa com LLM
- Multimodalidade, chamada de ferramentas, contextos maiores
- Agentes: planejar → chamar ferramenta → observar → iterar
- MCP: protocolo aberto de integração

---

# Linha do tempo

1950 Turing · 1956 Dartmouth · 1958 Perceptron
1969 Limites · Anos 1980 Especialistas · 1997 Deep Blue
2012 AlexNet · 2017 Transformers · 2020 GPT-3
2022 ChatGPT · Hoje: agentes e ferramentas

Progresso em ciclos, não em linha reta.

---

# Hype versus capacidade real

Pergunte sempre:

1. Em que tarefa mensurável melhorou? Qual a taxa de erro?
2. Quando erra, o erro é barato ou caro e silencioso?
3. Quanto custa por uso vs. alternativa simples?
4. Depende de fornecedor/preço que pode mudar?

Adjetivo não é engenharia.

---

# O que muda para o dev

- Linguagem natural virou interface de programação
- Valor migrou para contexto, ferramentas e controle
- Erro probabilístico virou parte do design
- Teste vira avaliação estatística

---

# Armadilhas

- Tratar IA, ML, deep learning e LLM como sinônimos
- Achar que a IA começou em 2022
- Confundir fluência com verdade
- Generalizar a partir da demonstração
- Descartar regra e ML clássico por preconceito
- Ignorar custo e latência

---

# Resumo

- Ideia antiga, campo desde 1956, ciclos de hype e inverno
- Simbólico → especialistas → ML estatístico → deep learning
- Transformers destravaram linguagem em escala
- LLMs: instruir em linguagem natural; engenharia = contexto + controle + avaliação

---

# Exercício

Rode o exemplo da aula:

```bash
node exemplos/modulo-01/aula-01/linha-do-tempo.mjs --era "Deep Learning"
```

Depois: adicione um marco ao array e explique, em um parágrafo,
por que os maiores intervalos coincidem com os invernos.

Próxima aula: como um LLM funciona por dentro.
