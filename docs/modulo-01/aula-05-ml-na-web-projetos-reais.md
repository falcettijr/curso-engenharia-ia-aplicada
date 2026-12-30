# Módulo 1, Aula 5 — ML na web em projetos reais

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 5 — ML na web em projetos reais
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo
**Pré-requisitos:** [Aula 3 — Machine Learning na web: tensores e redes neurais](aula-03-fundamentos-de-web-machine-learning.md) e Aula 4 (primeira IA do zero e o ciclo de treino); JavaScript básico
**Nível:** iniciante em machine learning, intermediário em programação

Nas Aulas 3 e 4 você viu a máquina por dentro: tensores, redes, perda, gradiente e o ciclo de treino. Esta aula muda a pergunta: como um modelo vira produto no browser, em tempo real, sem travar a página? Os cenários são **vídeo** (detecção, tracking e filtros) e **jogos** (bots, assistentes e efeitos dinâmicos). A tese: em produção, o modelo é só uma peça do pipeline — e raramente a que quebra.

## Objetivos de aprendizagem

Ao terminar esta aula, você deve ser capaz de:

1. Descrever o pipeline de vídeo frame a frame, da captura ao desenho na tela.
2. Diferenciar classificação, detecção, segmentação e tracking, escolhendo a tarefa certa para um problema.
3. Fazer a conta de latência e FPS que decide se dá para inferir em todo frame — e o que fazer quando não dá.
4. Explicar o papel do pré-processamento e do pós-processamento no trabalho real.
5. Contrastar bot por regras com bot aprendido por ML, incluindo dificuldade adaptativa sem treino.
6. Argumentar quando **não** usar ML — e defender browser versus servidor com números.

## Por que isso importa

Filtro que segue seu rosto, fundo desfocado, jogo cujo oponente se adapta ao seu nível, acessibilidade por gestos: deep learning no cliente, dezenas de vezes por segundo. E é onde projetos reais tropeçam, quase nunca por falta de modelo melhor: inferência que estoura o orçamento do frame, modelo pesado demais, resultado que "pisca" porque ninguém tratou a identidade entre frames, ML onde três regras resolveriam. Quem domina o pipeline entrega o recurso; quem só conhece o modelo entrega uma demo.

## Conceitos

### Vídeo é uma sequência de imagens com prazo

Para o seu código, vídeo é uma sequência de **frames**: imagens estáticas numa cadência. A 30 FPS (frames por segundo), um frame novo chega a cada 33,3 ms; a 60 FPS, a cada 16,7 ms. Esse intervalo é o **orçamento de latência**: capturar, preparar, inferir, interpretar e desenhar precisam caber nele, ou você atrasa, descarta frames e degrada a experiência. O orçamento ainda é compartilhado com o resto da página — renderização, animações, o desenho do resultado. Num jogo, o loop inteiro (entrada, física, IA, desenho) divide os mesmos 16,7 ms.

Duas consequências. Primeira: **latência e FPS são a mesma conta**. Se o pipeline custa 27 ms, ele sustenta 30 FPS, mas não 60; insistir em inferir em todo frame a 60 FPS gera fila e atraso crescente, não "60 resultados por segundo". Segunda: quando a inferência não cabe em todo frame, a saída clássica é **inferir em frames alternados** e preencher os intervalos com estimativa barata — se você sabe onde o objeto estava e para onde se movia, projeta a posição seguinte sem chamar o modelo. É o papel do tracking, e é a conta que o exemplo faz com números.

### Quatro tarefas que não são sinônimos

**Classificação** responde "o que há nesta imagem?" com um rótulo e uma confiança: "gato, 0,92". Não diz onde. Serve para organizar fotos, moderar conteúdo, reconhecer um gesto já recortado. É a mais barata das quatro.

**Detecção** responde "o que há, e onde?": para cada objeto, classe, confiança e uma **caixa delimitadora** (bounding box). É a base de contar pessoas, localizar rostos para um filtro, achar o produto na prateleira. Devolve uma lista de tamanho variável, o que obriga o pós-processamento a decidir o que fica.

**Segmentação** responde "quais pixels pertencem a quê?": em vez de caixa, uma **máscara** pixel a pixel. Permite trocar ou desfocar o fundo recortando o contorno da pessoa, ou pintar um efeito só sobre o cabelo. É a saída mais rica e, em geral, a mais cara de produzir e desenhar.

**Tracking** (rastreamento) responde "é o mesmo objeto do frame anterior?": mantém a **identidade** de cada objeto ao longo do tempo, ligando detecções sucessivas numa **trilha** (track) com posição, velocidade e histórico. Sem ele, cada frame é um mundo novo: o filtro pula de rosto em rosto, a contagem conta a mesma pessoa dez vezes. E tracking não é, necessariamente, ML: a versão mínima é geometria e bom senso.

A regra de escolha é começar pela tarefa mais simples que resolve: se um rótulo basta, não pague detecção; se uma caixa basta, não pague máscara; se o objeto precisa de identidade no tempo, detecção sozinha não basta, por melhor que seja o modelo.

### O pipeline frame a frame

```mermaid
flowchart LR
    A["Captura<br/>frame da câmera"] --> B["Pré-processamento<br/>redimensionar, normalizar"]
    B --> C["Inferência<br/>modelo devolve saída bruta"]
    C --> D["Pós-processamento<br/>filtrar, limpar, converter"]
    D --> E["Tracking<br/>identidade entre frames"]
    E --> F["Desenho<br/>canvas / WebGL sobre o vídeo"]
    E -.->|"posição prevista nos<br/>frames sem inferência"| F
```

A **captura** pega o frame da câmera, envolvendo permissão do usuário — e a decisão: o que acontece se ele negar? A **inferência** é o forward pass da Aula 3. As demais etapas são onde mora o trabalho de engenharia.

### Pré-processamento: o frame não é o tensor que o modelo espera

O modelo foi treinado esperando entrada num formato exato: determinado tamanho, valores normalizados para uma faixa específica, shape e dtype definidos (Aula 3). A câmera entrega outra coisa: resolução maior, outra proporção, valores de 0 a 255. O **pré-processamento** traduz: redimensionar (modelo de detecção raramente precisa da resolução cheia), recortar ou preencher para a proporção esperada, normalizar e montar o tensor.

Dois cuidados. **Reduzir a resolução é a otimização mais barata que existe**: inferir com metade da largura e da altura é muito mais rápido, ao custo de enxergar objetos pequenos com menos detalhe. E **pré-processamento errado não gera erro, gera resultado ruim**: normalizar diferente do treino ou distorcer a proporção faz o modelo rodar feliz e devolver lixo silencioso — bug que não aparece no console, aparece no usuário dizendo que "não funciona".

### Pós-processamento: a saída bruta não é a resposta

A saída bruta de um detector traz muitas caixas candidatas, incluindo duplicadas sobre o mesmo objeto e palpites de baixa confiança. O **pós-processamento** filtra por um **limiar de confiança**, remove duplicatas mantendo a caixa mais confiante de cada objeto (supressão de não-máximos) e converte coordenadas da imagem reduzida de volta para a tela.

O limiar é decisão de produto disfarçada de número: alto, menos falsos positivos e mais objetos perdidos; baixo, o contrário. Num filtro de rosto, perder o rosto por um frame é um piscar irritante; num contador de pessoas, falso positivo infla o número. Não há valor certo no abstrato — há o custo de cada erro no seu caso, medido com vídeo real, não com a foto da demonstração. Some a **suavização temporal**: mesmo com detecção perfeita, a caixa treme alguns pixels entre frames, e o efeito colado nela treme junto. Médias móveis e a velocidade do tracking transformam detecção nervosa em movimento estável. Boa parte da "qualidade" percebida num filtro é pós-processamento, não modelo.

### Tracking simples: identidade por proximidade

O tracking mínimo dispensa ML. Para cada trilha, **prevê-se** a próxima posição somando a velocidade atual e casa-se a trilha com a detecção mais próxima dessa previsão, dentro de uma distância máxima (o *gate*). Detecção sem trilha vira trilha nova; trilha sem detecção sobrevive alguns frames "perdida" — **oclusão** breve, alguém passando na frente — andando pela previsão, até expirar.

Isso resolve o caso comum e falha de formas instrutivas: objetos que se cruzam podem trocar de identidade; sobrepostos, viram uma detecção só e uma trilha renasce com outro número — falha que o exemplo reproduz de propósito. Tracking sofisticado usa também aparência, mas a estrutura é a mesma. Os efeitos clássicos são combinações das peças: localizar o rosto, suavizar a posição e colar um acessório; segmentar a pessoa e desfocar o fundo. Cada um tem seu orçamento — máscara cheia a 60 FPS é pedido muito diferente de caixa a 15 FPS com interpolação — e desenhar também consome do frame.

### ML em jogos: três usos, três orçamentos

Em jogos, ML aparece em três papéis. **Bots e oponentes**: comportamento de personagens não jogáveis, do patrulha simples ao oponente que reage ao seu estilo. **Assistentes**: sistemas que observam o jogador e ajudam — dica contextual, mira assistida, acessibilidade por gestos ou voz. **Efeitos dinâmicos**: conteúdo adaptado em tempo real, como animação que responde ao ambiente ou dificuldade que se ajusta.

O orçamento é ainda mais apertado que no vídeo, porque a inferência divide o frame com física, renderização e entrada. Um modelo de 10 ms pode ser ótimo num app de câmera e inviável num loop a 60 FPS. Por isso é comum a IA **não** rodar em todo frame: o bot "pensa" algumas vezes por segundo — para onde ir, qual alvo atacar — e entre decisões executa o plano com código comum e barato. Decisão em baixa frequência, execução em alta: esse desacoplamento é o padrão.

### Bot por regras versus bot aprendido

A pergunta certa não é "dá para fazer com ML?", e sim "o que ganho pagando o custo de ML aqui?". **Bot por regras** é comportamento escrito à mão: máquinas de estado, árvores de decisão, busca de caminho, mira com erro proposital. É previsível, depurável ("por que ele fez isso?" tem resposta), barato e fácil de ajustar para ser divertido — inclusive *imperfeito de propósito*, porque oponente perfeito é oponente chato.

**Bot aprendido** — treinado, por exemplo, por aprendizagem por reforço jogando milhões de partidas contra si mesmo, como nos casos de xadrez e Go da Aula 1 — descobre estratégias que ninguém escreveu. O preço: treino caro, comportamento difícil de explicar e controlar, risco de explorar falhas do jogo em vez de jogar "bem" no sentido humano, e dificuldade de calibrar o nível para jogadores comuns. Em jogo comercial, o objetivo raramente é jogar o melhor possível; é produzir experiência boa para um humano específico. Isso favorece regras na maioria dos casos, e ML onde o comportamento é difícil de especificar à mão — animação natural, oponentes em estratégia complexa.

No meio mora o mais usado: **regras com parâmetros adaptativos**. A **dificuldade adaptativa** clássica não aprende nada no sentido de ML: um controlador observa o desempenho recente (vitórias, mortes, tempo) e sobe ou desce parâmetros do bot — reação, precisão, agressividade — mirando uma taxa de sucesso-alvo. É laço de controle, não modelo treinado. O exemplo implementa um e mostra sua fraqueza típica: janela curta e ajuste em degraus geram oscilação, com a dificuldade perseguindo o jogador. Corrigir isso — janela maior, passos menores, histerese — é game design, não ML.

### Deep learning em cenários reais: o que muda fora da demo

Vídeo e jogos compartilham o retrato do deep learning real na web: modelo **pré-treinado** e pequeno, tarefa **delimitada**, inferência no cliente por latência, privacidade ou custo (critérios da Aula 3) e uma camada grossa de engenharia ao redor. Bibliotecas de ML para a web, como as citadas conceitualmente na Aula 3 (TensorFlow.js, Transformers.js), e runtimes de inferência e soluções de percepção prontas de outros fornecedores entram como a peça "inferência" do pipeline; nomes de APIs, modelos disponíveis e suporte a aceleração por GPU variam por biblioteca e versão e devem ser conferidos na documentação oficial ao usar [VERIFICAR].

Fora da demo: aparelho fraco da base, pouca luz, permissão negada, atualização sem quebrar cache, bateria e aquecimento — e métricas de FPS e falha de detecção nos aparelhos reais. Deep learning real é, em boa medida, telemetria e **degradação graciosa**: sem fôlego para 30 FPS, reduz-se resolução, infere-se em frames alternados ou desliga-se o efeito.

### Quando NÃO usar ML

Não use ML quando **uma regra resolve**: comportamento que cabe em poucas condições legíveis — dificuldade adaptativa, validação, roteamento simples — é mais barato, previsível e depurável como regra. Não use quando **não há dados nem como avaliar**: sem exemplos representativos e métrica de acerto, você não sabe se o modelo funciona, só que ele roda. Não use quando **o erro é caro e precisa ser explicado**: decisão que afeta dinheiro, acesso ou segurança pede comportamento auditável, ou um humano no laço. E não use quando **o orçamento não fecha**: se latência, download ou bateria inviabilizam a experiência, um recurso menor sem ML entrega mais.

O teste prático: escreva primeiro a versão por regras. Se resolve, economizou um modelo; se falha de um jeito que só dados resolveriam, há problema de ML — e uma linha de base para comparar.

## Exemplo prático comentado

O exemplo está em `exemplos/modulo-01/aula-05/pipeline-video-e-bot.mjs`, em Node e sem dependências: `node pipeline-video-e-bot.mjs`. Ele simula as duas metades da aula sem câmera e sem modelo de verdade — o estudo é o pipeline ao redor do modelo.

Na primeira metade, frames sintéticos de 80×60 trazem dois objetos claros se movendo sobre fundo escuro com ruído. O "detector de brinquedo" substitui a rede por limiar de brilho mais agrupamento de pixels vizinhos, devolvendo centro e caixa — o mesmo formato de saída de um detector real após o pós-processamento. Sobre as detecções roda o tracking por proximidade: prever com a velocidade, casar com a detecção mais próxima dentro do *gate*, criar trilha nova e expirar trilha perdida há mais de três frames.

A saída mostra a falha instrutiva. São 173 detecções em 90 frames, contra 180 esperadas, com erro médio do centro de 0,39 px: o detector é preciso quando enxerga. Mas por volta do frame 30 os objetos se cruzam e se sobrepõem, viram uma detecção só, uma trilha expira e o objeto renasce como trilha #3 ao se separarem: 3 trilhas para 2 objetos reais. Em produto, é assim que um contador conta uma pessoa a mais ou um filtro troca de rosto — não por modelo ruim, mas por identidade perdida na oclusão.

Depois, o orçamento com custos simulados: 3 ms de pré, 22 ms de inferência e 2 ms de pós somam 27 ms — cabe a 30 FPS (33,3 ms), não a 60 FPS (16,7 ms): inferir a cada dois frames e interpolar com o tracking.

Na segunda metade, um bot adaptativo por regra enfrenta um jogador simulado que melhora em 60 rodadas; a cada janela de 10, a dificuldade sobe se ele venceu mais de 60% e desce se venceu menos de 40%. Ele vence 39 de 60 (65%) e a dificuldade vai de 5 a 7, oscilando: janelas de 80% e 90% alternam com uma de 30%. Nenhum treino: só laço de controle.

```js
// Coração do tracking: prever a posição e casar com a detecção
// mais próxima dentro do gate; o resto nasce ou expira.
const prevista = {
  x: trilha.posicao.x + trilha.velocidade.x,
  y: trilha.posicao.y + trilha.velocidade.y,
};
```

Código completo: `exemplos/modulo-01/aula-05/` (como rodar está no README da pasta).

## Mão na massa

1. Rode o exemplo e anote detecções, erro médio, trilhas criadas e o resultado do bot. Localize a perda de identidade perto do cruzamento.
2. Aumente `MAX_FRAMES_PERDIDA` de 3 para 12. As trilhas voltam a ser 2? O que você arrisca se um objeto sair de cena e outro entrar perto da posição prevista?
3. Reduza `GATE` para 3 e depois aumente para 25; explique o efeito com a velocidade dos objetos (cerca de 1 px/frame).
4. Baixe `LIMIAR_BRILHO` para 50, dentro da faixa do ruído do fundo (que chega a 55). Relacione com o limiar de confiança de um detector real.
5. No bot, teste `JANELA` em 5 e em 20: qual acompanha melhor um jogador que melhora rápido? E um que melhora devagar?
6. Refaça o orçamento com inferência de 8 ms e de 40 ms: em quais FPS cabe inferir em todo frame?

## Armadilhas e erros comuns

- **Inferir em todo frame sem fazer a conta.** Pipeline mais caro que o orçamento gera atraso crescente, não "tempo real". Meça o custo inteiro, incluindo pré, pós e desenho.
- **Confundir detecção com tracking.** Sem identidade entre frames, contagem, filtro e efeito reiniciam a cada frame e quebram na primeira oclusão.
- **Pré-processamento divergente do treino.** Não gera exceção; gera resultado ruim silencioso. É o bug mais caro de diagnosticar.
- **Limiar de confiança copiado da demo.** O valor certo depende do custo de cada erro e só aparece com vídeo e usuários reais.
- **Testar só no seu aparelho.** O que roda liso no seu notebook pode ser inviável no celular mediano da base; degradação graciosa faz parte do recurso.
- **ML onde regra resolvia.** Modelo sem necessidade é custo, opacidade e manutenção sem retorno.
- **Bot perfeito e chato.** Em jogo, o alvo é diversão calibrada, não vitória do bot.
- **Ignorar permissão e privacidade da câmera.** Negativa do usuário e o destino dos frames são parte do produto — e argumento forte para processar no cliente.

## Boas práticas e trade-offs: browser ou servidor?

Os critérios da Aula 3 valem, apertados por vídeo e jogos. **Browser** quando a tarefa é delimitada e o modelo é pequeno para baixar, quando a resposta precisa acompanhar o frame, quando o frame é dado sensível que não deve sair do aparelho, ou quando o volume tornaria o servidor caro. **Servidor** quando o modelo é grande, quando a tarefa tolera a latência da rede (analisar vídeo enviado, não a câmera ao vivo), quando é preciso trocar o modelo sem depender de cache, ou quando o hardware da base é imprevisível demais para o orçamento. O híbrido é comum: detecção leve e tracking no cliente para a experiência imediata, análise pesada no servidor quando ela pode esperar.

Dentro do browser: resolução menor compra FPS e perde objetos pequenos; frames alternados cobram tracking decente; modelo menor pode custar precisão. Não há configuração certa no abstrato — há medição no aparelho-alvo e decisão registrada, com o modelo versionado e caminho de volta.

## Resumo da aula

ML em vídeo e em jogos é deep learning com prazo: cada frame entrega um orçamento de milissegundos dividido entre captura, pré-processamento, inferência, pós-processamento, tracking e desenho. Classificação rotula, detecção localiza com caixas, segmentação recorta pixel a pixel e tracking mantém a identidade — escolha a tarefa mais simples que resolve. Pré-processamento errado degrada em silêncio; pós-processamento filtra, deduplica e suaviza, e é onde boa parte da qualidade percebida nasce. Sem orçamento para todo frame, infere-se em frames alternados e o tracking interpola. Em jogos, o bot decide em baixa frequência e executa em alta; regras com parâmetros adaptativos vencem ML na maioria dos casos, porque o alvo é experiência calibrada. E a decisão mais valiosa é reconhecer quando não usar ML.

**O que você deve saber fazer depois desta aula:** desenhar o pipeline frame a frame de um recurso de vídeo; escolher entre as quatro tarefas; calcular se um pipeline cabe num FPS-alvo e propor a degradação quando não cabe; explicar pré, pós-processamento e limiar de confiança; contrastar bot por regras, dificuldade adaptativa e bot aprendido; defender browser versus servidor com números — incluindo não usar ML.

## Glossário

- **Frame:** uma imagem estática da sequência que forma o vídeo.
- **FPS:** frames por segundo; o inverso do orçamento de tempo por frame.
- **Latência:** tempo entre o frame existir e o resultado aparecer.
- **Classificação:** rótulo com confiança para a imagem inteira, sem localizar.
- **Detecção:** objetos localizados com classe, confiança e caixa delimitadora.
- **Caixa delimitadora:** retângulo que envolve o objeto detectado.
- **Segmentação:** classificação pixel a pixel, produzindo uma máscara.
- **Máscara:** imagem que marca os pixels pertencentes ao objeto.
- **Tracking:** manutenção da identidade de cada objeto entre frames.
- **Trilha (track):** histórico de um objeto rastreado: posição, velocidade, idade.
- **Gate:** distância máxima para casar detecção com trilha existente.
- **Oclusão:** objeto escondido por outro ou fora de vista temporariamente.
- **Pré-processamento:** tradução do frame para o formato de entrada do modelo.
- **Pós-processamento:** limpeza da saída bruta: filtro, deduplicação, conversão, suavização.
- **Limiar de confiança:** confiança mínima para aceitar uma detecção.
- **Dificuldade adaptativa:** ajuste de parâmetros conforme o desempenho recente, em geral por regra.
- **Degradação graciosa:** reduzir qualidade ou frequência em aparelhos fracos em vez de travar.

## Perguntas e respostas

**1. Por que latência e FPS são a mesma conta?**
O intervalo entre frames é o orçamento do pipeline: a 30 FPS, 33,3 ms por frame. Pipeline mais caro que isso atrasa ou descarta frames; custo por frame e FPS sustentado são inversos.

**2. Detecção ou segmentação?**
Detecção devolve caixas; segmentação, máscara pixel a pixel. Caixa basta para localizar e contar; máscara é necessária para recortar contorno, como trocar o fundo — e custa mais.

**3. Detector bom dispensa tracking?**
Não: detecção não tem memória e não sabe se o rosto deste frame é o do anterior. Sem tracking, contagens duplicam, efeitos pulam e oclusões reiniciam o recurso.

**4. Inferência não cabe em todo frame. E agora?**
Inferir em frames alternados interpolando com o tracking, reduzir a resolução de entrada ou usar modelo menor. Enfileirar frames só acumula atraso.

**5. Como escolher o limiar de confiança?**
Pelo custo de cada erro no produto — falso positivo contra objeto perdido — medido com vídeo real, não copiando a demonstração.

**6. Dificuldade adaptativa é machine learning?**
Na forma clássica, não: é laço de controle por regra com meta de taxa de sucesso. Não há treino nem modelo.

**7. Quando bot aprendido vale o custo?**
Quando o comportamento é difícil de especificar à mão e há como treinar e avaliar em escala. Para oponente divertido e calibrável, regras ajustáveis costumam vencer.

**8. Quando não usar ML?**
Quando regra resolve, quando não há dados nem métrica para avaliar, quando o erro é caro e exige explicação, ou quando o orçamento inviabiliza a experiência.

## Flashcards

1. **P:** Orçamento por frame a 30 e 60 FPS? **R:** 33,3 ms e 16,7 ms.
2. **P:** Classificação, detecção, segmentação devolvem o quê? **R:** Rótulo; caixas com confiança; máscara pixel a pixel.
3. **P:** O que o tracking adiciona? **R:** Identidade no tempo: trilhas com posição e velocidade.
4. **P:** Etapas do pipeline de vídeo? **R:** Captura, pré, inferência, pós, tracking, desenho.
5. **P:** Sem orçamento para todo frame? **R:** Inferir em frames alternados e interpolar com tracking.
6. **P:** Pré-processamento errado gera o quê? **R:** Resultado ruim silencioso, sem exceção.
7. **P:** Limiar de confiança equilibra o quê? **R:** Falsos positivos contra objetos perdidos.
8. **P:** Tracking simples casa como? **R:** Prevê pela velocidade; casa com a detecção mais próxima dentro do gate.
9. **P:** Dificuldade adaptativa é ML? **R:** Não; é laço de controle por regra.
10. **P:** Bot pensa em que frequência? **R:** Baixa; executa o plano com código barato entre decisões.
11. **P:** Sinais de ML errado? **R:** Regra resolve; sem dados/avaliação; erro caro; orçamento inviável.
12. **P:** Por que bot perfeito é problema? **R:** O alvo é experiência calibrada, não vitória do bot.

## Exercícios

Exercícios em `exercicios/modulo-01/aula-05-exercicios.md`, gabarito separado: tarefa certa por cenário, orçamento de frame, diagnóstico de falhas, tipos de bot e o prático de modificar o exemplo e decidir um cenário completo.

## Leituras e fontes oficiais

Consultadas em 30/12/2026. APIs, modelos e suporte a aceleração mudam por biblioteca e versão: confira na documentação oficial antes de usar [VERIFICAR].

- TensorFlow.js — documentação oficial: <https://www.tensorflow.org/js>
- Transformers.js — documentação oficial (Hugging Face): <https://huggingface.co/docs/transformers.js>
- ONNX Runtime — documentação oficial: <https://onnxruntime.ai/docs/>
- `MediaDevices.getUserMedia()` — MDN Web Docs: <https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia>
- `requestAnimationFrame()` — MDN Web Docs: <https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame>
- Web Workers — MDN Web Docs: <https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers>

## Próxima aula

Na **Aula 6 — Prompts que funcionam: o básico bem feito**, o foco volta aos LLMs: pedir bem — instrução clara, contexto, exemplos e formato — para respostas previsíveis. Traga o critério daqui: só usar ML onde ele paga o próprio custo.
