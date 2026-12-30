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
