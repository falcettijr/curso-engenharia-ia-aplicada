# Exemplo da Aula 5 — Pipeline de vídeo e bot adaptativo (simulação)

Módulo 1, Aula 5 — ML na web em projetos reais.

Simulação em JavaScript puro, sem dependências, das duas metades da aula:
um pipeline de vídeo frame a frame (frames sintéticos, detector de
brinquedo e tracking por proximidade) e um bot de jogo com dificuldade
adaptativa por regra, sem ML. Não há câmera nem modelo de verdade — de
propósito: o estudo é o pipeline ao redor do modelo.

## Como rodar

Requer apenas Node.js instalado:

```bash
node pipeline-video-e-bot.mjs
```

## O que observar

- **Detecções e erro:** 173 detecções em 90 frames (esperado: 180), com
  erro médio do centro de 0,39 px contra as posições reais dos objetos.
- **A falha de identidade:** por volta do frame 30 os objetos se cruzam e
  se sobrepõem, viram uma detecção só, uma trilha expira e o objeto
  renasce como trilha #3 — 3 trilhas para 2 objetos reais.
- **Orçamento de latência:** com custos simulados de 27 ms por frame
  (3 pré + 22 inferência + 2 pós), cabe a 30 FPS e não cabe a 60 FPS.
- **Bot adaptativo:** o jogador simulado vence 39 de 60 rodadas (65%) e a
  dificuldade sobe de 5 para 7, oscilando entre janelas.
- O código usa **seed fixa**: a saída é a mesma a cada execução, exceto o
  tempo real medido, que depende da sua máquina.

## Conceitos ligados ao código

| Conceito da aula | Onde aparece no código |
| --- | --- |
| Frame e captura | `gerarFrame` (frames sintéticos 80×60 com ruído) |
| Detecção (caixa + centro) | `detectar` (limiar de brilho + componentes conectados) |
| Limiar de confiança (análogo) | constante `LIMIAR_BRILHO` |
| Pós-processamento | filtro `AREA_MINIMA`, caixa delimitadora e centro |
| Tracking por proximidade | `atualizarTracking` (prever, casar no `GATE`, nascer, expirar) |
| Oclusão e perda de identidade | cruzamento dos objetos; `MAX_FRAMES_PERDIDA` |
| Orçamento de latência/FPS | bloco de custos simulados (27 ms/frame) |
| Dificuldade adaptativa sem ML | controlador por janela no bloco do bot |

## Experimentos sugeridos

1. Aumente `MAX_FRAMES_PERDIDA` para 12 e veja se as trilhas voltam a
   ser 2 — e pense no risco quando um objeto sai de cena de verdade.
2. Teste `GATE` em 3 e em 25 e relacione com a velocidade dos objetos.
3. Baixe `LIMIAR_BRILHO` para 50, dentro da faixa do ruído do fundo
   (que chega a 55), e observe os falsos positivos.
4. No bot, compare `JANELA` em 5, 10 e 20: oscilação versus velocidade
   de acompanhamento do jogador.
