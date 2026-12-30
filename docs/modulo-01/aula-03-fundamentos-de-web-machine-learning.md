# Módulo 1, Aula 3 — Machine Learning na web: tensores e redes neurais

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 3 — Machine Learning na web: tensores e redes neurais
**Duração estimada:** 30–45 minutos de leitura e estudo, mais o exemplo
**Pré-requisitos:** Aula 1 (De onde veio a IA) e Aula 2 (LLMs por dentro) e JavaScript básico (arrays, funções, laços)
**Nível:** iniciante em machine learning, intermediário em programação

Nas aulas anteriores você viu de onde a IA veio e conheceu os LLMs por dentro. Agora desce um nível: o que é machine learning de fato, o que são tensores, como uma rede neural é montada e — o ponto central — como ela aprende. No fim, você treina uma rede escrita à mão em JavaScript puro, sem biblioteca nenhuma, e vê a perda cair época após época.

## Objetivos de aprendizagem

Ao terminar esta aula, você deve ser capaz de:

1. Explicar a diferença entre IA, machine learning e deep learning, situando um LLM nessa hierarquia.
2. Definir tensor e descrever qualquer tensor por seu shape e seu dtype.
3. Explicar por que operações com tensores combinam com GPUs e com o browser.
4. Descrever um neurônio artificial: entradas, pesos, viés, soma ponderada e ativação.
5. Explicar, com o problema XOR, por que redes precisam de camadas ocultas e de não linearidade.
6. Descrever o ciclo de aprendizagem: função de perda, gradiente descendente, backpropagation, épocas, batch e learning rate.
7. Diferenciar treino de inferência e argumentar quando rodar um modelo no browser ou no servidor.
8. Identificar overfitting e underfitting pelo comportamento da perda em treino e validação.
9. Treinar e modificar uma rede neural mínima em JavaScript, interpretando a curva de perda.

## Por que isso importa

Boa parte do curso trata de consumir modelos prontos por API. Mas há situações em que o modelo precisa rodar no dispositivo do usuário: é o Web Machine Learning, executar ML no cliente com bibliotecas JavaScript como TensorFlow.js e Transformers.js, que aqui aparecem só conceitualmente.

Rodar no browser traz quatro vantagens. **Privacidade:** se foto, áudio ou texto são processados no dispositivo, o dado bruto nunca sai da máquina do usuário. **Latência:** sem viagem de rede, a resposta acompanha digitação, gestos ou vídeo em tempo real. **Custo:** cada inferência no cliente é uma que você não paga em servidor ou API. **Offline:** um modelo baixado e cacheado continua funcionando sem conexão.

Em troca, há limites duros. O modelo precisa ser **baixado**, então tamanho vira experiência: dezenas de megabytes pesam numa página que deveria abrir rápido. A **performance** depende do hardware de quem acessa, que você não controla. Há limites de **memória** da aba, e o modelo fica **exposto** no cliente: qualquer um pode baixar os pesos. Por isso Web ML brilha em tarefas pequenas e delimitadas — classificar uma imagem, detectar um rosto, gerar um embedding, remover fundo de foto — enquanto LLMs grandes continuam, em geral, no servidor. Entender os fundamentos é o que permite tomar essa decisão com critério.

## Conceitos

### IA, machine learning e deep learning

A Aula 2 já apresentou essa hierarquia; aqui vai o resumo para ancorar a aula. **Inteligência artificial** é o campo amplo: qualquer sistema que executa tarefas que, feitas por um humano, exigiriam inteligência — incluindo abordagens sem aprendizado, como regras escritas à mão. **Machine learning** é o subconjunto em que o comportamento é **aprendido a partir de dados**: em vez de programar "se tem focinho e orelhas pontudas, é gato", você mostra milhares de fotos rotuladas e o algoritmo ajusta parâmetros internos até acertar sozinho. **Deep learning** é o subconjunto do ML baseado em **redes neurais com muitas camadas** — o "profundo" é a profundidade da rede.

A diferença prática está em quem constrói as características (features). No ML clássico, um humano projeta as variáveis de entrada: renda, idade, histórico de pagamentos. Numa rede profunda, você entrega o dado bruto — pixels, tokens — e as primeiras camadas aprendem a extrair características úteis, combinadas pelas seguintes em conceitos mais abstratos. Foi isso que destravou visão computacional, fala e os LLMs. Um LLM é deep learning aplicado a linguagem, em escala enorme; a rede que você treina hoje, com 4 neurônios ocultos, é a mesma família de ideias em escala mínima.



### Tensores: a estrutura de dados de tudo

Abra qualquer modelo moderno e você encontra arrays de números. Esses arrays são **tensores**: a generalização de escalar, vetor e matriz para qualquer número de dimensões. Um **escalar** é um número sozinho (dimensão zero), como `27.5`. Um **vetor** é uma lista (uma dimensão), como o embedding de uma palavra da Aula 2. Uma **matriz** é uma tabela (duas dimensões), como uma imagem em tons de cinza. Três dimensões podem ser uma imagem colorida (altura × largura × canais de cor); quatro, um lote de imagens.

Dois atributos descrevem um tensor. O **shape** é a lista de tamanhos de cada dimensão: imagem colorida de 224×224 tem shape `[224, 224, 3]`; um lote de 32, `[32, 224, 224, 3]`. O **dtype** diz como cada número é armazenado: `float32` é o padrão no treino; `float16` ou inteiros de 8 bits aparecem em modelos otimizados, pois ocupam menos memória e rodam mais rápido, ao custo de precisão — princípio da quantização, que reaparece no curso.

Por que tudo vira tensor? Porque as operações centrais de uma rede são álgebra linear sobre tensores: multiplicar matrizes, somar vetores, aplicar função elemento a elemento. E elas são **massivamente paralelizáveis**: multiplicar matrizes grandes envolve milhões de multiplicações e somas independentes.

É o trabalho ideal para uma **GPU** (milhares de núcleos simples em paralelo), e é por isso que bibliotecas como TensorFlow.js despacham essas operações para a GPU do usuário via WebGL/WebGPU. Nossa rede à mão faz o mesmo cálculo na CPU, um número por vez: resultado idêntico, velocidade não.

### Neurônio artificial e rede como função composta

A unidade básica é o **neurônio artificial**: recebe entradas numéricas, multiplica cada uma por um **peso**, soma tudo, adiciona um **viés** (bias) e passa o resultado por uma **função de ativação**. Em fórmula: `saída = ativação(peso₁·entrada₁ + peso₂·entrada₂ + ... + viés)`. Pesos dizem quanto cada entrada importa e em que direção; peso perto de zero significa "ignore esta entrada". O viés desloca o ponto em que o neurônio "liga", permitindo ativar mesmo com entradas zeradas, ou só acima de certo patamar.

A ativação é o ingrediente subestimado. Se ela devolvesse a soma como está, cada neurônio calcularia só uma combinação linear — e a composição de funções lineares é sempre linear. Cem camadas lineares equivaleriam a uma: a rede só traçaria fronteiras retas. É a **não linearidade** que permite representar curvas e interações complexas. Ativações clássicas: a **sigmoid**, que comprime qualquer número para o intervalo entre 0 e 1 (saída legível como probabilidade), e a **ReLU**, que devolve zero para negativos e a própria entrada para positivos — padrão atual em camadas ocultas de redes grandes. No exemplo usamos sigmoid em tudo, pois queremos a saída como probabilidade.

Neurônios se organizam em **camadas**: a de entrada recebe os dados; as **ocultas** combinam saídas da camada anterior e formam representações internas; a de saída produz o resultado (um número, uma probabilidade, uma distribuição sobre classes). Quando cada neurônio se conecta a todos os da camada seguinte, a camada é **densa**. Vista de fora, a rede é uma **função composta** `f(entrada)` parametrizada por pesos e vieses. "Treinar" é encontrar valores para esses parâmetros que façam a função se comportar como queremos. O resto da aula é como encontrá-los sem chutar um por um.

### Por que camada oculta importa: o problema XOR

A função lógica XOR devolve 1 quando as entradas são diferentes e 0 quando são iguais: `[0,0] → 0`, `[0,1] → 1`, `[1,0] → 1`, `[1,1] → 0`. Plotando os quatro pontos, zeros e uns ocupam cantos opostos: não existe uma reta que os separe — o problema não é **linearmente separável**. Um único neurônio, que traça uma fronteira reta, erra pelo menos um caso, ajuste os pesos como quiser.

A camada oculta resolve porque cada neurônio oculto traça sua fronteira sobre uma representação intermediária diferente, e a saída combina essas fronteiras parciais na região de decisão que o problema exige. Em outras palavras, a camada oculta **transforma o espaço** dos dados: pontos inseparáveis por uma reta no espaço original tornam-se separáveis no espaço das ativações ocultas. É a mesma ideia, em escala gigantesca, por trás dos embeddings da Aula 2. Nossa arquitetura — 2 entradas, 4 neurônios ocultos, 1 saída — resolve XOR com folga.

```mermaid
flowchart LR
    subgraph Entrada
        X1["entrada 1"]
        X2["entrada 2"]
    end
    subgraph Oculta["Camada oculta (4 neurônios, sigmoid)"]
        H1["h1"]
        H2["h2"]
        H3["h3"]
        H4["h4"]
    end
    subgraph Saida["Saída"]
        Y["previsão (0 a 1)"]
    end
    X1 --> H1 & H2 & H3 & H4
    X2 --> H1 & H2 & H3 & H4
    H1 & H2 & H3 & H4 --> Y
```



Em tensores: entrada `[2]`, pesos entrada→oculta `[2, 4]`, vieses e pesos de saída `[4]` — 17 parâmetros aprendíveis. Um LLM tem bilhões; a estrutura é a mesma.

### Como a rede aprende: perda, gradiente e backpropagation

Encontrar bons pesos exige três peças: medir o erro, descobrir como cada peso influencia o erro, e atualizar os pesos na direção certa.

A medição é a **função de perda** (loss), que resume num único número o quanto as previsões estão longe dos alvos. Perda zero é acerto perfeito. Para regressão e para nosso exemplo, o **erro quadrático médio** (MSE, média de `(previsão − alvo)²`) funciona bem e pune erros grandes de forma desproporcional; para classificação, o padrão é a **entropia cruzada**, que pune previsões confiantes e erradas.

A segunda peça: se eu mexer um pouco neste peso, a perda sobe ou desce, e quanto? Essa sensibilidade é a derivada da perda em relação ao peso; o conjunto de todas elas é o **gradiente**. A intuição é descer uma montanha no escuro: o gradiente aponta a subida mais íngreme, e você dá um passo na direção oposta. Repetir isso é o **gradiente descendente**. O tamanho do passo é a **learning rate**: pequena demais, treino lento e preso em platôs; grande demais, você pula o vale e a perda oscila ou explode. Não há valor universal — ajusta-se experimentando, como você fará no exemplo.

Calcular o gradiente mexendo num peso de cada vez seria inviável. O **backpropagation** resolve com a regra da cadeia aplicada de trás para frente. Primeiro o **forward pass**: a entrada atravessa as camadas guardando ativações intermediárias, até a previsão e a perda. Depois o **backward pass**: o erro volta da saída à entrada, cada neurônio recebe sua parcela de "culpa" (o delta) a partir dos deltas da camada seguinte, e obtemos o gradiente de todos os pesos numa única passada reversa, com custo comparável ao do forward.

**Época** é uma passagem completa pelos dados. O treino usa **batches** (lotes): gradiente médio do lote, depois o passo — batch pequeno é ruidoso; grande, estável e melhor para GPU. Com 4 exemplos, batch completo: um passo por época. **Hiperparâmetros** (learning rate, épocas, batch, neurônios ocultos) são escolhas que a rede não aprende; a Aula 4 aprofunda o ciclo.

```mermaid
flowchart TD
    A["Dados de treino<br/>(entradas + alvos)"] --> B["Forward pass<br/>previsões da rede"]
    B --> C["Função de perda<br/>quão erradas estão?"]
    C --> D["Backpropagation<br/>gradiente de cada peso"]
    D --> E["Atualização<br/>peso -= learning rate × gradiente"]
    E -->|"próxima época"| B
    C -->|"perda baixa e estável"| F["Modelo treinado<br/>pesos fixos, pronto para inferência"]
```

### Treino versus inferência

No **treino**, a rede processa os dados muitas vezes, calcula gradientes e atualiza pesos: fase cara, com GPU e tempo, feita uma vez ou periodicamente. Na **inferência**, os pesos estão fixos e há só forward pass: entrada entra, previsão sai. É muito mais barata, mas acontece a cada uso, para cada usuário — custo por inferência e latência viram o centro das decisões de produto.



### Overfitting, underfitting e o ciclo completo

Acertar os dados de treino não significa ter aprendido o problema: o modelo pode ter **decorado** os exemplos, incluindo ruído que não se repete no mundo real. Isso é **overfitting**: perda baixíssima no treino, desempenho ruim em dados novos. O oposto, **underfitting**, é o modelo simples demais — ou pouco treinado — errando até no treino, como o neurônio único no XOR. O objetivo não é zerar a perda de treino, e sim **generalizar**: ir bem em dados nunca vistos.

Por isso os dados são separados por papel. O conjunto de **treino** ajusta os pesos. O de **validação** compara hiperparâmetros e detecta overfitting durante o desenvolvimento: se a perda de treino cai e a de validação sobe, o modelo passou a decorar. O de **teste** fica guardado para o fim, estimando o desempenho real sem viés. O ciclo completo — coletar e preparar dados, treinar, validar, ajustar, inferir e monitorar, pois dados reais mudam e modelos degradam — é detalhado na Aula 4.

### Bibliotecas de ML no browser, em visão geral

No trabalho você usará bibliotecas, não backpropagation à mão. Duas referências conceituais bastam, sem entrar em APIs, que mudam e serão tratadas quando usadas de verdade. O **TensorFlow.js**, do ecossistema TensorFlow, oferece tensores e operações aceleradas por GPU no browser (WebGL/WebGPU) e também roda em Node, tanto para executar modelos treinados fora quanto para treinar modelos pequenos no cliente. O **Transformers.js**, da Hugging Face, traz ao JavaScript o ecossistema de modelos pré-treinados da plataforma — incluindo arquiteturas transformer — para rodar no browser tarefas como classificação de texto, embeddings e transcrição, sem servidor.

No aprendizado **supervisionado**, cada exemplo vem com a resposta certa (rótulo) — é o caso do nosso exemplo. No **não supervisionado**, o modelo procura estrutura sem rótulos; no **por reforço**, aprende por tentativa, erro e recompensa.

## Exemplo prático comentado

O exemplo está em `exemplos/modulo-01/aula-03/rede-neural-do-zero.mjs`: rede 2 → 4 → 1, sigmoid em todas as camadas, XOR aprendido com backpropagation manual, em Node e sem dependências. Rode com `node rede-neural-do-zero.mjs`. Os pesos iniciais usam seed fixa, então todo mundo vê o mesmo resultado — referência estável para comparar suas modificações.

No código, os pesos nascem aleatórios e **diferentes entre si**: neurônios com pesos iguais receberiam gradientes iguais e continuariam iguais para sempre (simetria). O `forward` é a função composta — soma ponderada, viés e sigmoid, duas vezes — e guarda as ativações ocultas para o backward. Cada época acumula os gradientes dos 4 exemplos (batch completo): delta da saída a partir do erro `(saída − alvo)`, deltas ocultos recebendo sua parcela do erro, e atualização `peso -= learningRate * gradiente`. No fim, a inferência roda o `forward` com pesos fixos.

A saída conta a história do aprendizado. A perda começa em torno de 0,25 — o valor de uma rede respondendo sempre perto de 0,5, ou seja, chutando. Fica quase parada por cerca de mil épocas, num platô de gradientes pequenos; depois despenca para perto de 0,005 na época 2.000 e refina até cerca de 0,0002 na época 10.000. As previsões finais ficam perto de 0,01 para `[0,0]` e `[1,1]`, e de 0,99 para `[0,1]` e `[1,0]`: acerta as quatro classes, com confiança.

## Mão na massa

1. Rode o exemplo e anote a perda nas épocas 0, 1.000, 2.000 e 10.000, e as quatro previsões finais.
2. Reduza `NEURONIOS_OCULTOS` para `1` e rode. Observe a perda final e os casos errados, relacionando com separabilidade linear.
3. Volte a 4 neurônios e mude `TAXA_APRENDIZAGEM` para `0.05`; compare o tempo para sair do platô. Depois tente `5` e veja se o treino instabiliza.
4. Troque a seed de `criarGeradorAleatorio(42)` por 1, 7 e 123. Note como o caminho — inclusive o tamanho do platô — muda com os mesmos dados e hiperparâmetros.
5. Use 16 neurônios ocultos e compare a convergência. O que você ganhou, e o que pagou em parâmetros e computação por época?

## Armadilhas e erros comuns

- **Achar que a rede "entende".** Ela ajusta uma função aos dados; fora da distribuição de treino, extrapola sem garantia.
- **Pesos iniciais iguais ou zerados.** Neurônios simétricos aprendem a mesma coisa para sempre; a camada oculta perde o sentido.
- **Learning rate mal calibrada.** Pequena demais: treino eterno ou preso em platô. Grande demais: perda oscilando ou virando `NaN` — primeira suspeita quando isso acontece.
- **Esquecer a não linearidade.** Sem ativação não linear, camadas empilhadas equivalem a uma só, e XOR fica impossível em qualquer tamanho de rede.
- **Confundir perda de treino com qualidade.** Ela pode cair por overfitting. Sem validação separada, você voa sem instrumento.
- **Erros de shape.** Em bibliotecas de tensores, a maioria das exceções é dimensão incompatível. Confira os shapes antes de depurar a matemática.
- **Modelo grande no browser sem medir.** O custo aparece no download, na memória e no aparelho mais fraco da base.
- **Probabilidade como certeza.** Saída 0,99 é confiança segundo o treino, não garantia.

## Boas práticas e trade-offs: browser ou servidor?

Não é decisão ideológica, é uma conta. Rode no **browser** quando o modelo é pequeno para baixar, a tarefa pede resposta imediata ou offline, o dado é sensível e não deve sair do dispositivo, ou o volume tornaria o custo de servidor relevante. Rode no **servidor** quando o modelo é grande (o caso típico dos LLMs), quando você precisa trocar o modelo sem depender de cache do cliente, quando o hardware do usuário é imprevisível demais, ou quando pesos e lógica não podem ficar expostos. Muitos produtos combinam: etapa leve no cliente, etapa pesada no servidor.



**Meça antes de otimizar** (tamanho, download, latência no aparelho-alvo, memória), **comece pelo menor modelo que resolve** e **trate o modelo como dependência versionada**, com validação e caminho de volta.

## Resumo da aula

ML aprende comportamento de dados; deep learning usa redes neurais profundas — dos LLMs à rede de 17 parâmetros de hoje. Tudo num modelo é tensor (shape e dtype), com operações paralelizáveis executadas em GPU, inclusive a do usuário. Neurônios somam entradas ponderadas, viés e ativação não linear; camadas ocultas transformam o espaço até o problema ficar separável, como XOR mostra. Aprender é minimizar a perda: backpropagation calcula gradientes, gradiente descendente atualiza pesos em passos da learning rate, época após época. Treino é caro e único; inferência, barata e repetida — é ela que vai ao browser, ganhando privacidade, latência, custo e offline, com limites de tamanho e performance. Sem validação separada, overfitting passa despercebido.

**O que você deve saber fazer depois desta aula:** explicar IA/ML/DL sem confundir os círculos; ler shape e dtype e prever se operações encaixam; desenhar uma rede pequena e dizer o papel de pesos, vieses e ativação; descrever o ciclo perda → gradiente → atualização e o efeito de learning rate, época e batch; diferenciar treino de inferência e argumentar, com números, browser versus servidor; reconhecer overfitting e underfitting numa curva de perda.

## Glossário

- **Tensor:** array multidimensional de números; generalização de escalar, vetor e matriz.
- **Shape:** tamanho de cada dimensão de um tensor, por exemplo `[224, 224, 3]`.
- **Dtype:** tipo de cada elemento do tensor, como `float32`; afeta memória, velocidade e precisão.
- **Peso:** parâmetro aprendível que multiplica uma entrada; expressa importância e direção.
- **Viés (bias):** parâmetro somado à soma ponderada; desloca o ponto em que o neurônio ativa.
- **Função de ativação:** função não linear na saída do neurônio (sigmoid, ReLU); sem ela, a rede seria linear.
- **Camada oculta:** camada intermediária que forma representações internas dos dados.
- **Forward pass:** passagem da entrada pela rede até a previsão, guardando ativações.
- **Função de perda (loss):** número que mede o quanto as previsões estão longe dos alvos.
- **Gradiente:** derivadas da perda em relação a cada peso; aponta a maior subida da perda.
- **Gradiente descendente:** atualização dos pesos na direção oposta ao gradiente.
- **Backpropagation:** cálculo eficiente do gradiente de todos os pesos, propagando o erro da saída à entrada.
- **Learning rate:** tamanho do passo de atualização; hiperparâmetro central do treino.
- **Época:** uma passagem completa pelos dados de treino.
- **Batch:** lote de exemplos processado antes de uma atualização de pesos.
- **Hiperparâmetro:** escolha anterior ao treino (learning rate, épocas, tamanho da rede) que o modelo não aprende.
- **Inferência:** uso do modelo treinado, com pesos fixos, em entradas novas.
- **Overfitting:** decorar o treino, incluindo ruído, e ir mal em dados novos.
- **Underfitting:** modelo simples demais ou pouco treinado, errando até no treino.
- **Generalização:** ir bem em dados nunca vistos; o objetivo real do treino.

## Perguntas e respostas

**1. Qual é a diferença entre IA, machine learning e deep learning?**
IA é o campo amplo (inclui regras à mão); ML aprende de dados; deep learning usa redes profundas. LLM é deep learning; xadrez clássico é IA sem ML.

**2. Por que tensores são a base dos modelos?**
Dados e parâmetros são arrays multidimensionais, e a rede faz álgebra linear sobre eles — milhões de operações independentes, paralelizáveis na GPU.

**3. O que shape e dtype me dizem?**
Shape: tamanho de cada dimensão (se operações encaixam). Dtype: armazenamento de cada número, afetando memória, velocidade e precisão.

**4. Por que um único neurônio não resolve XOR?**
Ele traça uma fronteira reta, e XOR não é separável por uma reta. A camada oculta cria representações onde a separação é possível.

**5. Para que serve a função de ativação?**
Introduzir não linearidade; sem ela, camadas empilhadas equivalem a uma camada linear.

**6. O que o backpropagation calcula?**
O gradiente da perda em relação a cada peso, propagando o erro da saída à entrada pela regra da cadeia.

**7. Learning rate grande ou pequena demais: o que acontece?**
Pequena: treino lento, preso em platôs. Grande: perda oscila ou diverge até `NaN`.

**8. Treino versus inferência: por que importa para Web ML?**
Treino ajusta pesos (caro, único); inferência só faz forward com pesos fixos (barata, repetida). O Web ML leva a inferência ao browser.

**9. Como detecto overfitting?**
Comparando treino e validação: se a perda de treino cai e a de validação piora, o modelo está decorando em vez de generalizar.

**10. Quando rodar no browser em vez do servidor?**
Modelo pequeno, baixa latência/offline, dado sensível ou custo de servidor relevante. Modelo grande ou pesos sigilosos: servidor.

## Flashcards

1. **P:** IA, ML e deep learning: qual contém qual? **R:** IA contém ML, que contém deep learning.
2. **P:** O que é um tensor? **R:** Array multidimensional de números — generalização de escalar, vetor e matriz.
3. **P:** O que o shape descreve? **R:** O tamanho de cada dimensão, por exemplo `[224, 224, 3]`.
4. **P:** Por que tensores combinam com GPU? **R:** Suas operações são milhões de cálculos independentes, paralelizáveis.
5. **P:** Fórmula de um neurônio artificial? **R:** Saída = ativação(soma ponderada das entradas + viés).
6. **P:** Ativação linear: qual o problema? **R:** A rede equivale a uma camada linear, incapaz de resolver XOR.
7. **P:** Por que XOR exige camada oculta? **R:** Não é separável por uma reta; a camada oculta transforma o espaço.
8. **P:** O que a função de perda mede? **R:** Num número, o quanto as previsões estão longe dos alvos.
9. **P:** O que o gradiente indica? **R:** Como a perda muda ao mexer em cada peso; aponta a maior subida.
10. **P:** O que o backpropagation faz? **R:** Calcula o gradiente de todos os pesos propagando o erro de trás para frente.
11. **P:** Papel da learning rate? **R:** Tamanho do passo; grande demais diverge, pequena demais trava.
12. **P:** Época e batch? **R:** Época é uma passagem completa pelos dados; batch, o lote antes de cada atualização.
13. **P:** No Web ML típico, o que roda no browser? **R:** A inferência, com pesos fixos e só forward pass.
14. **P:** Como reconhecer overfitting? **R:** Perda de treino caindo e a de validação piorando.
15. **P:** Duas vantagens e dois limites do ML no browser? **R:** Privacidade e latência; tamanho do download e performance imprevisível.

## Exercícios

Os exercícios completos estão em `exercicios/modulo-01/aula-03-exercicios.md`, com gabarito separado. Em resumo: classificar sistemas como IA, ML ou deep learning; ler shapes e prever encaixes; calcular à mão a saída de um neurônio; explicar XOR e não linearidade; diagnosticar curvas de perda; e, no prático, modificar a rede do exemplo e decidir um cenário browser versus servidor.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- TensorFlow.js — documentação oficial: <https://www.tensorflow.org/js>
- Transformers.js — documentação oficial (Hugging Face): <https://huggingface.co/docs/transformers.js>
- WebGPU API — MDN Web Docs (Mozilla): <https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API>
- Machine Learning Crash Course — Google for Developers: <https://developers.google.com/machine-learning/crash-course>

## Próxima aula

Na **Aula 4 — Sua primeira IA do zero, em JavaScript**, você constrói um projeto completo em JavaScript: escolher um problema, preparar dados, treinar, validar e avaliar um modelo de ponta a ponta, aplicando o ciclo que aqui foi apresentado em visão geral. Traga a intuição de tensores, o ciclo perda → gradiente → atualização e a separação treino/validação.
