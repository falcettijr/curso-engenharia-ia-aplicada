# Exercícios — Módulo 1, Aula 5: ML na web em projetos reais

Pré-requisitos: Aula 5 concluída e o exemplo `exemplos/modulo-01/aula-05/pipeline-video-e-bot.mjs` rodando na sua máquina. Gabarito em `aula-05-gabarito.md` — tente antes de olhar.

## Exercício 1 — Qual tarefa resolve?

Para cada cenário, escolha a tarefa mínima suficiente (**classificação, detecção, segmentação ou detecção + tracking**) e justifique em uma frase:

a) Organizar automaticamente as fotos enviadas por usuários em álbuns "praia", "comida" e "documentos".
b) Desfocar o fundo atrás da pessoa numa videochamada, recortando o contorno dela.
c) Contar quantas pessoas distintas entraram numa loja ao longo de uma hora, a partir da câmera da porta.
d) Mostrar uma caixa ao redor de cada produto numa foto de prateleira enviada pelo usuário.
e) Colar um chapéu virtual que acompanha a cabeça do usuário sem pular para outra pessoa que aparece atrás.

## Exercício 2 — Conta de orçamento de frame

Um pipeline de vídeo custa: pré-processamento 4 ms, inferência 18 ms, pós-processamento 3 ms e desenho 5 ms.

a) Qual é o custo total por frame e o FPS máximo sustentável inferindo em todo frame?
b) Ele cabe a 60 FPS? E a 30 FPS? Quanto sobra ou falta em cada caso?
c) O produto exige 60 FPS na tela. Proponha duas estratégias para viabilizar, dizendo o que cada uma cobra em troca.
d) Num jogo a 60 FPS, física e renderização já consomem 11 ms. Quanto sobra para a IA em todo frame? O que isso sugere sobre a frequência de decisão do bot?

## Exercício 3 — Diagnosticando falhas de pipeline

Para cada sintoma, diga a causa mais provável e a primeira ação:

a) O filtro funciona na demonstração, mas no celular dos usuários o vídeo fica lento e o efeito atrasa cada vez mais em relação ao rosto.
b) Depois de trocar a resolução da câmera, o detector passou a não encontrar quase nada, sem nenhum erro no console.
c) O contador de pessoas marca sempre mais gente do que realmente passou, principalmente quando duas pessoas se cruzam.
d) A caixa ao redor do rosto treme alguns pixels a cada frame, e o acessório virtual treme junto.
e) O recurso detecta objetos que não existem em cenas com pouca luz, gerando alertas falsos.

## Exercício 4 — Limiar de confiança é decisão de produto

Dois produtos usam o mesmo detector de pessoas. O produto A é um filtro divertido de videochamada; o produto B dispara um alerta de segurança quando detecta uma pessoa numa área restrita.

a) Para cada produto, diga se o limiar de confiança deve ser relativamente alto ou baixo, e qual erro você prefere cometer.
b) Por que copiar o limiar da demonstração da biblioteca é uma má ideia nos dois casos?
c) Que dados você coletaria para escolher o limiar com fundamento?

## Exercício 5 — Bot por regras, adaptativo ou aprendido?

Classifique cada caso como **regras**, **regras com dificuldade adaptativa** ou **ML aprendido**, justificando pelo custo/benefício:

a) Um guarda de jogo furtivo que patrulha, investiga ruídos e persegue o jogador, com comportamento que o time de design precisa ajustar e depurar.
b) Um jogo casual que deve manter jogadores de níveis muito diferentes vencendo cerca de metade das partidas.
c) Um oponente de jogo de estratégia complexo, em que o time quer estratégias emergentes que ninguém programou e tem infraestrutura para treinar milhões de partidas.
d) Animação de personagens que reage de forma natural a terrenos variados, difícil de especificar com regras.

## Exercício 6 — Prático: mexendo no exemplo e decidindo um cenário

a) Rode o exemplo como está e registre detecções, erro médio do centro, trilhas criadas e o resultado do bot. Explique por que há 3 trilhas para 2 objetos.
b) Mude `MAX_FRAMES_PERDIDA` para 12 e rode de novo. O que muda? Descreva um cenário real em que esse valor maior prejudicaria.
c) No bot, teste `JANELA` em 5 e em 20 e compare oscilação e taxa final de vitórias do jogador. Qual você escolheria para um jogo casual, e por quê?
d) Cenário de decisão: um app web quer (i) filtro de rosto em tempo real na câmera do usuário e (ii) análise detalhada de vídeos enviados, gerando relatório minutos depois. Para cada recurso, decida browser ou servidor com pelo menos dois critérios da aula. Depois, descreva um terceiro recurso hipotético desse app em que a resposta certa seria **não usar ML**, justificando.
