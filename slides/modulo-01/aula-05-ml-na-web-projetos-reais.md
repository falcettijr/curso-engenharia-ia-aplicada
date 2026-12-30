---
marp: true
paginate: true
title: "Módulo 1, Aula 5 — ML na web em projetos reais"
---

# ML na web em projetos reais

**Módulo 1, Aula 5** — Base de IA e LLMs para quem programa

Vídeo e jogos: o modelo é só uma peça do pipeline

Duração: 35–50 min · Pré-requisitos: Aulas 3–4 e JavaScript básico

---

## Objetivos

- Descrever o pipeline de vídeo frame a frame
- Diferenciar classificação, detecção, segmentação e tracking
- Fazer a conta de latência × FPS
- Explicar pré e pós-processamento
- Contrastar bot por regras, adaptativo e aprendido
- Saber quando **não** usar ML

---

## O tropeço típico não é o modelo

- Inferência estoura o orçamento do frame → FPS desaba
- Modelo pesado demais para baixar
- Resultado "pisca": ninguém tratou identidade entre frames
- ML onde três regras resolveriam

Quem domina o pipeline entrega o recurso.
Quem só conhece o modelo entrega uma demo.

---

## Vídeo = imagens com prazo

| FPS | Orçamento por frame |
|-----|---------------------|
| 60 | 16,7 ms |
| 30 | 33,3 ms |
| 15 | 66,7 ms |

- Captura + pré + inferência + pós + tracking + desenho dividem o orçamento
- Latência e FPS são a mesma conta

---

## Quatro tarefas, quatro saídas

- **Classificação:** um rótulo — "gato, 0,92" (não diz onde)
- **Detecção:** caixas com classe e confiança (o quê + onde)
- **Segmentação:** máscara pixel a pixel (contorno)
- **Tracking:** identidade no tempo (é o mesmo objeto?)

Comece pela mais simples que resolve.

---

## Pipeline frame a frame

Captura → Pré-processamento → **Inferência** → Pós-processamento → Tracking → Desenho

- Inferência é o forward pass da Aula 3
- O trabalho de engenharia mora nas outras etapas
- Sem orçamento para todo frame: inferir em frames alternados + interpolar

---

## Pré-processamento

O frame da câmera ≠ tensor que o modelo espera

- Redimensionar, ajustar proporção, normalizar, montar shape/dtype
- Resolução menor = otimização mais barata (perde objeto pequeno)
- Errar aqui **não gera exceção**: gera resultado ruim silencioso

---

## Pós-processamento

A saída bruta não é a resposta

- Filtrar por limiar de confiança
- Remover caixas duplicadas (supressão de não-máximos)
- Converter coordenadas para a tela
- Suavizar no tempo: caixa que treme = efeito que treme

Limiar de confiança = custo de cada erro no **seu** produto.

---

## Tracking por proximidade (sem ML)

1. Prever posição: atual + velocidade
2. Casar com a detecção mais próxima dentro do *gate*
3. Detecção sem trilha → trilha nova
4. Trilha sem detecção → sobrevive alguns frames, depois expira

Falha clássica: oclusão → identidade perdida → objeto renasce com outro número.

---

## Exemplo: pipeline simulado

Frames sintéticos 80×60, detector de brinquedo + tracking:

- 173 detecções em 90 frames (esperado: 180)
- Erro médio do centro: 0,39 px
- Objetos se cruzam → 1 detecção → **3 trilhas para 2 objetos**
- Orçamento: 3 + 22 + 2 = 27 ms → cabe a 30 FPS, não a 60

---

## Filtros e efeitos são combinações

- Rosto + acessório: detecção + tracking + desenho
- Fundo desfocado: segmentação + composição
- Cada efeito tem orçamento próprio
- Desenhar também consome do frame

---

## ML em jogos: três papéis

- **Bots e oponentes:** comportamento de NPCs
- **Assistentes:** dica, mira assistida, acessibilidade
- **Efeitos dinâmicos:** animação e dificuldade que se adaptam

O frame é dividido com física, renderização e entrada.

---

## Bot pensa devagar, executa rápido

- Decisão (para onde ir, quem atacar): poucas vezes por segundo
- Execução do plano: código barato, todo frame
- Modelo de 10 ms: ótimo na câmera, inviável a 60 FPS no jogo

Desacoplar decisão de execução é o padrão.

---

## Regras × adaptativo × aprendido

- **Regras:** previsível, depurável, imperfeito de propósito
- **Dificuldade adaptativa:** laço de controle por regra, sem treino
- **Aprendido (reforço):** descobre estratégia; caro, opaco, difícil de calibrar

Alvo em jogo: experiência calibrada, não vitória do bot.

---

## Exemplo: bot adaptativo

Jogador simulado melhora em 60 rodadas; janela de 10:

- Venceu > 60% → dificuldade sobe; < 40% → desce
- Resultado: 39/60 vitórias (65%), dificuldade 5 → 7
- Oscila: janelas de 90% alternam com 30%

Janela curta + degrau = perseguição, não acompanhamento.

---

## Fora da demo

- Aparelho fraco, pouca luz, permissão negada
- Bateria, aquecimento, atualização sem quebrar cache
- Métricas: FPS e falha de detecção nos aparelhos reais
- **Degradação graciosa:** menos resolução, frames alternados, desligar o efeito

APIs e suporte a GPU variam por biblioteca/versão [VERIFICAR].

---

## Quando NÃO usar ML

- Uma regra resolve
- Sem dados para treinar nem métrica para avaliar
- Erro caro que precisa ser explicado
- Orçamento (latência, download, bateria) não fecha

Teste: escreva primeiro a versão por regras.

---

## Browser ou servidor?

**Browser:** modelo pequeno, resposta por frame, dado sensível, custo de servidor alto

**Servidor:** modelo grande, latência tolerável, troca de modelo sem cache, hardware imprevisível

**Híbrido:** leve no cliente, pesado no servidor.

---

## Resumo

- Deep learning com prazo: orçamento por frame manda
- Quatro tarefas: escolha a mais simples que resolve
- Qualidade percebida nasce de pré, pós e tracking
- Bot: decisão lenta, execução rápida; regras vencem na maioria
- A melhor decisão pode ser não usar ML

**Próxima aula:** Prompts que funcionam: o básico bem feito
