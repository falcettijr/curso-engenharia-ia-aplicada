# Engenharia de IA Aplicada — Módulo 1 (piloto): Base de IA e LLMs para quem programa

> Arquivo consolidado e autocontido para importar no Google NotebookLM.
> Contém as três primeiras aulas do Módulo 1 de um curso online de
> Engenharia de IA Aplicada voltado a desenvolvedores (foco em
> JavaScript/TypeScript): (1) De onde veio a IA: história e contexto;
> (2) LLMs por dentro: transformers, embeddings e attention;
> (3) Machine Learning na web: tensores e redes neurais.
> Cada aula traz objetivos, conceitos explicados em texto corrido,
> exemplo prático, armadilhas, resumo, glossário, perguntas e respostas
> e flashcards. Use este arquivo como fonte única no NotebookLM para
> gerar podcast (Audio Overview), flashcards, quiz, mapa mental e guia
> de estudo do piloto. Conteúdo original, escrito para estudo pessoal.



---

# Parte 1 de 3

# Módulo 1 — Base de IA e LLMs para quem programa

## Aula 1 — De onde veio a IA: história e contexto

| Item | Detalhe |
|---|---|
| Módulo | 1 — Base de IA e LLMs para quem programa |
| Aula | 1 — De onde veio a IA: história e contexto |
| Duração estimada | 30–45 minutos de leitura e prática |
| Pré-requisitos | Nenhum de IA. Saber ler código JavaScript básico ajuda no exemplo prático. |
| Nível | Iniciante em IA, desenvolvedor com experiência em programação |

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Explicar de onde veio a ideia de "máquina inteligente" e por que ela é mais antiga que o computador.
2. Ordenar os marcos — Turing, Dartmouth, perceptron, sistemas especialistas, ML estatístico, deep learning, transformers e LLMs — e dizer o que cada um mudou.
3. Explicar os "invernos da IA" e o padrão que se repete neles.
4. Distinguir IA simbólica, ML, deep learning e LLM.
5. Separar ciclo de hype de capacidade real ao avaliar uma novidade.
6. Descrever o que muda para o desenvolvedor hoje.

## Por que isso importa

Ferramentas de IA entraram no seu fluxo de trabalho: assistente que completa código, API que resume texto, agente que executa comandos. A tentação é tratar tudo como invenção de ontem, caída do céu em 2022. Não é — e isso tem consequência prática, não só cultural.

Quem conhece a história reconhece o ciclo: uma ideia funciona numa demonstração controlada, o entusiasmo explode, as promessas passam da técnica, vem a frustração e o financiamento some — até dados, computação e algoritmo destravarem o próximo salto. Se você vai construir produtos sobre IA, precisa saber em que parte do ciclo está e o que é capacidade comprovada, não promessa de palco.

Além disso, quase tudo neste curso — embeddings, atenção, agentes, chamada de ferramentas — responde a um problema anterior. Saber qual problema cada técnica resolveu evita aplicar a ferramenta da moda onde uma regra simples ou um classificador clássico resolveria com menos custo e mais previsibilidade.

## Conceitos

### A ideia é antiga: mitos, autômatos e filosofia

A ideia de construir algo que pensa ou age como gente aparece muito antes da eletrônica. Na mitologia grega, Talos era um gigante de bronze que guardava Creta; na tradição judaica, o Golem é uma figura de barro animada por uma palavra sagrada. São mitos, mas já contêm as duas perguntas que atravessam a área até hoje: podemos fabricar um agente que age por nós? E conseguimos controlá-lo depois?

Depois, a pergunta entrou na oficina e na filosofia. Autômatos mecânicos dos séculos XVIII e XIX escreviam, desenhavam e tocavam música, imitando comportamento sem entender nada. Leibniz sonhou com um cálculo universal do raciocínio. No século XIX, Babbage projetou a Máquina Analítica, computador mecânico programável; Ada Lovelace escreveu um algoritmo para ela e já especulou sobre limites das máquinas; e Boole formalizou a lógica como álgebra, base que viraria circuito e código.

Durante séculos, "máquina inteligente" foi ideia sem meio de execução. Quando chegou uma máquina programável, rápida e barata, a ideia antiga encontrou o hardware — e a área nasceu quase imediatamente.

### Turing: trocar a pergunta filosófica por um teste

Em 1950, Alan Turing publicou o artigo "Computing Machinery and Intelligence", na revista *Mind*, começando com a pergunta "as máquinas podem pensar?". Em vez de tentar definir "pensar" e "máquina" — discussão que ele considerava vazia —, Turing propôs um jogo de imitação: um interrogador conversa por texto com dois participantes escondidos, um humano e uma máquina, e tenta dizer quem é quem. Se a máquina enganar o interrogador com frequência comparável à de um humano, ela passa no que ficou conhecido como **teste de Turing**.

O teste é criticado com razão: imitar conversa não é entender, e um sistema pode parecer humano sem compreender o que diz — algo que, com LLMs, virou descrição do produto. Mas Turing trocou uma pergunta metafísica por critério observável. É o espírito da avaliação (evals): em vez de discutir se o modelo "entende", você mede acerto, custo e latência em casos concretos e decide com números.

Em 1943, McCulloch e Pitts propuseram um modelo matemático simplificado de neurônio — entradas, pesos, limiar. Plantaram a segunda semente da área: inteligência emergindo de muitas unidades simples conectadas, não só de regras lógicas. As duas linhagens — simbólica e conexionista — disputariam a área por décadas.

### Dartmouth, 1956: nasce o nome e o otimismo

Em 1956, um workshop de verão no Dartmouth College, organizado por John McCarthy, Marvin Minsky, Nathaniel Rochester e Claude Shannon, reuniu pesquisadores interessados em máquinas que aprendem, usam linguagem e resolvem problemas. A proposta do encontro cunhou o termo **inteligência artificial**. A aposta declarada era forte: que aspectos da aprendizagem e da inteligência poderiam, em princípio, ser descritos com tanta precisão que uma máquina conseguiria simulá-los.

Os primeiros anos deram motivos para otimismo: programas provavam teoremas, jogavam damas aprendendo com partidas e resolviam álgebra. A abordagem dominante era a **IA simbólica**: conhecimento como símbolos e regras explícitas, e "pensar" como manipular esses símbolos com lógica e busca.

Em paralelo, em 1958, Frank Rosenblatt apresentou o **perceptron**: uma rede de uma camada que ajustava pesos a partir de exemplos rotulados, aprendendo a classificar padrões. Era a linhagem conexionista (redes neurais) mostrando que uma máquina podia aprender dos dados em vez de receber todas as regras prontas. As duas linhagens nasceram juntas; a história seguinte é, em grande parte, a alternância de qual delas recebia atenção e dinheiro.

### O primeiro inverno: promessa maior que a técnica

O otimismo cobrou seu preço. Os sistemas simbólicos funcionavam em mundos de brinquedo — tabuleiros, teoremas, problemas bem delimitados — mas quebravam quando o mundo real entrava: linguagem ambígua, senso comum, percepção visual. Problemas que pareciam "só escalar" revelaram explosão combinatória: o espaço de busca crescia muito mais rápido que o poder dos computadores.

Nas redes neurais, Minsky e Papert mostraram em 1969, em *Perceptrons*, limites do perceptron de uma camada — ele não representa nem o XOR. O livro era sobre uma arquitetura específica, mas congelou o financiamento de redes neurais por anos. No início dos anos 1970, relatórios oficiais questionaram os resultados e o dinheiro secou: o **primeiro inverno da IA**.

Repare no mecanismo: as ideias não estavam "erradas". Redes de múltiplas camadas superam o limite do XOR; faltavam treinamento prático, dados e computação. Inverno acontece quando a promessa pública anda mais rápido que a capacidade demonstrável.

### Sistemas especialistas: regras viram produto (e depois gargalo)

Nos anos 1980, a IA voltou com outra roupagem: os **sistemas especialistas**. A ideia era capturar o conhecimento de um especialista humano em regras do tipo "se isto, então aquilo" e deixar um motor de inferência aplicá-las. Sistemas como o MYCIN, voltado a diagnóstico de infecções, mostraram o potencial em domínios estreitos; o XCON, usado na indústria para configurar pedidos de computadores, mostrou que dava para vender isso. Empresas investiram pesado, e por alguns anos "IA" foi sinônimo de sistema especialista.

O gargalo foi a manutenção. Milhares de regras escritas à mão interagem de formas imprevistas, o domínio evolui e ninguém sabe o que quebra ao adicionar a regra mil e um. Somaram-se o custo de extrair conhecimento de especialistas e a queda do hardware especializado diante de computadores comuns. No fim dos anos 1980, veio o **segundo inverno**: empresas fecharam e o termo "IA" virou tóxico no mercado.

Lição atual: regra à mão é ótima em domínio estável, pequeno e auditável — e vira passivo quando cresce sem controle. Você reencontrará esse trade-off ao escolher entre prompt, regra no código, RAG e fine-tuning.

### A virada estatística: aprender dos dados

Enquanto o nome "IA" estava queimado, o trabalho continuou com outro nome: **aprendizado de máquina** (machine learning, ML). A mudança de mentalidade foi profunda. Em vez de escrever as regras do comportamento, você escreve o algoritmo que encontra padrões em dados — e aceita que a resposta vem com probabilidade, não com certeza lógica.

Nos anos 1990 e 2000, métodos estatísticos dominaram a prática: regressão, árvores de decisão, florestas aleatórias, SVM, métodos bayesianos. Alimentaram, sem alarde, filtro de spam, recomendação, fraude e busca. Em 1997, o Deep Blue venceu Kasparov no xadrez com busca massiva, heurísticas e hardware especializado: em domínio fechado, a máquina já superava o melhor humano; fora dele, continuava difícil.

Três ingredientes se acumularam: dados em escala (web, sensores, imagens rotuladas), computação paralela barata (GPUs) e algoritmos melhores para redes profundas. Em meados dos anos 2000, o termo **deep learning** voltou a circular com força.

### Deep learning e o ImageNet, 2012

O marco foi a competição ImageNet. O conjunto de dados, criado sob liderança de Fei-Fei Li no fim dos anos 2000, reunia milhões de imagens rotuladas. Em 2012, a **AlexNet** (Krizhevsky, Sutskever e Hinton), rede convolucional profunda treinada em GPUs, venceu com margem enorme sobre os métodos tradicionais.

O significado foi a receita **modelo grande + muitos dados + GPU**: em vez de engenheirar características da imagem à mão, a rede aprendia as representações sozinha, camada sobre camada. Nos anos seguintes, ela tomou visão, fala, tradução e jogos — em 2016, o AlphaGo venceu no Go, onde busca bruta não bastava.

Para o desenvolvedor, parte do comportamento saiu do código legível e foi para pesos aprendidos e dados de treino. Depurar, testar e versionar isso exige práticas novas — tema de todo o curso.

### Transformers, 2017: a arquitetura que destravou a linguagem

Faltava a linguagem. Modelos sequenciais processavam texto palavra por palavra, limitando paralelismo e relações entre trechos distantes. Em 2017, "Attention Is All You Need" apresentou o **transformer**, baseado em **atenção**: ao processar cada trecho, o modelo pondera quanto cada outra parte da entrada importa. Sem recorrência, o treino paraleliza melhor em GPU. A próxima aula destrincha a arquitetura; aqui, guarde o papel histórico: destravou modelos de linguagem em escala.

Em 2018, BERT e GPT mostraram a receita padrão: **pré-treino** em enorme quantidade de texto, seguido de adaptação a tarefas. Em 2020, o GPT-3 demonstrou executar tarefas novas só a partir de instruções e exemplos no texto de entrada — o prompt. Não era preciso treinar um modelo por tarefa; bastava descrevê-la.

### A era dos LLMs e dos agentes

No fim de 2022, o lançamento do ChatGPT levou essa capacidade ao público geral em forma de conversa. O salto percebido foi de interface tanto quanto de modelo: de repente, qualquer pessoa podia pedir texto, código, resumo e explicação em linguagem natural, e receber algo útil na maioria das vezes. Para o desenvolvedor, o efeito foi duplo: surgiram APIs para embutir essa capacidade em produtos e, ao mesmo tempo, assistentes de código que mudaram o trabalho diário.

Depois, os modelos ficaram multimodais, passaram a chamar funções e ferramentas de forma estruturada e ganharam contextos maiores. Sobre isso surgiu a onda dos **agentes**: o modelo planeja passos, chama ferramentas, observa resultados e itera até concluir — ou travar. Protocolos abertos como o Model Context Protocol (MCP) padronizam esse acesso; agentes e MCP têm módulos próprios neste curso.

Note a inversão: na IA simbólica, o humano escrevia o conhecimento; no ML clássico, escolhia as características; no deep learning, a máquina aprende representações; com LLMs, o humano escreve instruções em linguagem natural e a engenharia migra para contexto, ferramentas, avaliação e controle. Por isso prompt sozinho não sustenta produto.

### Linha do tempo

```mermaid
timeline
    title De onde veio a IA: marcos principais
    section Fundamentos
        1943 : Neurônio artificial de McCulloch e Pitts
        1950 : Teste de Turing
        1956 : Conferência de Dartmouth
        1958 : Perceptron de Rosenblatt
    section Invernos e regras
        1969 : Limites do perceptron
        Anos 1970 : Primeiro inverno da IA
        Anos 1980 : Sistemas especialistas
        Fim dos anos 1980 : Segundo inverno
    section Dados e escala
        1997 : Deep Blue vence Kasparov
        2012 : AlexNet no ImageNet
        2017 : Transformers
        2020 : GPT-3 e tarefas via prompt
        2022 : ChatGPT populariza LLMs
        2024 em diante : Agentes e ferramentas
```

### Hype versus capacidade real: como ler o ciclo

Cada salto veio com previsões exageradas — algumas certas, décadas depois. O erro é confundir demonstração com produto: demonstração é o melhor caso, escolhido a dedo, sem custo nem usuário tentando quebrar; produto é o caso médio, repetido milhões de vezes, com conta e erro para tratar.

Para avaliar uma novidade, faça quatro perguntas. Primeira: em que tarefa mensurável isso melhorou, e qual é a taxa de erro nos casos que importam para mim? Segunda: o que acontece quando erra — o erro é barato e reversível ou caro e silencioso? Terceira: quanto custa por uso, em dinheiro, latência e complexidade operacional, comparado à alternativa simples? Quarta: a capacidade depende de um fornecedor, modelo ou preço que pode mudar sem aviso? Se a resposta vier em adjetivo ("revolucionário", "autônomo", "inteligente") em vez de número e condição, você está lendo marketing, não engenharia.

Isso não é ceticismo: a capacidade atual é real — gerar e revisar código, resumir, classificar, extrair estrutura de texto bagunçado. O ponto é posicionar cada uso entre "regra determinística" e "modelo probabilístico com supervisão".

### O que muda para o desenvolvedor hoje

Três mudanças práticas resumem a era atual. A primeira: **linguagem natural virou interface de programação**. Você especifica comportamento em texto e exemplos, e o modelo generaliza — o que é poderoso e, ao mesmo tempo, menos previsível que uma função comum. Testes viram avaliações estatísticas, não só asserts.

A segunda: **o valor migrou para contexto e controle**. Gerar texto e código ficou barato; o diferencial é dar ao modelo dados certos, ferramentas certas, limites claros e verificação. Daí o peso de RAG, agentes, MCP, arquitetura e segurança neste curso.

A terceira: **erro virou parte do design**. Modelos erram com confiança e inventam referências. Sistema sério nasce assumindo isso: validação de saída, fontes citadas, humano no circuito onde errar custa caro e registro do que foi pedido e respondido.

## Exemplo prático comentado

O exemplo é um programa Node.js sem dependências que trata a linha do tempo como dados estruturados, filtra marcos por era e calcula os maiores intervalos entre eles — forma concreta de enxergar os invernos. Código completo em `exemplos/modulo-01/aula-01/linha-do-tempo.mjs`:

```js
// Cada marco é um objeto: dado separado da apresentação.
const marcos = [
  { ano: 1950, era: "Fundamentos", titulo: "Teste de Turing", resumo: "..." },
  { ano: 1956, era: "IA simbólica", titulo: "Conferência de Dartmouth", resumo: "..." },
  { ano: 2012, era: "Deep Learning", titulo: "AlexNet no ImageNet", resumo: "..." },
  { ano: 2017, era: "Transformers", titulo: "Attention Is All You Need", resumo: "..." },
  // ... demais marcos no arquivo completo
];

// Função pura: filtra por era sem diferenciar maiúsculas.
export function filtrarPorEra(lista, era) {
  return lista.filter((m) => m.era.toLowerCase() === era.toLowerCase());
}

// Intervalos entre marcos consecutivos revelam os trechos "quietos".
export function intervalos(lista) {
  const ordenados = [...lista].sort((a, b) => a.ano - b.ano);
  const resultado = [];
  for (let i = 1; i < ordenados.length; i++) {
    resultado.push({
      de: ordenados[i - 1].titulo,
      ate: ordenados[i].titulo,
      anos: ordenados[i].ano - ordenados[i - 1].ano,
    });
  }
  return resultado;
}
```

O padrão volta o curso inteiro: modele o domínio como dado estruturado, escreva funções puras e testáveis sobre ele e só então cuide da apresentação. Com APIs de IA, o hábito certo é pedir saída estruturada e validar, não tratar texto solto como dado.

## Mão na massa, passo a passo

1. Entre em `exemplos/modulo-01/aula-01/` e rode `node linha-do-tempo.mjs`. Explique cada marco em uma frase.
2. Filtre: `node linha-do-tempo.mjs --era "Deep Learning"`, depois `--desde 2000`.
3. Observe os maiores intervalos e relacione os trechos longos aos invernos: faltava ideia, dados, computação ou financiamento?
4. Adicione um marco ao array (ex.: AlphaGo, 2016) e rode de novo.
5. Desafio: aceite `--era deep` usando `includes` em vez de igualdade.

## Armadilhas e erros comuns

- **Tratar IA, ML, deep learning e LLM como sinônimos.** LLM é um tipo de modelo de deep learning; deep learning é uma família de ML; ML é uma abordagem dentro da IA.
- **Achar que a IA começou em 2022** e repetir erros conhecidos: regra sem manutenção, promessa sem avaliação, dependência de um fornecedor.
- **Confundir fluência com verdade.** Parecer inteligente em conversa não garante correção; LLM inventa com confiança.
- **Generalizar da demonstração.** O exemplo do lançamento não representa seu caso médio nem seu dado real.
- **Descartar técnica antiga por preconceito.** Regra, busca textual e ML clássico seguem melhores para muitos problemas.
- **Ignorar custo e latência.** Em produto, cada chamada tem preço, tempo e taxa de erro.

## Boas práticas e trade-offs

Pense em trade-offs, não em torcida. Regras são previsíveis e auditáveis, mas caras de manter quando o domínio cresce. ML clássico é eficiente em dados tabulares, mas exige características bem pensadas. Deep learning aprende representações de dados complexos, ao custo de dados, computação e interpretabilidade. LLMs dão generalidade e linguagem natural, ao custo de erro probabilístico, preço por uso e dependência de fornecedor.

A boa prática que atravessa todas as eras é a mesma: defina a tarefa de forma mensurável, comece pela solução mais simples que pode funcionar, meça em casos reais e só suba de complexidade quando o número justificar. A história mostra que a técnica vencedora de cada época foi a que combinou capacidade com custo viável — não necessariamente a mais sofisticada.

## Resumo da aula

A ideia de máquina inteligente é antiga, mas virou campo quando computadores programáveis apareceram. Turing trocou a pergunta filosófica por um teste de comportamento; Dartmouth (1956) deu nome e programa à área. IA simbólica e perceptron esbarraram em limites de dados, computação e promessas exageradas — daí os invernos. Sistemas especialistas mostraram que regra à mão vira produto e depois gargalo. A virada estatística pôs o aprendizado de dados no centro; a AlexNet (2012) provou modelo grande + dados + GPU; os transformers (2017) destravaram a linguagem em escala; os LLMs (2022) fizeram da linguagem natural uma interface de programação; agentes combinam modelo, ferramentas e iteração. Para o desenvolvedor, o trabalho migrou para contexto, controle, avaliação e design que assume erro.

Depois desta aula, você deve saber: ordenar e explicar os marcos, distinguir as abordagens, explicar os invernos e avaliar uma novidade de IA com perguntas de engenharia em vez de adjetivos.

## Glossário

- **Agente**: sistema em que o modelo planeja, chama ferramentas, observa e itera para concluir uma tarefa.
- **Atenção**: mecanismo que pondera quanto cada parte da entrada importa para processar outra.
- **Deep learning**: ML com redes neurais de muitas camadas, que aprendem representações dos dados.
- **IA simbólica**: conhecimento como símbolos e regras explícitas, manipulados por lógica e busca.
- **Inverno da IA**: queda de financiamento e interesse após promessas não cumpridas.
- **LLM**: modelo de linguagem de grande escala, pré-treinado em muito texto.
- **Machine learning (ML)**: aprender padrões a partir de dados, em vez de só regras à mão.
- **Perceptron**: rede simples de uma camada que ajusta pesos a partir de exemplos.
- **Pré-treino**: treinamento inicial em dados amplos, antes da adaptação a tarefas.
- **Sistema especialista**: regras de especialistas humanos aplicadas a domínio estreito.
- **Teste de Turing**: julgar inteligência pelo comportamento em conversa.
- **Transformer**: arquitetura baseada em atenção (2017), base dos LLMs atuais.

## Perguntas e respostas

**1. A IA foi inventada com o ChatGPT?**
Não. Ele popularizou os LLMs no fim de 2022; o campo existe desde Dartmouth, em 1956, e a ideia é séculos mais antiga.

**2. Qual é a diferença entre IA, ML, deep learning e LLM?**
IA é o campo amplo. ML é a abordagem de aprender padrões de dados. Deep learning é ML com redes neurais profundas. LLM é um modelo de linguagem grande construído com deep learning, especificamente transformers.

**3. Por que aconteceram os invernos da IA?**
As promessas correram mais rápido que a capacidade demonstrável. Ao perceber a diferença, quem financiava cortou dinheiro e interesse.

**4. O perceptron estava errado?**
Não exatamente. O perceptron de uma camada tem limites reais, demonstrados em 1969, mas redes de múltiplas camadas superam esses limites. Faltavam algoritmo prático de treinamento, dados e computação — que vieram décadas depois.

**5. Por que 2012 é um ponto de virada?**
A AlexNet venceu o ImageNet com margem grande usando rede profunda em GPU, provando que modelo grande + dados + computação paralela escalava.

**6. O que os transformers mudaram em relação ao que veio antes?**
Trocaram o processamento sequencial por atenção, permitindo paralelizar o treino e relacionar trechos distantes do texto. Isso destravou o treinamento de modelos de linguagem em escala muito maior.

**7. Se LLMs são tão capazes, por que ainda usar regras ou ML clássico?**
Porque custo, latência, previsibilidade e auditoria importam. Para tarefa estável e bem definida, regra ou modelo clássico costuma ser mais barato, rápido e fácil de verificar.

**8. O que é um agente?**
Um sistema em que o modelo planeja, chama ferramentas, observa o resultado e decide o próximo passo, até concluir ou atingir um limite. Controlar esse ciclo é engenharia sua.

## Flashcards

**Pergunta:** Em que ano e onde nasceu o termo "inteligência artificial"?
**Resposta:** Em 1956, no workshop de Dartmouth College.

**Pergunta:** O que o teste de Turing propõe?
**Resposta:** Julgar a máquina pelo comportamento em conversa: se ela se passar por humano diante de um interrogador, passa no teste.

**Pergunta:** Quem apresentou o perceptron e quando?
**Resposta:** Frank Rosenblatt, em 1958.

**Pergunta:** Qual limite do perceptron de uma camada ficou famoso?
**Resposta:** Ele não consegue representar funções como o XOR, como mostraram Minsky e Papert em 1969.

**Pergunta:** O que é um sistema especialista?
**Resposta:** Sistema de regras extraídas de especialistas humanos, aplicado a um domínio estreito por um motor de inferência.

**Pergunta:** Qual foi o gargalo dos sistemas especialistas?
**Resposta:** Manutenção e aquisição de conhecimento: milhares de regras frágeis, caras de atualizar.

**Pergunta:** O que caracteriza o ML estatístico?
**Resposta:** Aprender padrões a partir de dados, com respostas probabilísticas, em vez de regras escritas à mão.

**Pergunta:** Qual marco de 2012 provou a receita do deep learning?
**Resposta:** A AlexNet vencendo a competição ImageNet com rede convolucional profunda em GPU.

**Pergunta:** Qual artigo apresentou os transformers e em que ano?
**Resposta:** "Attention Is All You Need", em 2017.

**Pergunta:** O que o GPT-3 demonstrou em 2020?
**Resposta:** Que um modelo grande executa tarefas novas só a partir de instruções e exemplos no prompt.

**Pergunta:** Qual é o mecanismo central de um inverno da IA?
**Resposta:** Promessa pública maior que a capacidade demonstrável, seguida de corte de financiamento e interesse.

**Pergunta:** O que define um agente de IA?
**Resposta:** O ciclo planejar → chamar ferramenta → observar → iterar, sob limites definidos pela engenharia.

## Exercícios

Os enunciados completos estão em `exercicios/modulo-01/aula-01-exercicios.md` e o gabarito, em arquivo separado. Em resumo:

1. Ordenar marcos e justificar a ordem com o que cada um destravou.
2. Classificar cenários reais entre regra, ML clássico, deep learning e LLM.
3. Analisar uma promessa de produto de IA separando hype de capacidade.
4. Prático: rodar e estender o exemplo da linha do tempo.
5. Explicar um inverno da IA como se fosse para um gestor, em um parágrafo.

## Leituras e fontes oficiais

Consultadas em 30/12/2026.

- Turing (1950), artigo do teste de Turing — visão geral: https://en.wikipedia.org/wiki/Turing_test
- Workshop de Dartmouth (1956): https://en.wikipedia.org/wiki/Dartmouth_workshop
- Perceptron: https://en.wikipedia.org/wiki/Perceptron
- Invernos da IA: https://en.wikipedia.org/wiki/AI_winter
- ImageNet: https://www.image-net.org/
- AlexNet (2012): https://en.wikipedia.org/wiki/AlexNet
- Vaswani et al., "Attention Is All You Need" (2017): https://arxiv.org/abs/1706.03762
- AI Index Report (Stanford HAI): https://aiindex.stanford.edu/
- Model Context Protocol: https://modelcontextprotocol.io/

## Próxima aula

Na Aula 2, saímos da história e entramos na máquina: como um LLM funciona por dentro — transformers, atenção, embeddings e tokens — no nível que um desenvolvedor precisa para usar a ferramenta sem tratá-la como caixa-preta mágica. Tudo que esta aula chamou de "era dos LLMs" ganha, lá, mecanismo concreto.


---

# Parte 2 de 3

# Módulo 1 — Aula 2: LLMs por dentro — transformers, embeddings e attention

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 2 — LLMs por dentro: transformers, embeddings e attention
**Duração estimada:** 30–45 minutos de leitura e estudo, mais o exemplo prático
**Pré-requisitos:** Aula 1 (De onde veio a IA: história e contexto) e JavaScript básico (variáveis, funções, arrays e objetos)
**Nível:** iniciante em IA, intermediário em programação

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Situar um LLM dentro do mapa IA ⊃ ML ⊃ DL, explicando o que cada camada acrescenta.
2. Explicar o que é um token e por que token não é sinônimo de palavra.
3. Descrever embeddings como vetores e interpretar a similaridade de cosseno entre dois deles.
4. Explicar, com suas palavras, o mecanismo de attention e o papel de query, key e value (Q/K/V).
5. Descrever a arquitetura transformer em blocos, sem precisar da matemática completa.
6. Diferenciar pré-treino, fine-tuning/instruction tuning e RLHF em visão geral.
7. Explicar como a inferência gera texto token a token e o efeito da temperatura na amostragem.
8. Relacionar janela de contexto, custo, latência e alucinação a decisões práticas de uso de um LLM.

## Por que isso importa

Você já usa, ou vai usar, modelos como os por trás do ChatGPT, do Gemini e do Claude para escrever código, resumir documentos e montar produtos. A pergunta desta aula não é "como chamar a API" — isso vem no Módulo 2 — e sim o que acontece do outro lado quando você manda um texto e recebe uma resposta. Quem entende o mecanismo erra menos: sabe por que o modelo inventa uma função que não existe, por que uma conversa longa fica cara e lenta, por que a mesma pergunta gera respostas diferentes e por que "ele não lembrou" geralmente significa "saiu da janela de contexto".

## Conceitos

### Revisão rápida: IA, ML, DL e onde o LLM entra

Inteligência artificial (IA) é o campo mais amplo: técnicas para o computador executar tarefas que, feitas por uma pessoa, exigiriam inteligência. Dentro da IA está o machine learning (ML): em vez de regras escritas à mão ("se o e-mail contém 'promoção', é spam"), você mostra exemplos e o sistema ajusta parâmetros internos até acertar o padrão. Dentro do ML está o deep learning (DL): redes neurais com muitas camadas, que aprendem representações cada vez mais abstratas — de bordas numa imagem até "isto é um gato"; de sílabas num texto até "isto é uma pergunta sobre reembolso".

Um LLM (large language model, modelo de linguagem grande) é um modelo de deep learning treinado principalmente com texto, em escala muito grande, para uma tarefa aparentemente simples: dado o texto até aqui, prever o próximo token. "Grande" refere-se aos parâmetros (números ajustáveis da rede, na casa dos bilhões) e ao volume de texto de treino. A surpresa é que, ao ficar muito bom nessa tarefa, o modelo desenvolve capacidades não programadas diretamente: responder, traduzir, resumir, escrever código. Prever bem o próximo token de textos humanos exige modelar gramática, fatos, raciocínio e estilo.

Guarde a frase central: **um LLM é um previsor estatístico do próximo token, treinado em escala; conversa, código e resumo emergem desse mecanismo.**

### Tokenização: o modelo não lê palavras, lê tokens

Antes de qualquer cálculo, o texto é fatiado em pedaços chamados tokens, por um processo chamado tokenização. Um token pode ser uma palavra inteira comum ("casa"), um pedaço de palavra ("computa" + "dor"), um sinal de pontuação ou até um espaço junto da palavra seguinte. Os tokenizadores mais usados em LLMs, como os da família BPE (byte-pair encoding), aprendem esse fatiamento a partir de estatísticas do texto de treino: sequências de caracteres muito frequentes viram um token só; sequências raras são quebradas em pedaços menores.

Consequências práticas: custo e limite de contexto são medidos em tokens, não palavras — e português costuma gastar mais tokens que o inglês equivalente, pois os tokenizadores foram otimizados sobretudo para inglês. O modelo enxerga o texto já fatiado, então tarefas de letras individuais (contar letras "r" numa palavra, inverter uma string) são difíceis para ele. Código também vira tokens: nomes longos e incomuns custam mais que nomes curtos e comuns.

Regra de bolso para inglês: um token ≈ três quartos de palavra; para português, espere perto de um token por palavra ou mais [VERIFICAR conforme o tokenizador do modelo usado]. O essencial é saber que existe essa camada de fatiamento entre seu texto e o modelo, afetando preço, limite e comportamento.

### Embeddings: significado como posição num espaço

Cada token precisa virar número. Dar códigos arbitrários (1 = "gato", 2 = "cachorro", 3 = "avião") não serviria: nada no número diz que gato está mais perto de cachorro que de avião. A solução é o embedding: cada token vira um vetor, uma lista de números reais com centenas ou milhares de dimensões, aprendidos no treino para que tokens usados em contextos parecidos fiquem com vetores parecidos.

O resultado é um espaço geométrico de significado: tokens próximos semanticamente ficam próximos; relações consistentes viram direções consistentes. O exemplo clássico: "rei − homem + mulher" produz um vetor cujo vizinho mais próximo é "rainha". Ninguém programou uma dimensão "realeza"; ela emerge das estatísticas de uso.

Para medir "parecido", usa-se a similaridade de cosseno: o cosseno do ângulo entre dois vetores — 1 para mesma direção, 0 para perpendiculares, −1 para direções opostas. Você calculará isso em código no exemplo prático; em escala, é a base da busca semântica e do RAG, que veremos adiante.

Detalhe: o embedding inicial é só o ponto de partida. Ao atravessar as camadas, a representação de cada token é atualizada pelos vizinhos — o vetor final de "banco" (dinheiro) difere do de "banco" (praça). Quem faz isso é a attention.

### Attention: olhar para o contexto certo

Considere a frase: "O gato subiu no telhado porque ele estava quente". A quem "ele" se refere: ao gato ou ao telhado? Para um humano, é ambíguo — e é justamente esse tipo de decisão que o modelo precisa tomar o tempo todo, em escala: para interpretar cada token, quais outros tokens da sequência importam, e quanto?

A attention responde com pesos: para cada token, o modelo calcula quanto ele deve considerar cada outro token e mistura as informações proporcionalmente. Ao processar "ele", o peso concentra-se em "gato" e "telhado" e quase ignora "porque". Cada token termina com uma representação que já incorporou o contexto relevante.

Agora a versão um pouco mais técnica, ainda sem matemática pesada. De cada token, a rede deriva três vetores, por transformações aprendidas:

- **Query (Q, consulta):** "o que eu estou procurando?" — o token atual declara o tipo de informação que lhe falta.
- **Key (K, chave):** "pelo que eu posso ser encontrado?" — cada token anuncia o tipo de informação que oferece.
- **Value (V, valor):** "que informação eu entrego se for escolhido?" — o conteúdo que efetivamente será misturado.

O peso entre dois tokens nasce da compatibilidade entre a query de quem pergunta e a key de quem responde: um produto escalar, normalizado e passado pelo softmax, que transforma scores em pesos positivos somando 1. A saída é a soma dos values ponderada: `saída = Σ peso(i) × V(i)`.

Dois refinamentos: há várias cabeças em paralelo (multi-head attention), cada uma podendo especializar-se num tipo de relação — concordância, referência, posição. E, como a attention sozinha não sabe a ordem, somam-se informações de posição aos embeddings, para "o gato mordeu o cachorro" diferir de "o cachorro mordeu o gato".

Antes, modelos sequenciais (RNNs) processavam token a token e relacionavam mal tokens distantes. A attention liga cada token a todos os outros, ao custo de um cálculo que cresce com o quadrado do tamanho da sequência — guarde isso para a janela de contexto.

### A arquitetura transformer em blocos

O transformer, apresentado no artigo "Attention Is All You Need" (Vaswani et al., 2017), é a arquitetura por trás de praticamente todos os LLMs atuais. Em vez de decorar o diagrama completo, entenda-o como uma pilha de blocos repetidos. O fluxo, de forma simplificada, é:

```mermaid
flowchart LR
    A[Texto de entrada] --> B[Tokenização]
    B --> C[Embeddings + posição]
    C --> D[Bloco transformer<br/>attention + rede feed-forward]
    D --> E[Bloco transformer<br/>attention + rede feed-forward]
    E --> F[... dezenas de blocos ...]
    F --> G[Probabilidades<br/>para o próximo token]
    G --> H[Amostragem:<br/>escolhe um token]
    H --> I[Novo texto<br/>entrada + token escolhido]
    I -.->|repete| B
```

Cada bloco faz duas coisas: a multi-head attention mistura informação entre tokens; depois, uma rede feed-forward transforma essa informação token a token. Conexões residuais (atalhos que somam a entrada à saída) e normalizações mantêm o treino estável. Após dezenas de blocos, uma camada final converte o vetor do último token em probabilidades sobre todo o vocabulário: a chance de cada token ser o próximo.

Nos LLMs geradores de texto (decoder-only, como as famílias por trás de ChatGPT, Gemini e Claude), cada posição só olha para tokens anteriores — máscara causal —, pois na geração o futuro ainda não existe. O treino, assim, imita o uso.

### Como um LLM é treinado: pré-treino, ajuste e RLHF

O treinamento acontece em etapas, e saber distingui-las explica muito do comportamento que você observa.

**Pré-treino.** O modelo lê texto em quantidade gigantesca — livros, artigos, código, web, com curadoria variando por fornecedor — prevendo o próximo token e ajustando parâmetros a cada erro. Surge o conhecimento linguístico e factual difuso. O resultado é um modelo-base: ótimo em continuar textos, sem noção de que deveria responder perguntas. Diante de "qual é a capital da França?", poderia continuar com outra pergunta.

**Fine-tuning e instruction tuning.** Em seguida, o modelo é ajustado com exemplos curados de instruções e respostas desejadas: pares de "pergunta → resposta útil", "tarefa → execução correta". Esse ajuste fino ensina o formato de assistente: responder em vez de apenas continuar, seguir o pedido, adotar um tom. É aqui que entra grande parte do comportamento "educado" e estruturado dos assistentes atuais.

**RLHF e variantes.** Técnicas de aprendizado por reforço a partir de feedback humano — e variantes com feedback de outros modelos — refinam o comportamento: pessoas avaliam respostas, um modelo de recompensa aprende o que é preferido (útil, honesto, inofensivo) e o LLM é ajustado para pontuar bem. Daí recusas e admissões de incerteza.

Lição prática: o que o modelo "sabe" vem do pré-treino, com data de corte; como se comporta, do ajuste e do RLHF.

### Inferência: gerar um token de cada vez

Usar o modelo já treinado chama-se inferência. O processo é um laço: o texto até aqui entra, o modelo devolve probabilidades para o próximo token, um token é escolhido, anexado ao texto, e tudo recomeça — até sair um token especial de fim ou atingir o limite configurado. É por isso que as respostas "digitam" na tela em streaming: cada token gerado pode ser enviado assim que nasce, sem esperar a resposta inteira.

A escolha do token é a amostragem, e o parâmetro-chave é a temperatura. Baixa: concentra-se nos tokens prováveis — respostas determinísticas e seguras, boas para extração, classificação e código padronizado. Alta: achata a distribuição — mais variedade e criatividade, mais desvio e erro. Temperatura perto de zero é quase determinística, sem garantia absoluta de repetição entre chamadas [VERIFICAR por fornecedor]. Parâmetros irmãos, como top-p, limitam a escolha aos tokens mais prováveis acumulando certo limiar; a ideia é a mesma: previsibilidade versus variedade.

### Janela de contexto: a memória de trabalho do modelo

Tudo o que o modelo pode considerar numa geração — suas instruções, o histórico da conversa, documentos anexados e a própria resposta em andamento — precisa caber na janela de contexto, medida em tokens. O que está fora da janela, para o modelo, simplesmente não existe: ele não tem memória entre conversas nem consulta um banco de dados interno de fatos; o "conhecimento" do pré-treino está dissolvido nos parâmetros, e o contexto é a única memória de trabalho.

Janelas maiores cabem documentos inteiros, mas não são de graça: como a attention relaciona cada token aos outros, contexto maior significa mais cálculo, latência e custo — por isso cobra-se por token de entrada e saída. E contexto gigante não garante atenção perfeita ao meio do texto. A habilidade de engenharia é montar contextos enxutos e relevantes, não despejar tudo.

### Por que o modelo alucina

Alucinação é a resposta fluente, confiante e falsa: referência inexistente, função de biblioteca inventada, data errada sem hesitar. Pelo mecanismo, não é mistério: o modelo foi treinado para continuações plausíveis, não para verificar fatos; não há etapa interna de conferência nem sinal confiável de "não sei".

A resposta é desenho defensivo, que o curso repetirá: para fatos, forneça a fonte no contexto (ideia do RAG) ou exija citação verificável; para código, execute e teste; para decisões, valide com regras e revisão humana proporcional ao risco. LLM é um colega rápido de memória difusa: ótimo para gerar candidatos, péssimo como única fonte da verdade.

### Modelos proprietários e modelos abertos

De um lado, modelos proprietários, acessados como serviço — os por trás do ChatGPT (OpenAI), do Gemini (Google) e do Claude (Anthropic). Você não recebe os pesos; paga pelo uso e ganha infraestrutura pronta e, em geral, os modelos de fronteira mais capazes, ao custo de depender do fornecedor e enviar dados para fora.

Do outro, modelos de pesos abertos — famílias como Llama (Meta), Mistral e Qwen (Alibaba) — cujos parâmetros podem ser baixados e executados na sua infraestrutura: controle, privacidade e ajuste fino próprio, ao custo de operar GPU e monitoramento, muitas vezes com modelos menores. "Aberto" tem graus: pesos disponíveis não implica licença livre; leia os termos [VERIFICAR antes de uso comercial].

Não há campo "certo": há trade-offs de capacidade, custo, latência, privacidade e controle. Nomes, versões e preços mudam rápido; confira a documentação oficial na data de cada decisão.

## Exemplo prático comentado

O exemplo executável desta aula está em `exemplos/modulo-01/aula-02/embeddings-e-attention.mjs` (Node.js, sem dependências). Ele não usa nenhum modelo real: os vetores são escritos à mão, com seis dimensões inventadas (realeza, masculino, animal, doméstico, tecnologia, humano), justamente para você enxergar a geometria sem caixa-preta. A função central é a similaridade de cosseno:

```js
function similaridadeCosseno(a, b) {
  let produtoEscalar = 0, normaA = 0, normaB = 0;
  for (let i = 0; i < a.length; i++) {
    produtoEscalar += a[i] * b[i];
    normaA += a[i] ** 2;
    normaB += b[i] ** 2;
  }
  return produtoEscalar / (Math.sqrt(normaA) * Math.sqrt(normaB));
}
```

Rodando o arquivo, os vizinhos de "rei" são "rainha" (0,855) e "homem" (0,830); os de "gato", "cachorro" (0,998) e "lobo" (0,788); os de "computador", "software" (0,998) e "celular" (0,943). A analogia `rei − homem + mulher` aponta para "rainha" (0,997). Na attention de brinquedo, o foco de "ele" fica em "gato" (36,4%), "ele" (29,5%) e "telhado" (21,2%). Num modelo real, os vetores seriam aprendidos e enormes — o cálculo é o mesmo.

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-02/embeddings-e-attention.mjs` e confira os números acima.
2. Adicione uma palavra ("princesa", "notebook") com valores coerentes e veja seus vizinhos.
3. Quebre a analogia alterando um valor de "mulher" e observe a similaridade cair: a relação mora na geometria.
4. Mude a query de "ele" para favorecer "lugar/objeto" e veja o foco migrar de "gato" para "telhado".
5. Peça a mesma resposta factual três vezes a um assistente; depois, uma lista criativa três vezes. Relacione a variação com temperatura.

## Armadilhas e erros comuns

- **Achar que o modelo "sabe" ou consulta um banco de dados.** Ele gera a continuação plausível; sem fonte no contexto, fato específico é aposta estatística.
- **Confundir token com palavra.** Custo, limite e comportamentos estranhos (contar letras) explicam-se pelo fatiamento.
- **Ignorar custo e latência.** Contexto e resposta maiores = mais tokens, cálculo e espera. Despejar documentos "por garantia" encarece e piora a aplicação.
- **Tratar temperatura como "inteligência".** Ela controla variedade, não qualidade. Em tarefa factual, temperatura alta só adiciona ruído.
- **Supor memória entre conversas.** Fora da janela, nada existe para o modelo; o que importa precisa estar no prompt.

## Boas práticas e trade-offs

Use o modelo pelo que o mecanismo faz bem — gerar, transformar, resumir, classificar, rascunhar — e cerque o resto com engenharia: fontes no contexto quando o fato importa, validação de saída estruturada, execução de código gerado em ambiente controlado, revisão humana proporcional ao risco. Contexto enxuto e relevante vence contexto gigante: a janela é teto, não meta. Temperatura pela tarefa: baixa para extração, média para conversa, alta só quando variedade é o objetivo. Entre proprietário e pesos abertos, decida por capacidade, custo total, latência, privacidade e controle. Registre modelo e configuração de cada saída importante: sem registro, não há reprodução nem auditoria.

## Resumo da aula

Um LLM é deep learning treinado em escala para prever o próximo token. O texto entra em tokens; cada token vira um embedding; blocos de transformer com attention multi-head (Q/K/V) contextualizam os vetores; a saída é uma distribuição de probabilidade, da qual a amostragem — modulada pela temperatura — escolhe o próximo token, dentro da janela de contexto. Pré-treino dá conhecimento difuso, instruction tuning dá formato de assistente, RLHF refina comportamento. Alucinação, custo por token e "esquecimento" fora do contexto são consequências do mecanismo.

**O que você deve saber fazer depois desta aula:** explicar o fluxo token → embedding → transformer → próximo token; calcular e interpretar similaridade de cosseno; descrever Q/K/V sem matemática pesada; e justificar escolhas de temperatura, tamanho de contexto e validação de saída a partir do mecanismo.

## Glossário

- **Token:** pedaço de texto (palavra, parte de palavra, pontuação), unidade de entrada/saída do modelo.
- **Tokenização:** fatiar texto em tokens, por exemplo com BPE.
- **Embedding:** vetor que representa significado por posição; proximidade indica semelhança.
- **Similaridade de cosseno:** semelhança entre vetores pelo ângulo; 1 é máximo, 0 é sem relação.
- **Attention:** mecanismo que pesa quanto cada token considera os outros.
- **Query/Key/Value (Q/K/V):** o que o token procura, pelo que é encontrado, o que entrega.
- **Softmax:** transforma scores em pesos positivos somando 1.
- **Transformer:** arquitetura baseada em attention, em blocos empilhados.
- **Pré-treino:** treino inicial em texto em massa, prevendo o próximo token.
- **Fine-tuning / instruction tuning:** ajuste com exemplos curados de instruções e respostas.
- **RLHF:** refinamento por reforço a partir de feedback humano (e variantes).
- **Inferência:** uso do modelo treinado para gerar saídas.
- **Temperatura:** controla variedade versus previsibilidade da amostragem.
- **Janela de contexto:** limite, em tokens, do que o modelo considera por geração.
- **Alucinação:** saída fluente e confiante, porém falsa.
- **Pesos abertos:** parâmetros baixáveis e executáveis por terceiros, sob a licença do modelo.

## Perguntas e respostas

**1. Um LLM consulta um banco de dados para responder?**
Não por padrão. Ele gera tokens a partir de padrões aprendidos no treino e do contexto fornecido. Busca em fontes externas só acontece se a aplicação ao redor fizer isso e injetar o resultado no contexto.

**2. Por que a mesma pergunta pode gerar respostas diferentes?**
Porque a geração é amostragem sobre probabilidades, modulada pela temperatura. Com temperatura maior, tokens menos prováveis entram e a resposta varia mais.

**3. Token é a mesma coisa que palavra?**
Não. Um token pode ser uma palavra comum, um pedaço de palavra ou pontuação. Custo e limite de contexto são contados em tokens.

**4. O que a attention faz, em uma frase?**
Ela decide, para cada token, quanto peso dar aos outros tokens ao construir sua representação contextualizada, usando compatibilidade entre queries e keys e misturando values.

**5. Por que o modelo inventa fatos com confiança?**
Porque foi treinado para produzir continuações plausíveis, não para verificar verdade. Fluência e veracidade são coisas diferentes nesse mecanismo.

**6. Janela de contexto maior é sempre melhor?**
Não. Ela permite mais material, mas aumenta custo e latência e pode diluir a atenção. Contexto relevante e enxuto costuma vencer contexto gigante.

**7. Qual a diferença entre pré-treino e instruction tuning?**
O pré-treino ensina linguagem e conhecimento difuso prevendo o próximo token; o instruction tuning ensina o comportamento de assistente que segue instruções.

**8. Modelo de pesos abertos é o mesmo que modelo gratuito para qualquer uso?**
Não necessariamente. Pesos disponíveis vêm com licença própria, que pode restringir usos. Leia os termos de cada modelo [VERIFICAR antes de uso comercial].

## Flashcards

1. **P:** O que um LLM prevê? **R:** O próximo token, a partir do texto anterior.
2. **P:** IA, ML, DL: quem contém quem? **R:** IA ⊃ ML ⊃ DL; LLM é DL em grande escala.
3. **P:** O que é um token? **R:** Pedaço de texto — palavra, parte de palavra ou pontuação.
4. **P:** O que é um embedding? **R:** Vetor cuja posição carrega significado; próximos = parecidos.
5. **P:** Cosseno igual a 1 significa? **R:** Mesma direção: máxima semelhança.
6. **P:** Q, K e V são o quê? **R:** Query (procuro), key (sou encontrado), value (entrego).
7. **P:** Para que serve o softmax? **R:** Virar scores em pesos positivos somando 1.
8. **P:** Um bloco transformer combina o quê? **R:** Multi-head attention e feed-forward, com residuais e normalização.
9. **P:** O pré-treino ensina o quê? **R:** Linguagem e conhecimento difuso, prevendo o próximo token.
10. **P:** E o instruction tuning? **R:** Comportamento de assistente que segue instruções.
11. **P:** Para que serve o RLHF? **R:** Refinar comportamento por preferências humanas.
12. **P:** Temperatura baixa gera o quê? **R:** Respostas previsíveis; alta, variedade e risco.
13. **P:** Informação fora da janela de contexto? **R:** Não existe para o modelo naquela geração.
14. **P:** Por que LLMs alucinam? **R:** Otimizam plausibilidade, não verificação de fatos.

## Exercícios

Os exercícios completos, com gabarito separado, estão em `exercicios/modulo-01/aula-02-exercicios.md`. Em resumo: (1) estimar e discutir tokens em trechos de português e código; (2) calcular similaridade de cosseno à mão e em código; (3) estender o exemplo prático com novas palavras e uma nova frase de attention; (4) diagnosticar cenários de alucinação, custo e contexto; (5) escolher temperatura e estratégia de contexto para tarefas dadas, justificando pelo mecanismo.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- Vaswani et al., "Attention Is All You Need" (2017) — artigo que apresentou o transformer: https://arxiv.org/abs/1706.03762
- Mikolov et al., "Efficient Estimation of Word Representations in Vector Space" (2013) — embeddings de palavras e analogias vetoriais: https://arxiv.org/abs/1301.3781
- Brown et al., "Language Models are Few-Shot Learners" (2020) — LLMs em escala e comportamento emergente: https://arxiv.org/abs/2005.14165
- Ouyang et al., "Training language models to follow instructions with human feedback" (2022) — instruction tuning e RLHF: https://arxiv.org/abs/2203.02155
- Ferramenta oficial de tokenização da OpenAI, para experimentar o fatiamento em tokens: https://platform.openai.com/tokenizer

## Próxima aula

Na Aula 3, saímos do mecanismo interno para onde esses modelos rodam: Machine Learning na web: tensores e redes neurais — executar ML no navegador e no ecossistema JavaScript, e quando isso vence chamar uma API. Guarde o fluxo token → embedding → attention → próximo token: ele fundamenta custo, contexto e limites em todo o curso.


---

# Parte 3 de 3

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
