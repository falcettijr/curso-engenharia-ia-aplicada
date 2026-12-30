# Gabarito — Módulo 1, Aula 5: ML na web em projetos reais

## Exercício 1

a) **Classificação.** Só o rótulo da foto inteira importa; localizar objetos seria pagar por saída que ninguém usa.
b) **Segmentação.** Desfocar o fundo recortando o contorno exige máscara pixel a pixel; uma caixa desfocaria também parte da pessoa e deixaria fundo nítido nos cantos.
c) **Detecção + tracking.** Detectar pessoas frame a frame conta a mesma pessoa dezenas de vezes; a trilha é o que transforma detecções em "pessoas distintas".
d) **Detecção.** O pedido é exatamente caixas ao redor dos produtos numa imagem estática; sem vídeo, tracking não entra.
e) **Detecção + tracking.** O chapéu precisa acompanhar a mesma cabeça entre frames e não pular para a pessoa atrás: identidade e suavização são trabalho do tracking.

## Exercício 2

a) Custo total: 4 + 18 + 3 + 5 = **30 ms por frame**. FPS máximo inferindo em todo frame: 1000 / 30 ≈ **33 FPS**.
b) A 60 FPS o orçamento é 16,7 ms: **não cabe**, faltam 13,3 ms. A 30 FPS o orçamento é 33,3 ms: **cabe**, sobrando 3,3 ms — margem pequena, que um aparelho mais fraco pode consumir.
c) Exemplos válidos: **inferir em frames alternados** e interpolar com o tracking (cobra tracking decente e aceita resultado de ML a 30 Hz sob desenho a 60 Hz); **reduzir a resolução de entrada** do modelo (cobra detalhe em objetos pequenos); **modelo menor/quantizado** (pode custar precisão); mover pré/pós-processamento para fora do caminho crítico. Qualquer duas com o custo explicitado.
d) Sobram 16,7 − 11 = **5,7 ms** por frame para a IA — pouco para inferência relevante em todo frame. Sugestão: o bot **decide em baixa frequência** (algumas vezes por segundo, podendo gastar mais nessa decisão) e executa o plano com código barato nos demais frames.

## Exercício 3

a) **Pipeline acima do orçamento no aparelho real.** O custo por frame excede o intervalo entre frames, a fila cresce e o atraso aumenta. Primeira ação: medir o custo de cada etapa no aparelho-alvo e degradar — frames alternados, resolução menor ou modelo menor.
b) **Pré-processamento divergente.** A troca de resolução provavelmente mudou tamanho/proporção/normalização da entrada em relação ao treino; o modelo roda e devolve lixo silencioso. Primeira ação: conferir a entrada que chega ao modelo contra o formato esperado.
c) **Falta de tracking (ou identidade perdida na oclusão).** Sem trilhas, cada frame conta de novo; no cruzamento, uma identidade morre e renasce como pessoa nova. Primeira ação: adicionar tracking e medir trilhas criadas versus pessoas reais.
d) **Falta de suavização temporal.** A detecção oscila alguns pixels entre frames. Primeira ação: média móvel sobre posição/tamanho e uso da velocidade estimada pelo tracking.
e) **Limiar de confiança baixo demais para o cenário** (ou modelo fora da distribuição de treino: pouca luz). Primeira ação: subir o limiar e testar com vídeo real nas condições de uso, medindo falsos positivos e objetos perdidos.

## Exercício 4

a) **Produto A (filtro):** limiar relativamente **baixo** — prefere detectar a mais (falso positivo ocasional é só um efeito estranho por um instante) a perder o rosto e o filtro piscar. **Produto B (alerta):** limiar relativamente **alto** — prefere perder uma detecção fraca a disparar alarme falso, que custa atenção humana e credibilidade do sistema. (Se o custo de *não* detectar fosse catastrófico, a resposta inverteria — o ponto é decidir pelo custo de cada erro.)
b) Porque o limiar da demonstração foi escolhido para a foto e o cenário da demonstração, não para o seu produto, sua câmera, sua iluminação e seu custo de erro. Ele é um ponto de partida, não uma decisão.
c) Vídeo real das condições de uso, rotulado (onde há e onde não há pessoa), para medir falsos positivos e objetos perdidos em vários limiares e escolher o ponto em que o custo total dos erros é menor. Em produção, telemetria dessas taxas por aparelho e condição.

## Exercício 5

a) **Regras.** Comportamento especificável (patrulhar, investigar, perseguir), necessidade de ajuste e depuração pelo time de design e imperfeição calibrável pedem máquina de estados e heurísticas, não modelo opaco.
b) **Regras com dificuldade adaptativa.** A meta é taxa de sucesso-alvo por jogador; um laço de controle sobre parâmetros do bot resolve sem treino, dados ou opacidade.
c) **ML aprendido.** É o caso em que regras não alcançam o comportamento desejado (estratégias emergentes) e há infraestrutura de treino e avaliação em escala para pagar o custo.
d) **ML aprendido** (ou híbrido). Animação natural em terrenos variados é difícil de especificar à mão; modelos treinados em movimento real são a ferramenta típica — desde que caibam no orçamento do frame.

## Exercício 6

a) Referência (seed fixa): **173 detecções** em 90 frames (esperado: 180), erro médio do centro de **0,39 px**, **3 trilhas** criadas e jogador vencendo **39/60 (65%)**, dificuldade final 7. As 3 trilhas: por volta do frame 30 os objetos se sobrepõem e viram uma detecção só; a trilha sem detecção expira após 3 frames e, ao se separarem, o objeto renasce com identidade nova.
b) Com `MAX_FRAMES_PERDIDA = 12`, as trilhas voltam a ser **2**: a trilha sobrevive à oclusão inteira andando pela previsão. O risco: se um objeto sair de cena de verdade e outro entrar perto da posição prevista dentro desses 12 frames, ele herda a identidade errada — e trilhas "fantasma" continuam sendo desenhadas/contadas por mais tempo.
c) Referência: `JANELA = 5` → jogador vence 36/60 (60%), dificuldade final 9; `JANELA = 20` → 41/60 (68%), dificuldade final 7. Janela curta reage rápido e oscila mais (persegue ruído de poucas rodadas); janela longa é mais estável, mas demora a acompanhar quem melhora rápido — por isso a taxa final de vitórias é maior. Para jogo casual, em geral prefere-se estabilidade com reação moderada (janela intermediária, passos menores), porque oscilação de dificuldade é percebida como injustiça pelo jogador.
d) (i) Filtro de rosto em tempo real: **browser** — resposta precisa acompanhar o frame (latência), o frame é dado sensível que não deve sair do aparelho (privacidade) e a tarefa é delimitada, viável com modelo pequeno. (ii) Análise de vídeos enviados com relatório minutos depois: **servidor** — a latência da rede é irrelevante, o modelo pode ser grande e trocado sem depender de cache do cliente, e o hardware do usuário deixa de importar. (iii) Exemplo válido de **não usar ML**: algo resolvido por regra, como ajustar a dificuldade de um mini-jogo conforme o desempenho recente, validar formato de dados enviados, ou ordenar/rotear itens por critérios legíveis — justificando que regra é mais barata, previsível e depurável, sem dados de treino nem avaliação de modelo.
