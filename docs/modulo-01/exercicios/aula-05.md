# Exercícios interativos — Módulo 1, Aula 5: ML na web em projetos reais

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-05">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Qual tarefa resolve?

Para cada cenário, escolha a tarefa mínima suficiente (**classificação, detecção, segmentação ou detecção + tracking**) e justifique em uma frase:

a) Organizar automaticamente as fotos enviadas por usuários em álbuns "praia", "comida" e "documentos".
b) Desfocar o fundo atrás da pessoa numa videochamada, recortando o contorno dela.
c) Contar quantas pessoas distintas entraram numa loja ao longo de uma hora, a partir da câmera da porta.
d) Mostrar uma caixa ao redor de cada produto numa foto de prateleira enviada pelo usuário.
e) Colar um chapéu virtual que acompanha a cabeça do usuário sem pular para outra pessoa que aparece atrás.

<div class="exercicio-form" data-exercicio="aula-05-ex1">
  <label class="exercicio-rotulo" for="aula-05-ex1-resposta">Sua resposta</label>
  <textarea id="aula-05-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-05-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-05-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-05-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Classificação.** Só o rótulo da foto inteira importa; localizar objetos seria pagar por saída que ninguém usa.
    b) **Segmentação.** Desfocar o fundo recortando o contorno exige máscara pixel a pixel; uma caixa desfocaria também parte da pessoa e deixaria fundo nítido nos cantos.
    c) **Detecção + tracking.** Detectar pessoas frame a frame conta a mesma pessoa dezenas de vezes; a trilha é o que transforma detecções em "pessoas distintas".
    d) **Detecção.** O pedido é exatamente caixas ao redor dos produtos numa imagem estática; sem vídeo, tracking não entra.
    e) **Detecção + tracking.** O chapéu precisa acompanhar a mesma cabeça entre frames e não pular para a pessoa atrás: identidade e suavização são trabalho do tracking.

## Exercício 2 — Conta de orçamento de frame

Um pipeline de vídeo custa: pré-processamento 4 ms, inferência 18 ms, pós-processamento 3 ms e desenho 5 ms.

a) Qual é o custo total por frame e o FPS máximo sustentável inferindo em todo frame?
b) Ele cabe a 60 FPS? E a 30 FPS? Quanto sobra ou falta em cada caso?
c) O produto exige 60 FPS na tela. Proponha duas estratégias para viabilizar, dizendo o que cada uma cobra em troca.
d) Num jogo a 60 FPS, física e renderização já consomem 11 ms. Quanto sobra para a IA em todo frame? O que isso sugere sobre a frequência de decisão do bot?

<div class="exercicio-form" data-exercicio="aula-05-ex2">
  <label class="exercicio-rotulo" for="aula-05-ex2-resposta">Sua resposta</label>
  <textarea id="aula-05-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-05-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-05-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-05-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Custo total: 4 + 18 + 3 + 5 = **30 ms por frame**. FPS máximo inferindo em todo frame: 1000 / 30 ≈ **33 FPS**.
    b) A 60 FPS o orçamento é 16,7 ms: **não cabe**, faltam 13,3 ms. A 30 FPS o orçamento é 33,3 ms: **cabe**, sobrando 3,3 ms — margem pequena, que um aparelho mais fraco pode consumir.
    c) Exemplos válidos: **inferir em frames alternados** e interpolar com o tracking (cobra tracking decente e aceita resultado de ML a 30 Hz sob desenho a 60 Hz); **reduzir a resolução de entrada** do modelo (cobra detalhe em objetos pequenos); **modelo menor/quantizado** (pode custar precisão); mover pré/pós-processamento para fora do caminho crítico. Qualquer duas com o custo explicitado.
    d) Sobram 16,7 − 11 = **5,7 ms** por frame para a IA — pouco para inferência relevante em todo frame. Sugestão: o bot **decide em baixa frequência** (algumas vezes por segundo, podendo gastar mais nessa decisão) e executa o plano com código barato nos demais frames.

## Exercício 3 — Diagnosticando falhas de pipeline

Para cada sintoma, diga a causa mais provável e a primeira ação:

a) O filtro funciona na demonstração, mas no celular dos usuários o vídeo fica lento e o efeito atrasa cada vez mais em relação ao rosto.
b) Depois de trocar a resolução da câmera, o detector passou a não encontrar quase nada, sem nenhum erro no console.
c) O contador de pessoas marca sempre mais gente do que realmente passou, principalmente quando duas pessoas se cruzam.
d) A caixa ao redor do rosto treme alguns pixels a cada frame, e o acessório virtual treme junto.
e) O recurso detecta objetos que não existem em cenas com pouca luz, gerando alertas falsos.

<div class="exercicio-form" data-exercicio="aula-05-ex3">
  <label class="exercicio-rotulo" for="aula-05-ex3-resposta">Sua resposta</label>
  <textarea id="aula-05-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-05-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-05-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-05-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Pipeline acima do orçamento no aparelho real.** O custo por frame excede o intervalo entre frames, a fila cresce e o atraso aumenta. Primeira ação: medir o custo de cada etapa no aparelho-alvo e degradar — frames alternados, resolução menor ou modelo menor.
    b) **Pré-processamento divergente.** A troca de resolução provavelmente mudou tamanho/proporção/normalização da entrada em relação ao treino; o modelo roda e devolve lixo silencioso. Primeira ação: conferir a entrada que chega ao modelo contra o formato esperado.
    c) **Falta de tracking (ou identidade perdida na oclusão).** Sem trilhas, cada frame conta de novo; no cruzamento, uma identidade morre e renasce como pessoa nova. Primeira ação: adicionar tracking e medir trilhas criadas versus pessoas reais.
    d) **Falta de suavização temporal.** A detecção oscila alguns pixels entre frames. Primeira ação: média móvel sobre posição/tamanho e uso da velocidade estimada pelo tracking.
    e) **Limiar de confiança baixo demais para o cenário** (ou modelo fora da distribuição de treino: pouca luz). Primeira ação: subir o limiar e testar com vídeo real nas condições de uso, medindo falsos positivos e objetos perdidos.

## Exercício 4 — Limiar de confiança é decisão de produto

Dois produtos usam o mesmo detector de pessoas. O produto A é um filtro divertido de videochamada; o produto B dispara um alerta de segurança quando detecta uma pessoa numa área restrita.

a) Para cada produto, diga se o limiar de confiança deve ser relativamente alto ou baixo, e qual erro você prefere cometer.
b) Por que copiar o limiar da demonstração da biblioteca é uma má ideia nos dois casos?
c) Que dados você coletaria para escolher o limiar com fundamento?

<div class="exercicio-form" data-exercicio="aula-05-ex4">
  <label class="exercicio-rotulo" for="aula-05-ex4-resposta">Sua resposta</label>
  <textarea id="aula-05-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-05-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-05-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-05-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Produto A (filtro):** limiar relativamente **baixo** — prefere detectar a mais (falso positivo ocasional é só um efeito estranho por um instante) a perder o rosto e o filtro piscar. **Produto B (alerta):** limiar relativamente **alto** — prefere perder uma detecção fraca a disparar alarme falso, que custa atenção humana e credibilidade do sistema. (Se o custo de *não* detectar fosse catastrófico, a resposta inverteria — o ponto é decidir pelo custo de cada erro.)
    b) Porque o limiar da demonstração foi escolhido para a foto e o cenário da demonstração, não para o seu produto, sua câmera, sua iluminação e seu custo de erro. Ele é um ponto de partida, não uma decisão.
    c) Vídeo real das condições de uso, rotulado (onde há e onde não há pessoa), para medir falsos positivos e objetos perdidos em vários limiares e escolher o ponto em que o custo total dos erros é menor. Em produção, telemetria dessas taxas por aparelho e condição.

## Exercício 5 — Bot por regras, adaptativo ou aprendido?

Classifique cada caso como **regras**, **regras com dificuldade adaptativa** ou **ML aprendido**, justificando pelo custo/benefício:

a) Um guarda de jogo furtivo que patrulha, investiga ruídos e persegue o jogador, com comportamento que o time de design precisa ajustar e depurar.
b) Um jogo casual que deve manter jogadores de níveis muito diferentes vencendo cerca de metade das partidas.
c) Um oponente de jogo de estratégia complexo, em que o time quer estratégias emergentes que ninguém programou e tem infraestrutura para treinar milhões de partidas.
d) Animação de personagens que reage de forma natural a terrenos variados, difícil de especificar com regras.

<div class="exercicio-form" data-exercicio="aula-05-ex5">
  <label class="exercicio-rotulo" for="aula-05-ex5-resposta">Sua resposta</label>
  <textarea id="aula-05-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-05-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-05-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-05-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Regras.** Comportamento especificável (patrulhar, investigar, perseguir), necessidade de ajuste e depuração pelo time de design e imperfeição calibrável pedem máquina de estados e heurísticas, não modelo opaco.
    b) **Regras com dificuldade adaptativa.** A meta é taxa de sucesso-alvo por jogador; um laço de controle sobre parâmetros do bot resolve sem treino, dados ou opacidade.
    c) **ML aprendido.** É o caso em que regras não alcançam o comportamento desejado (estratégias emergentes) e há infraestrutura de treino e avaliação em escala para pagar o custo.
    d) **ML aprendido** (ou híbrido). Animação natural em terrenos variados é difícil de especificar à mão; modelos treinados em movimento real são a ferramenta típica — desde que caibam no orçamento do frame.

## Exercício 6 — Prático: mexendo no exemplo e decidindo um cenário

a) Rode o exemplo como está e registre detecções, erro médio do centro, trilhas criadas e o resultado do bot. Explique por que há 3 trilhas para 2 objetos.
b) Mude `MAX_FRAMES_PERDIDA` para 12 e rode de novo. O que muda? Descreva um cenário real em que esse valor maior prejudicaria.
c) No bot, teste `JANELA` em 5 e em 20 e compare oscilação e taxa final de vitórias do jogador. Qual você escolheria para um jogo casual, e por quê?
d) Cenário de decisão: um app web quer (i) filtro de rosto em tempo real na câmera do usuário e (ii) análise detalhada de vídeos enviados, gerando relatório minutos depois. Para cada recurso, decida browser ou servidor com pelo menos dois critérios da aula. Depois, descreva um terceiro recurso hipotético desse app em que a resposta certa seria **não usar ML**, justificando.

<div class="exercicio-form" data-exercicio="aula-05-ex6">
  <label class="exercicio-rotulo" for="aula-05-ex6-resposta">Sua resposta</label>
  <textarea id="aula-05-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-05-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-05-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-05-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Referência (seed fixa): **173 detecções** em 90 frames (esperado: 180), erro médio do centro de **0,39 px**, **3 trilhas** criadas e jogador vencendo **39/60 (65%)**, dificuldade final 7. As 3 trilhas: por volta do frame 30 os objetos se sobrepõem e viram uma detecção só; a trilha sem detecção expira após 3 frames e, ao se separarem, o objeto renasce com identidade nova.
    b) Com `MAX_FRAMES_PERDIDA = 12`, as trilhas voltam a ser **2**: a trilha sobrevive à oclusão inteira andando pela previsão. O risco: se um objeto sair de cena de verdade e outro entrar perto da posição prevista dentro desses 12 frames, ele herda a identidade errada — e trilhas "fantasma" continuam sendo desenhadas/contadas por mais tempo.
    c) Referência: `JANELA = 5` → jogador vence 36/60 (60%), dificuldade final 9; `JANELA = 20` → 41/60 (68%), dificuldade final 7. Janela curta reage rápido e oscila mais (persegue ruído de poucas rodadas); janela longa é mais estável, mas demora a acompanhar quem melhora rápido — por isso a taxa final de vitórias é maior. Para jogo casual, em geral prefere-se estabilidade com reação moderada (janela intermediária, passos menores), porque oscilação de dificuldade é percebida como injustiça pelo jogador.
    d) (i) Filtro de rosto em tempo real: **browser** — resposta precisa acompanhar o frame (latência), o frame é dado sensível que não deve sair do aparelho (privacidade) e a tarefa é delimitada, viável com modelo pequeno. (ii) Análise de vídeos enviados com relatório minutos depois: **servidor** — a latência da rede é irrelevante, o modelo pode ser grande e trocado sem depender de cache do cliente, e o hardware do usuário deixa de importar. (iii) Exemplo válido de **não usar ML**: algo resolvido por regra, como ajustar a dificuldade de um mini-jogo conforme o desempenho recente, validar formato de dados enviados, ou ordenar/rotear itens por critérios legíveis — justificando que regra é mais barata, previsível e depurável, sem dados de treino nem avaliação de modelo.
