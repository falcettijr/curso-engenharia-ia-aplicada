# Engenharia de IA Aplicada — Módulo 1 completo: Base de IA e LLMs para quem programa

> Arquivo consolidado e autocontido para importar no Google NotebookLM.
> Contém as 11 aulas do Módulo 1 de um curso online de Engenharia de IA
> Aplicada voltado a desenvolvedores (foco em JavaScript/TypeScript):
> história da IA, LLMs por dentro, machine learning na web, primeira IA
> do zero, ML em projetos reais, prompts básicos, IA no editor, panorama
> de MCP, RAG e busca por significado, modelos abertos vs. proprietários
> e panorama de agentes. Cada aula traz objetivos, conceitos em texto
> corrido, exemplo prático, armadilhas, resumo, glossário, perguntas e
> respostas e flashcards. Use como fonte única no NotebookLM para gerar
> podcast (Audio Overview), flashcards, quiz, mapa mental e guia de
> estudo do módulo. Conteúdo original, para estudo pessoal.



---

# Parte 1 de 11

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

# Parte 2 de 11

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

# Parte 3 de 11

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


---

# Parte 4 de 11

# Módulo 1, Aula 4 — Sua primeira IA do zero, em JavaScript

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 4 — Sua primeira IA do zero, em JavaScript
**Duração estimada:** 30–45 minutos de leitura e estudo, mais o exemplo
**Pré-requisitos:** Aula 1 (história e contexto da IA), Aula 2 (LLMs por dentro) e Aula 3 (tensores e redes neurais); JavaScript básico (arrays, funções, laços)
**Nível:** iniciante em machine learning, intermediário em programação

Na Aula 3 você treinou uma rede mínima para aprender XOR: quatro exemplos, uma saída, o ciclo perda → gradiente → atualização à mão. Aquilo foi o fenômeno isolado, sem atrito. Esta aula monta um **projeto de IA completo e pequeno**, de ponta a ponta, em JavaScript puro: formular o problema, preparar dados, separar treino, validação e teste, normalizar, treinar, medir com métricas honestas e fazer inferência em exemplos nunca vistos. É esse ciclo — não a arquitetura da rede — que separa "rodei um tutorial" de "sei construir um sistema de machine learning", e ele reaparece em tudo que vem depois no curso, mudando só escala e ferramentas.

## Objetivos de aprendizagem

Ao terminar esta aula, você deve ser capaz de:

1. Descrever o ciclo completo de um projeto de ML supervisionado: problema → dados → preparação → treino → validação → teste → inferência.
2. Formular um problema de classificação: definir classes, features e rótulos, e reconhecer quando a formulação está errada.
3. Separar dados em treino, validação e teste de forma estratificada, explicando o papel de cada conjunto e o que é vazamento de dados (data leakage).
4. Normalizar features com estatísticas calculadas só no treino e justificar por que a escala importa.
5. Treinar uma rede de classificação multiclasse com saída softmax e perda de entropia cruzada, lendo as curvas de perda de treino e validação.
6. Avaliar o modelo com acurácia, matriz de confusão, precisão e recall, comparando com um baseline ingênuo.
7. Fazer inferência em dados novos aplicando exatamente o mesmo pré-processamento do treino.
8. Diagnosticar os erros mais comuns do ciclo: leakage, overfitting silencioso, métrica enganosa e treino não determinístico.

## Por que isso importa

No software tradicional, você escreve regras e o comportamento em produção é o do código. Machine learning inverte isso: você escreve o *procedimento de aprendizado*, e o comportamento nasce dos dados. O treino pode estar perfeito e o modelo, inútil — porque os dados vazaram, a métrica media a coisa errada ou o teste foi consultado até virar treino disfarçado. Na prática, a maioria dos fracassos de ML não é "a rede era pequena": é dado mal preparado e avaliação otimista.

Por isso o problema aqui é deliberadamente bobo — classificar frutas por peso, diâmetro e doçura — com dados sintéticos gerados no código. Sem download, API ou biblioteca, cada etapa fica visível e cada número, conferível. Quando uma biblioteca fizer split, normalização e treino em três linhas, você saberá o que elas escondem. E com um LLM o ciclo é o mesmo, em escala industrial e com as mesmas armadilhas.

## Conceitos

### O ciclo completo, antes do código

Num projeto supervisionado, cada exemplo vem com a resposta certa, o **rótulo**. O ciclo: **formular o problema** (o que prever, a partir de quê, para quê); **preparar os dados** (cada exemplo vira um vetor de **features**); **treinar** (a etapa da Aula 3); **validar** para guiar decisões; **testar** uma vez, no fim; e **inferir** no produto, com pesos fixos, sobre dados novos — que mudam com o tempo e pedem monitoramento. Repare: o treino é uma caixa só, no meio de várias.

```mermaid
flowchart TD
    A["Formular o problema<br/>classes, features, uso da previsão"] --> B["Dados rotulados<br/>exemplos + respostas certas"]
    B --> C["Split estratificado<br/>treino 70% · validação 15% · teste 15%"]
    C --> D["Normalização<br/>estatísticas só do treino"]
    D --> E["Treino<br/>forward → perda → backpropagation → atualização"]
    E --> F["Validação<br/>curvas de perda, hiperparâmetros, parada"]
    F -->|"ajustar e repetir"| E
    F --> G["Teste (uma vez)<br/>acurácia, matriz de confusão, precisão/recall"]
    G --> H["Inferência<br/>pesos fixos, mesmo pré-processamento"]
    H -->|"dados novos mudam com o tempo"| B
```

### Formular o problema: classes, features e rótulos

Nosso problema: dada uma fruta descrita por **peso** (g), **diâmetro** (cm) e **doçura** (0 a 10), dizer se é **maçã**, **laranja** ou **limão** — uma **classificação multiclasse**, saída numa de três categorias exclusivas. Cada fruta vira um vetor como `[175, 7.0, 8]` e um rótulo (0, 1 ou 2). Essa tradução do mundo para números é a decisão mais consequente do projeto: o modelo só enxerga o que as features mostram, e o teto de desempenho nasce aqui, não no treino.

Duas perguntas valem para qualquer projeto. **A previsão será usada para quê, e qual erro custa mais?** Confundir laranja com maçã é um incômodo; confundir "sem doença" com "com doença" é outra história — e isso muda a métrica que importa. **As features existirão na inferência?** Uma feature que só aparece depois do desfecho ("preço final de venda" para prever se vende) gera modelo brilhante no treino e inútil no produto: um rosto do vazamento de dados, abaixo.

### Dados sintéticos: por que gerar em vez de baixar

Os dados são **sintéticos**: cada classe é uma nuvem em torno de valores típicos (maçãs ~170 g, 7,2 cm, doçura 7,5; laranjas mais pesadas e menos doces; limões menores e azedos), 100 frutas por classe, 300 no total. Vantagens: roda em qualquer máquina sem download; você conhece a "verdade" geradora; e, com **seed fixa**, todo mundo obtém o mesmo dataset, split e resultado — determinismo para comparar experimentos.

As nuvens **se sobrepõem** um pouco, de propósito: uma maçã grande e pouco doce pode parecer uma laranja pequena. Se as classes fossem perfeitamente separáveis, a acurácia seria 100% e as métricas não ensinariam nada; problemas reais têm sobreposição e casos de fronteira. Mas dado sintético só contém o que você imaginou: serve para aprender o ciclo e testar código, nunca como evidência de desempenho no mundo.

### Split: treino, validação e teste — e o vazamento

A Aula 3 apresentou os três conjuntos; aqui eles viram regra de conduta. O **treino** (70%, 210 frutas) é o único que ajusta pesos. A **validação** (15%, 45) não treina nada: responde se o modelo melhora em dados não decorados e guia decisões como quantas épocas treinar. O **teste** (15%, 45) fica trancado até o fim e é consultado uma vez. Usá-lo para escolher hiperparâmetros o transforma em validação com outro nome, e a estimativa final fica inflada.

A separação é **estratificada**: embaralhamos dentro de cada classe e cortamos 70/15/15 em cada uma, mantendo a proporção de maçãs, laranjas e limões nos três conjuntos. Sem isso, um split azarado poderia deixar quase todos os limões no treino. Embaralhar também importa: dados coletados em ordem fariam um corte ingênuo separar por classe, não por acaso.

O inimigo silencioso é o **vazamento de dados** (*data leakage*): informação da validação/teste ou do futuro entrando no treino — normalizar com todos os dados, duplicatas entre conjuntos, feature posterior ao desfecho. Não gera erro nem aviso: gera número bonito e decepção em produção. Defesa: tudo que é "aprendido" dos dados nasce só do treino.

### Normalização: colocar as features na mesma escala

Peso vive nas centenas, diâmetro perto de 7, doçura entre 0 e 10. Sem tratamento, a maior escala domina somas e gradientes: o modelo "ouve" o peso gritando e a doçura sussurrando, por acidente de unidade. A **normalização** por **z-score** — subtrair a média, dividir pelo desvio-padrão — deixa cada feature com média 0 e desvio 1 no treino. Agora os pesos expressam importância de verdade e o gradiente anda bem em todas as direções.

O ponto que não pode passar batido: média e desvio são calculados **somente no treino** e depois aplicados, congelados, à validação, ao teste e a cada fruta nova na inferência. Calcular as estatísticas com todos os dados é leakage (a validação "conta" sua distribuição ao treino); recalcular na inferência com um lote novo muda o significado das features e quebra o modelo. Normalização faz parte do modelo: ela viaja junto com os pesos para produção.

### A rede de classificação: softmax e entropia cruzada

A arquitetura é prima da rede da Aula 3: 3 entradas, camada oculta de 8 neurônios e **3 saídas**, uma por classe. Na oculta, ativação **tanh** (valores entre −1 e 1). Na saída, **softmax**: transforma os valores brutos da última camada (os **logits**) em três números entre 0 e 1 somando exatamente 1 — a probabilidade de cada classe. Prevê-se a de maior probabilidade.

A perda é a **entropia cruzada**, padrão em classificação: mede o quanto a probabilidade da classe certa está longe de 1 e pune confiança errada com severidade ("laranja com 99%" sendo maçã custa muito). Combinada ao softmax, o delta da saída vira simplesmente `probabilidade − alvo` (alvo 1 na classe certa, 0 nas outras). O restante é o mecanismo da Aula 3, agora com **mini-batches** de 32 exemplos por atualização e reembaralhamento a cada época — compromisso padrão entre estabilidade do gradiente e número de passos.

### Métricas: acurácia não basta

A **acurácia** (fração de acertos) é o começo, não o fim: ela só significa algo contra um **baseline**, o desempenho de uma estratégia ingênua como chutar sempre a classe mais frequente. Aqui o baseline acerta 33,3% no teste; 40% seria pouco acima do chute, 95% é aprendizado claro. Sem baseline, "92%" pode ser ótimo ou pior que nada — se 99% dos e-mails não são spam, chutar "não é spam" já dá 99%.

A **matriz de confusão** mostra *onde* o modelo erra: linhas são a classe real, colunas a prevista, diagonal são acertos. Dela derivam **precisão** (dos previstos como X, quantos eram X) e **recall** (dos que eram X, quantos foram encontrados), que puxam para lados opostos. Qual importa mais depende do custo de cada erro: precisão protege e-mails legítimos de um filtro de spam; recall evita deixar casos passarem numa triagem médica. Acurácia resume; matriz, precisão e recall explicam.

## Exemplo prático comentado

O código completo está em `exemplos/modulo-01/aula-04/classificador-de-frutas.mjs`, em Node puro e sem dependências: `node classificador-de-frutas.mjs`. Ele segue o diagrama da aula seção a seção — gerador com seed fixa, dataset sintético, split estratificado, normalização só com estatísticas do treino, rede 3 → 8 → 3 com tanh e softmax, treino em mini-batches por 300 épocas, métricas no teste e inferência em quatro frutas novas. Dois trechos merecem atenção. O primeiro é o delta da saída, onde softmax e entropia cruzada se encontram:

```js
// Delta da saída para softmax + entropia cruzada: previsão - alvo.
const deltaSaida = probabilidades.map(
  (p, k) => p - (k === exemplo.rotulo ? 1 : 0),
);
```

O segundo é a normalização aplicada com as estatísticas congeladas do treino, inclusive na inferência — a mesma função serve para validação, teste e frutas novas, o que elimina uma classe inteira de divergências entre treino e produção.

A saída conta a história completa. O baseline fica em 33,3%. Na época 0, a perda de validação é 1,4061 e a acurácia, 15,6% — pior que o chute, como manda o acaso com pesos aleatórios. Em 50 épocas o modelo já acerta 97,8% da validação. Depois vem a parte instrutiva: a perda de treino segue caindo (0,0576 → 0,0294 até a época 300), mas a de validação atinge o mínimo por volta da época 150 (0,0526) e volta a subir levemente (0,0585). É o **overfitting** da Aula 3 em câmera lenta: o modelo continua decorando nuances do treino sem melhorar em dados novos. A acurácia de validação nem percebe — fica em 97,8% —, mas a perda percebe, porque ela enxerga a confiança, não só o acerto. Parar por volta da época 150 (**early stopping**) seria a decisão guiada pela validação.

No teste, consultado só no fim: **95,6% de acurácia**, contra 33,3% do baseline. A matriz de confusão mostra 15/15 maçãs e 15/15 limões corretos, e 2 laranjas previstas como maçã — exatamente a fronteira onde as nuvens se sobrepõem. Daí precisão de maçã de 88,2% (de 17 previstas, 15 eram maçã) e recall de laranja de 86,7% (de 15 laranjas, achamos 13). Na inferência, as três frutas típicas são classificadas com probabilidade arredondada em 100,0% — confiança excessiva que merece desconfiança, pois probabilidade de softmax não é garantia — e a fruta de fronteira (200 g, 7,8 cm, doçura 6,5) sai como maçã com 85,9% contra 14,0% de laranja: o modelo expressa a dúvida onde ela realmente existe.

## Mão na massa

1. Rode o exemplo e confira os números citados acima. Rode de novo: a saída é idêntica, byte a byte. Explique qual decisão de código garante isso.
2. Mude `EPOCAS` para `30`, `150` e `2000`. Em cada caso, anote perda de validação final e acurácia de teste. Onde o early stopping pararia, e o que acontece com a perda de validação em 2.000 épocas?
3. Comente a normalização (passe as features cruas para a rede) e rode. O que acontece com a velocidade de aprendizado e com o resultado? Relacione com as escalas das features.
4. Introduza leakage de propósito: calcule a normalização com todos os 300 exemplos em vez de só o treino. O resultado melhora? Por que esse "melhora" é uma mentira, mesmo pequeno aqui?
5. Desbalanceie o dataset: gere só 20 limões (`EXEMPLOS_POR_CLASSE` por classe exige um ajuste pequeno no código). Observe baseline, acurácia e o recall do limão. A acurácia continua contando a história toda?
6. Troque a seed de `criarGeradorAleatorio(42)` por 7 e 123. Os números mudam um pouco; as conclusões, não. O que isso diz sobre reportar métricas de um único split?

## Armadilhas e erros comuns

- **Vazamento de dados (leakage).** Estatísticas de normalização calculadas com todos os dados, duplicatas entre treino e teste, feature que só existe após o desfecho. Sintoma: métrica linda no teste, decepção em produção. Defesa: tudo que é aprendido dos dados nasce só do treino.
- **Usar o teste para decidir.** Cada consulta ao teste para escolher hiperparâmetro o transforma em validação e infla a estimativa final. Decida na validação; teste é uma vez, no fim.
- **Acurácia sem baseline.** 95% pode ser brilhante ou pior que chutar a classe majoritária. Nenhuma métrica se interpreta sozinha.
- **Esquecer o pré-processamento na inferência.** Modelo treinado com features normalizadas recebendo valores crus em produção erra em silêncio, sem exceção. Pré-processamento é parte do modelo.
- **Confundir probabilidade com certeza.** Softmax devolve 100,0% arredondado para fruta típica; fora da distribuição de treino, a confiança continua alta e o acerto, não.
- **Treino não determinístico sem perceber.** Sem seed fixa, cada execução dá um número; comparar experimentos vira comparar ruídos. Fixe seeds e registre hiperparâmetros.
- **Achar que dado sintético prova algo.** Ele valida o ciclo e o código. Desempenho no mundo exige dado do mundo.

## Boas práticas e trade-offs

**Comece pelo baseline e pelo modelo simples.** Antes da rede, saiba quanto o chute majoritário acerta; depois, suba a complexidade só enquanto a validação justificar. Modelo maior treina mais devagar, decora mais fácil e é mais difícil de depurar — capacidade se compra com dados e com necessidade demonstrada, não por padrão.

**Validação manda no relógio.** Treinar "até a perda de treino zerar" é receita de overfitting. A curva de validação diz quando parar (early stopping), se a learning rate está adequada e se mais dados ajudariam mais que mais épocas. Em compensação, validação pequena (nossas 45 frutas) é ruidosa: uma fruta vale 2,2 pontos percentuais de acurácia. Conjuntos maiores ou validação cruzada — rodar o ciclo em várias partições e tirar a média — reduzem esse ruído ao custo de mais computação; para projetos sérios, é o padrão.

**Determinismo versus realismo.** Seed fixa e dados sintéticos tornam o aprendizado reproduzível, mas escondem a bagunça real: rótulos errados, valores faltantes, distribuição que muda. Desconfie de conclusão que só exista no ambiente controlado. E **registre o experimento** — seed, split, hiperparâmetros, métricas: resultado irreproduzível não pode ser defendido nem melhorado.

## Resumo da aula

Você construiu um projeto de classificação completo em JavaScript puro: formulou o problema (três classes, três features), gerou 300 frutas sintéticas com seed fixa, separou treino, validação e teste de forma estratificada, normalizou com estatísticas só do treino, treinou uma rede 3 → 8 → 3 com softmax e entropia cruzada em mini-batches, e avaliou com baseline (33,3%), acurácia de teste (95,6%), matriz de confusão, precisão e recall — fechando com inferência em frutas novas usando o mesmo pré-processamento. No caminho, viu overfitting nascer na curva de validação, leakage como erro silencioso e probabilidade de softmax como confiança, não certeza. O treino é só uma etapa do ciclo; o trabalho de engenharia está em formular, separar, medir e não se enganar.

**Depois desta aula, você deve saber fazer:** montar o ciclo dados → treino → validação → teste → inferência sem pular etapas; estratificar um split e explicar o papel de cada conjunto; normalizar sem vazar informação; ler curvas de perda e decidir a parada; interpretar acurácia contra baseline e destrinchar erros com matriz de confusão, precisão e recall.

## Glossário

- **Feature:** número de entrada que descreve um exemplo (peso, diâmetro, doçura).
- **Rótulo:** a resposta certa de um exemplo de treino (a classe da fruta).
- **Classificação multiclasse:** prever uma entre três ou mais categorias exclusivas.
- **Dataset sintético:** dados gerados por código a partir de regras conhecidas.
- **Split estratificado:** divisão treino/validação/teste mantendo a proporção das classes em cada conjunto.
- **Data leakage:** informação da validação/teste ou do futuro vazando para o treino e inflando a avaliação.
- **Normalização (z-score):** subtrair a média e dividir pelo desvio-padrão de cada feature, usando estatísticas do treino.
- **Softmax:** função que transforma logits em probabilidades que somam 1.
- **Logits:** valores brutos da última camada, antes do softmax.
- **Entropia cruzada:** perda de classificação que pune probabilidade baixa na classe certa, sobretudo com confiança errada.
- **Mini-batch:** lote pequeno de exemplos por atualização de pesos (aqui, 32).
- **Baseline:** desempenho de uma estratégia ingênua, referência mínima para o modelo.
- **Matriz de confusão:** tabela classe real × classe prevista; a diagonal são os acertos.
- **Precisão:** dos previstos como X, a fração que era X.
- **Recall:** dos que eram X, a fração que o modelo encontrou.
- **Early stopping:** parar o treino quando a perda de validação para de melhorar.

## Perguntas e respostas

**1. Por que separar validação e teste, em vez de um conjunto só?**
Porque quem decide hiperparâmetros olhando para um conjunto o contamina: as escolhas se ajustam àqueles exemplos. A validação absorve esse desgaste durante o desenvolvimento; o teste, consultado uma vez no fim, estima o desempenho em dados novos sem esse otimismo.

**2. O que é data leakage e por que ele é tão perigoso?**
É informação da validação/teste ou do futuro entrando no treino — normalizar com todos os dados, duplicatas entre conjuntos, feature posterior ao desfecho. Perigoso porque não gera erro: gera métrica inflada e um modelo que falha em produção.

**3. Por que normalizar as features?**
Porque escalas diferentes fazem a feature de números maiores dominar somas e gradientes por acidente de unidade, não por importância. O z-score coloca todas em média 0 e desvio 1, e o aprendizado anda bem em todas as direções.

**4. Para que serve o softmax?**
Transformar os logits da última camada em probabilidades que somam 1, uma por classe. A classe prevista é a de maior probabilidade, e a distribuição inteira expressa a dúvida do modelo nos casos de fronteira.

**5. A perda de treino cai e a de validação sobe. O que está acontecendo?**
Overfitting: o modelo está decorando o treino em vez de generalizar. A resposta padrão é parar mais cedo (early stopping), reduzir a capacidade ou conseguir mais dados — e foi o que a curva do exemplo mostrou após a época 150.

**6. Acurácia de 95% é boa?**
Depende do baseline. Se chutar a classe majoritária já acerta 94%, o modelo agrega pouco; se o baseline é 33%, como aqui, 95,6% é um salto enorme. Métrica sem referência não significa nada.

**7. Precisão e recall: qual priorizar?**
A que corresponde ao erro mais caro no seu problema. Precisão protege contra falsos positivos (spam que apaga e-mail legítimo); recall protege contra falsos negativos (doença não detectada). A matriz de confusão mostra onde cada erro mora.

**8. Por que seed fixa e dados sintéticos nesta aula?**
Para reproduzibilidade: mesmo dataset, mesmo split, mesmo resultado em toda máquina, permitindo conferir números e comparar experimentos. O preço é realismo — dado sintético valida o ciclo, não o desempenho no mundo.

## Flashcards

1. **P:** Qual é a ordem do ciclo de um projeto de ML supervisionado? **R:** Problema → dados → split → normalização → treino → validação → teste → inferência.
2. **P:** Papel de cada conjunto do split? **R:** Treino ajusta pesos; validação guia decisões; teste estima o desempenho uma vez, no fim.
3. **P:** O que é split estratificado? **R:** Dividir mantendo a proporção das classes em treino, validação e teste.
4. **P:** O que é data leakage? **R:** Informação da validação/teste ou do futuro vazando para o treino e inflando a métrica.
5. **P:** De onde vêm média e desvio da normalização? **R:** Só do conjunto de treino, congelados para validação, teste e inferência.
6. **P:** Por que normalizar features? **R:** Escalas diferentes fariam a feature maior dominar gradientes por unidade, não por importância.
7. **P:** O que o softmax produz? **R:** Probabilidades por classe, entre 0 e 1, somando 1.
8. **P:** Qual perda usar em classificação multiclasse? **R:** Entropia cruzada, que pune confiança errada com severidade.
9. **P:** Delta da saída com softmax + entropia cruzada? **R:** Probabilidade prevista menos alvo (1 na classe certa, 0 nas outras).
10. **P:** Perda de validação subindo e a de treino caindo: diagnóstico? **R:** Overfitting; considere early stopping, menos capacidade ou mais dados.
11. **P:** Para que serve o baseline? **R:** Dizer quanto uma estratégia ingênua acerta; sem ele, acurácia não se interpreta.
12. **P:** Precisão versus recall? **R:** Precisão: dos previstos como X, quantos eram X. Recall: dos que eram X, quantos foram encontrados.
13. **P:** O que a diagonal da matriz de confusão mostra? **R:** Os acertos por classe; fora dela estão as confusões específicas.
14. **P:** Probabilidade de softmax de 100% significa certeza? **R:** Não: é confiança segundo o treino, sem garantia fora da distribuição conhecida.

## Exercícios

Os exercícios completos estão em `exercicios/modulo-01/aula-04-exercicios.md`, com gabarito separado em `exercicios/modulo-01/aula-04-gabarito.md`. Em resumo: mapear um problema real para classes e features; identificar vazamentos num fluxo dado; calcular z-scores e métricas à mão a partir de uma matriz de confusão; diagnosticar curvas de perda; e, no prático, variar épocas, normalização e balanceamento no exemplo e defender as decisões com números.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- Machine Learning Crash Course — Google for Developers: <https://developers.google.com/machine-learning/crash-course>
- TensorFlow.js — documentação oficial: <https://www.tensorflow.org/js>
- Transformers.js — documentação oficial (Hugging Face): <https://huggingface.co/docs/transformers.js>

## Próxima aula

Na **Aula 5 — ML na web em projetos reais**, o ciclo que você montou à mão encontra as bibliotecas e os modelos pré-treinados que rodam no browser: o que elas automatizam do que você fez aqui, o que continua sendo sua responsabilidade — dados, split, métricas, baseline — e como decidir, num projeto de verdade, entre treinar, reaproveitar um modelo pronto ou chamar uma API.


---

# Parte 5 de 11

# Módulo 1, Aula 5 — ML na web em projetos reais

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 5 — ML na web em projetos reais
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo
**Pré-requisitos:** Aula 3 — Machine Learning na web: tensores e redes neurais e Aula 4 (primeira IA do zero e o ciclo de treino); JavaScript básico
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


---

# Parte 6 de 11

# Módulo 1 — Aula 6: Prompts que funcionam: o básico bem feito

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 6 — Prompts que funcionam: o básico bem feito
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático e os exercícios
**Pré-requisitos:** Aula 2 — LLMs por dentro (tokens, janela de contexto e alucinação) e JavaScript básico
**Nível:** básico — é a introdução a prompts do curso; encadeamento de prompts e templates reutilizáveis são aprofundados no Módulo 2

Estamos na metade do Módulo 1. Você já sabe, pela Aula 2, que um LLM prevê o próximo token a partir do texto que recebeu, que tudo o que ele pode considerar precisa caber na janela de contexto e que ele pode alucinar com total confiança. Esta aula transforma esse mecanismo em prática: como escrever o texto de entrada — o **prompt** — para que a continuação mais provável seja justamente a resposta que você quer. Nada de truque secreto: prompt bom é especificação boa, a mesma habilidade de escrever uma issue clara ou uma assinatura de função bem pensada.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Decompor um prompt nas cinco partes da anatomia básica: contexto, tarefa, restrições, formato de saída e exemplos.
2. Reescrever um prompt fraco identificando qual parte está faltando ou ambígua.
3. Aplicar padrões prontos de prompt para codar, debugar, documentar e aprender.
4. Pedir raciocínio passo a passo e iterar sobre a resposta em vez de recomeçar do zero.
5. Verificar a saída antes de usá-la, tratando resposta de LLM como código de um colega rápido que precisa de revisão.

## Por que isso importa

Dois desenvolvedores usam o mesmo modelo, no mesmo dia, para a mesma tarefa. Um recebe uma função pronta, no estilo do projeto, com casos de borda tratados. O outro recebe código genérico, com uma dependência que o projeto não usa, e conclui que "IA não presta para programar". Na maioria das vezes, a diferença não está no modelo: está no que cada um colocou na janela de contexto. O primeiro especificou stack, arquivo, restrições e formato; o segundo digitou "faz uma função aí" e deixou o modelo adivinhar — e adivinhar, para um previsor de tokens, significa devolver a continuação mais comum nos dados de treino, não a certa para o seu projeto.

Prompt é, portanto, uma interface de programação: você programa em linguagem natural, com a desvantagem de que o "compilador" não reclama de ambiguidade — ele preenche as lacunas em silêncio. Aprender o básico bem feito rende em tudo que vem depois no curso: na IA no editor (Aula 7), nos agentes (Aula 11) e, em profundidade, nos prompts avançados do Módulo 2.

## Conceitos

### O que um prompt é, em termos do mecanismo

Prompt é todo o texto que entra na janela de contexto antes da geração: suas instruções, o código colado, o histórico da conversa e eventuais exemplos. Pela Aula 2, você sabe que o modelo não "entende sua intenção" por trás do texto; ele condiciona a distribuição do próximo token ao texto que está lá. Cada decisão que você **não** escreve vira uma decisão que o modelo toma pela média estatística. A regra prática que organiza esta aula inteira é: **decida no prompt tudo o que você não quer que o modelo adivinhe** — sem despejar texto irrelevante, porque contexto também custa tokens e dilui o pedido.

### A anatomia de um prompt: cinco partes

Um prompt bem feito, para tarefas de desenvolvimento, costuma ter até cinco partes. Nem toda tarefa precisa das cinco, mas saber qual está faltando é o que separa "tentar de novo torcendo" de corrigir o pedido.

**1. Contexto.** O cenário: stack e versões que você usa, arquivo ou trecho envolvido, o que já existe e não deve ser refeito, para quem é a resposta. Contexto é o que tira a resposta do genérico. "Projeto Node.js, JavaScript puro, já existe `src/validadores.js` com funções puras" muda completamente o código gerado. Cole o trecho relevante, não o repositório inteiro: contexto enxuto e pertinente vence despejo, como você viu ao estudar a janela de contexto.

**2. Tarefa.** O pedido, com verbo de ação e objeto preciso: "implemente", "corrija", "explique", "documente", "compare". Uma tarefa principal por prompt. Quando o pedido vira "faz X e também Y e aproveita e Z", a resposta costuma fazer tudo pela metade. Se há várias etapas, numere-as — ou quebre em prompts separados, conferindo cada resultado antes do próximo.

**3. Restrições.** O que **não** fazer e os limites do aceitável: sem dependências novas, sem mudar a API pública, manter compatibilidade, tratar entrada vazia, não inventar função que não existe na biblioteca. Restrição explícita é o antídoto mais barato contra a resposta "quase certa": a maioria das frustrações com código gerado é uma restrição que estava só na sua cabeça.

**4. Formato de saída.** A forma da resposta: só o código, código mais explicação curta, tabela comparativa, JSON com tais campos, lista de passos, diff em vez do arquivo inteiro. Quem define o formato é você; sem isso, o modelo escolhe o formato mais comum — geralmente texto longo com código no meio, difícil de colar, revisar ou processar. Formato também é ferramenta de verificação: pedir uma tabela de casos de teste ao lado da função obriga a resposta a se expor à conferência.

**5. Exemplos (few-shot básico).** Um a três exemplos de entrada → saída mostrando o padrão esperado: o estilo de commit do seu time, o formato de log, o comportamento da função nos casos que importam. Mostrar costuma funcionar melhor que descrever, porque o modelo é, no fundo, uma máquina de continuar padrões. Sem nenhum exemplo, fala-se em *zero-shot*; com alguns, *few-shot*. Aqui ficamos no básico: poucos exemplos, escolhidos para cobrir o caso típico e um caso de borda. Exemplos ruins ou contraditórios ensinam o padrão errado com a mesma eficiência — escolha-os como escolheria testes.

Repare que nenhuma parte é "frase mágica". Papéis teatrais ("aja como um gênio...") sem contexto, tarefa e restrição não substituem especificação. Se um trecho do prompt não muda nenhuma decisão do modelo, ele é ruído ocupando tokens.

### Pedir passo a passo

Para tarefas com raciocínio — diagnosticar um bug, comparar abordagens, planejar uma refatoração — pedir que o modelo desenvolva o raciocínio em passos antes da conclusão tende a melhorar o resultado: cada token gerado entra no contexto e condiciona os seguintes, então "pensar em voz alta" dá ao modelo mais computação sequencial para chegar à resposta. Na prática: "antes de propor a correção, liste as hipóteses prováveis e o que observaria em cada uma; depois conclua". O custo é uma resposta mais longa e mais lenta; para tarefa mecânica (converter formato, gerar boilerplate), passo a passo é desperdício — peça direto. E atenção: raciocínio exibido convincente não é prova de correção; ele também é texto gerado. Serve para você auditar o caminho, não para dispensar a verificação.

### Iterar em vez de recomeçar

Raramente o primeiro prompt acerta tudo, e isso é normal: escrever prompt é um ciclo, não um tiro único. A resposta mostra o que o modelo entendeu; você corrige **a parte que faltou** — adiciona a restrição esquecida, cola o erro real, pede só o trecho alterado — e segue na mesma conversa, aproveitando o contexto já construído. Recomeçar do zero a cada tentativa joga fora esse contexto e repete os mesmos desvios. Iterar bem é dar retorno específico: "a função está certa, mas você usou uma dependência que não temos; reescreva só com a biblioteca padrão" vale mais que "não gostei, faz de novo". Se a conversa degrada — o modelo insiste num caminho errado ou o contexto enche de tentativas falhas — aí sim abra uma conversa nova, já incorporando ao prompt inicial tudo o que aprendeu nas tentativas.

```mermaid
flowchart LR
    A[Montar o prompt<br/>contexto · tarefa · restrições<br/>formato · exemplos] --> B[Resposta do modelo]
    B --> C{Verificar<br/>roda? testa?<br/>confere com a fonte?}
    C -->|não: faltou ou sobrou algo| D[Refinar uma parte<br/>do prompt ou da resposta]
    D --> B
    C -->|sim| E[Usar — e guardar<br/>o prompt que funcionou]
```

### Verificar a saída: nunca confiar cegamente

Pela Aula 2, alucinação não é defeito raro: é consequência do mecanismo. Código gerado pode chamar função inexistente, usar opção de configuração inventada ou tratar mal justamente o caso de borda que você não testou. A postura profissional é a mesma que você teria com um pull request de um colega muito rápido e muito confiante: revisar, rodar, testar. Concretamente: execute o código; rode os testes existentes e escreva os que faltam para o comportamento novo; confira nomes de API e opções na documentação oficial, não na memória do modelo; desconfie de números, datas e citações sem fonte. Pedir ao próprio modelo "revise sua resposta procurando erros" ajuda a pegar deslizes, mas não substitui execução nem fonte — quem alucinou pode alucinar a revisão também. O nível de verificação é proporcional ao risco: um script descartável pede pouco; código que vai para produção ou decisão que envolve dinheiro e segurança pede revisão completa.

### Quatro padrões prontos para o dia a dia

Os padrões abaixo são esqueletos para adaptar, não textos para copiar cegamente. Em cada um, repare onde estão contexto, tarefa, restrições, formato e exemplos.

**Codar.** Antes: `faz uma função de validar cpf`. Depois:

```text
Contexto: Node.js, JavaScript puro (ES modules), sem framework.
Já existe src/validadores.js com funções puras exportadas.
Tarefa: implemente validarCpf(cpf), retornando true só para CPFs
com dígitos verificadores válidos.
Restrições: sem dependências novas; aceite com ou sem pontuação;
rejeite sequências repetidas (111.111.111-11).
Formato: só o código da função e, abaixo, os casos de teste.
Exemplos: validarCpf("529.982.247-25") → true; ("123") → false.
```

**Debugar.** Antes: `meu código não funciona, arruma aí` (sem código, sem erro). Depois: cole o trecho mínimo que reproduz o problema, a mensagem de erro completa, o comportamento esperado e o observado, e peça hipóteses antes da correção:

```text
Contexto: [trecho mínimo]. Erro: TypeError: cannot read properties
of undefined (reading 'map'), na linha do retorno da lista.
Esperado: lista vazia quando não há itens. Observado: exceção.
Tarefa: liste as hipóteses prováveis em ordem, diga como confirmar
cada uma e só então proponha a menor correção possível.
Restrições: não reescreva o componente inteiro; não use optional
chaining para esconder o problema sem explicar a causa.
```

O detalhe que mais ajuda no debug é o que você já tentou e o que mudou recentemente — sem isso, o modelo sugere o óbvio que você já descartou.

**Documentar.** Antes: `documenta essa função`. Depois, defina público, formato e o que não inventar:

```text
Contexto: [função colada]. Quem lê é dev novo no time.
Tarefa: escreva o comentário JSDoc e um parágrafo de README.
Restrições: documente só o comportamento que está no código;
se algo estiver ambíguo, liste como pergunta em vez de inventar.
Formato: JSDoc primeiro, parágrafo depois, sem repetir o óbvio.
```

A restrição "não invente; pergunte" é essencial: sem ela, o modelo preenche lacunas de comportamento com plausibilidade — documentação errada com cara de certa.

**Aprender mais rápido.** Antes: `explica closures`. Depois, calibre nível, ancora no que você já sabe e peça verificação do seu entendimento:

```text
Contexto: programo JavaScript há 2 anos, mas nunca usei closures
de propósito. Tarefa: explique closures com um exemplo mínimo,
depois um exemplo de uso real (contador privado) e um erro comum.
Formato: explicação curta por etapa; ao final, faça-me 3 perguntas
para eu responder e você corrigir na próxima mensagem.
```

O truque aqui é fechar o ciclo: em vez de só receber texto, você responde e é corrigido — e pode pedir o mesmo conceito em outro nível ("agora como se eu já soubesse escopo léxico") conforme avança. O mesmo padrão serve para estudar uma biblioteca nova, desde que você confira a API na documentação oficial: explicação boa com método inventado é armadilha clássica.

## Exemplo prático comentado

O exemplo executável está em `exemplos/modulo-01/aula-06/construtor-prompts.mjs` (Node.js, sem dependências). Ele não chama nenhum modelo: implementa a anatomia da aula como código. A função `montarPrompt(partes)` recebe um objeto com `contexto`, `tarefa`, `restricoes`, `formato` e `exemplos` e devolve o texto final com seções rotuladas; `validarPrompt(partes)` roda um checklist de nove regras — contexto presente, tarefa com verbo de ação, uma tarefa principal, restrições, formato, exemplo, sem placeholders esquecidos, pedido de verificação e tamanho sob controle — e devolve nota e dicas acionáveis para cada item que falta.

Rodando o arquivo, o prompt fraco ("faz uma função de validar cpf aí e também um formulário") passa em apenas 2 dos 9 itens, nota 22/100; o prompt bem feito do padrão "codar" passa nos 9, nota 100/100. A leitura importante: a nota não mede beleza do texto, mede quantas decisões você tomou antes de pedir, em vez de deixar o modelo adivinhar. Checklist nenhum garante resposta certa — ele garante que o pedido está especificado; a verificação da saída continua sendo sua.

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-06/construtor-prompts.mjs` e confira as notas 22/100 e 100/100 e as dicas de cada item reprovado.
2. Edite o objeto `promptFraco` adicionando uma parte por vez (primeiro contexto, depois restrições...) e rode de novo: veja a nota subir item a item e o texto montado ganhar seções.
3. Pegue um prompt real que você usou esta semana, decomponha-o nas cinco partes num objeto novo e valide. Qual parte faltava?
4. Leve o prompt reescrito ao assistente que você usa e compare a resposta com a que você tinha obtido. Registre a diferença em uma frase.
5. Quebre o validador de propósito: deixe um `{{nome}}` esquecido no contexto e veja qual regra acusa.

## Armadilhas e erros comuns

- **Pedido vago, expectativa precisa.** "Melhora esse código" sem dizer o critério (performance? legibilidade? sem mudar comportamento?) devolve a melhoria média dos dados de treino, não a sua.
- **Despejar contexto.** Colar arquivos inteiros "por garantia" custa tokens, dilui o pedido e aumenta a chance de o modelo se apoiar no trecho errado. Cole o mínimo relevante e diga onde ele se encaixa.
- **Empilhar tarefas.** Cinco pedidos num prompt só produzem cinco respostas medianas. Uma tarefa principal; o resto vira iteração ou prompt seguinte.
- **Confiar porque "parece certo".** Fluência não é veracidade (Aula 2). Código que compila pode estar logicamente errado; API citada com confiança pode não existir. Rode, teste, confira na fonte.
- **Colar segredo no prompt.** Chaves, senhas, dados pessoais e código sigiloso enviados a um serviço externo saem do seu controle. Anonimize o trecho antes de colar; o prompt não precisa do valor real para a tarefa fazer sentido.
- **Recomeçar do zero a cada erro.** Você perde o contexto e repete o desvio. Corrija a parte que faltou na mesma conversa; conversa nova só quando ela degradou — levando o aprendizado para o prompt inicial.

## Boas práticas e trade-offs

Especifique o que muda a resposta e corte o resto: cada parte da anatomia tem custo em tokens e em seu tempo de escrita, então prompt de tarefa descartável pode ser curto, e prompt de tarefa que vai se repetir merece capricho — e ser guardado para reuso (no Módulo 2, isso vira template). Exemplos few-shot valem quando há um padrão seu a seguir; para tarefa padrão de mercado, contexto e restrições costumam bastar. Passo a passo vale para raciocínio e diagnóstico; para transformação mecânica, só encarece. Formato rígido (JSON, tabela) vale quando a saída será processada ou comparada; para exploração, formato livre rende mais. Em todos os casos, a verificação é inegociável e proporcional ao risco: quanto maior o impacto do erro, mais a resposta é tratada como rascunho até provar o contrário.

## Resumo da aula

Prompt é especificação em linguagem natural para um previsor de tokens: o que você não decide, o modelo adivinha pela média. A anatomia básica tem cinco partes — contexto, tarefa com verbo de ação, restrições, formato de saída e exemplos few-shot quando há padrão a mostrar. Para raciocínio, peça passo a passo; para o resto, peça direto. Trabalhe em ciclo: monte, receba, verifique executando e conferindo fontes, refine a parte que faltou e itere na mesma conversa. Os quatro padrões do dia a dia — codar, debugar, documentar e aprender — são a mesma anatomia com ênfases diferentes. Encadeamento de prompts e templates reutilizáveis ficam para o Módulo 2; aqui, o básico bem feito já muda o resultado.

**Depois desta aula, você deve saber fazer:** decompor e reescrever um prompt fraco nomeando a parte que falta; montar prompts de codar, debugar, documentar e aprender a partir dos padrões; e verificar qualquer saída antes de usá-la.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Prompt | Texto de entrada que condiciona a geração: instruções, contexto, exemplos e histórico. |
| Contexto (no prompt) | Cenário fornecido ao modelo: stack, trecho envolvido, o que já existe. |
| Restrições | Limites explícitos do aceitável: o que não fazer, o que preservar. |
| Formato de saída | Forma exigida da resposta: só código, tabela, JSON, lista de passos etc. |
| Zero-shot | Pedir sem nenhum exemplo de entrada → saída. |
| Few-shot | Mostrar poucos exemplos de entrada → saída para fixar o padrão esperado. |
| Passo a passo | Pedir o raciocínio desenvolvido em etapas antes da conclusão. |
| Iteração | Refinar prompt e resposta em ciclos, corrigindo a parte que faltou. |
| Verificação | Conferir a saída executando, testando e checando fontes oficiais. |

## Perguntas e respostas

**1. Prompt bom é questão de frase mágica ou de "engenharia" secreta?**
Não. É especificação: contexto, tarefa, restrições, formato e exemplos. O modelo preenche em silêncio o que você não decidiu; prompt bom é decidir antes o que importa.

**2. Preciso das cinco partes em todo prompt?**
Não. Tarefa simples e descartável pode viver de tarefa e formato. As cinco partes são um checklist de diagnóstico: quando a resposta vem errada, quase sempre uma delas faltou ou estava ambígua.

**3. Quando exemplos few-shot valem o esforço?**
Quando a saída segue um padrão seu — estilo, formato, comportamento em casos de borda — que é mais fácil mostrar que descrever. Um a três exemplos, cobrindo o caso típico e um de borda, costumam bastar no básico.

**4. Pedir passo a passo sempre melhora a resposta?**
Não. Ajuda em raciocínio e diagnóstico, porque o texto gerado condiciona os tokens seguintes. Em tarefa mecânica, só alonga e encarece. E raciocínio convincente não dispensa verificação.

**5. A resposta veio errada. Recomeço do zero?**
Em geral, não: corrija na mesma conversa a parte que faltou, com retorno específico. Conversa nova só quando o contexto degradou — e aí o prompt inicial já nasce com o que você aprendeu.

**6. Como verifico código gerado?**
Execute, rode os testes existentes, escreva testes para o comportamento novo e confira APIs na documentação oficial. Trate a saída como pull request de colega rápido e confiante: revisão proporcional ao risco.

**7. Colar mais contexto sempre ajuda?**
Não. Contexto irrelevante custa tokens, dilui o pedido e pode ancorar o modelo no trecho errado. Cole o mínimo relevante e diga onde ele se encaixa — e nunca cole segredos ou dados pessoais.

**8. O que fica para o Módulo 2?**
O avançado: encadear prompts em etapas, templates reutilizáveis com variáveis e consistência/custo em uso via API. Esta aula é o básico que esses temas pressupõem.

## Flashcards

| Frente | Verso |
|--------|-------|
| Quais são as cinco partes da anatomia do prompt? | Contexto, tarefa, restrições, formato de saída e exemplos. |
| O que acontece com o que você não especifica? | O modelo adivinha pela média dos dados de treino. |
| Zero-shot vs. few-shot? | Sem exemplos vs. com poucos exemplos de entrada → saída. |
| Quando pedir passo a passo? | Em raciocínio e diagnóstico; em tarefa mecânica, peça direto. |
| Resposta errada: recomeçar ou iterar? | Iterar corrigindo a parte que faltou; recomeçar só se o contexto degradou. |
| Como verificar código gerado? | Executar, testar e conferir APIs na documentação oficial. |
| Por que não despejar contexto? | Custa tokens, dilui o pedido e ancora no trecho errado. |
| O que nunca colar num prompt externo? | Segredos, senhas e dados pessoais — anonimize antes. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-06-exercicios.md` (gabarito em `exercicios/modulo-01/aula-06-gabarito.md`). Em resumo: reescrever prompts fracos nomeando a parte que falta, montar prompts dos quatro padrões para cenários dados, diagnosticar respostas problemáticas e validar seus prompts com o exemplo executável.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- [Guia de engenharia de prompts da OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering) — estratégias oficiais de escrita de instruções, exemplos e decomposição de tarefas.
- [Boas práticas de prompting na documentação da Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — clareza, exemplos e estruturação de prompts, na fonte do fornecedor.
- [Documentação do Gemini (Google)](https://ai.google.dev/gemini-api/docs) — padrões de instrução e exemplos na documentação oficial.

## Próxima aula

Na Aula 7 — IA no editor: acelerando o trabalho de dev — esses prompts saem da janela de conversa e entram no seu editor de código, com regras de projeto e fluxo de trabalho assistido. A anatomia que você aprendeu aqui continua valendo: o editor só muda onde o contexto é montado.


---

# Parte 7 de 11

# Módulo 1, Aula 7 — IA no editor: acelerando o trabalho de dev

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 7 — IA no editor: acelerando o trabalho de dev
**Duração estimada:** 35–50 minutos de leitura e estudo, mais a prática
**Pré-requisitos:** Aula 6 (Prompts que funcionam: o básico bem feito) e experiência programando em um editor de código; JavaScript básico para o exemplo
**Nível:** iniciante em IA aplicada, intermediário em programação

Na Aula 6 você aprendeu a pedir bem: dar contexto, delimitar a tarefa e especificar a resposta. Nesta aula esse prompt entra onde o trabalho acontece — o editor — completando trechos, respondendo sobre o projeto, editando vários arquivos e rodando comandos. O objetivo é usar IA no editor com critério: escolher o modo de interação, dar contexto sem vazar segredo, escrever regras que a IA segue e revisar e testar tudo o que ela gera. Ferramentas mudam rápido; critérios e fluxo de revisão, não.

## Objetivos de aprendizagem

Ao terminar esta aula, você deve ser capaz de:

1. Diferenciar os três modos de IA no editor — autocomplete, chat e agente — e escolher o modo certo para cada tarefa.
2. Explicar o que é o contexto do codebase, como a ferramenta o monta e por que contexto errado gera código errado com aparência de certo.
3. Comparar editores e assistentes de IA por critérios verificáveis, sem depender de propaganda, preço ou recurso da moda.
4. Escrever um arquivo de regras de projeto para IA que seja curto, específico e verificável.
5. Aplicar um fluxo de revisão e teste ao código gerado, tratando a saída da IA como código de um colega júnior muito rápido e muito confiante.
6. Explicar vibe coding: onde funciona, onde quebra e que dívida e riscos deixa.

## Por que isso importa

Programar envolve muito trabalho mecânico ao redor do intelectual: lembrar a assinatura de uma API, escrever código repetitivo, caçar onde uma função é usada, montar um teste parecido com os outros. Um LLM dentro do editor ataca exatamente essa camada: viu muito código, escreve rápido e não se cansa da enésima variação de um CRUD. O gargalo muda: digitar deixa de ser o limite; decidir, revisar e testar passam a ser.

O problema é que a fluência que acelera também engana. Código gerado costuma *parecer* certo — nomes plausíveis, estrutura limpa, comentários convincentes — mas o modelo não executou nada, não conhece suas regras de negócio além do que você contou e pode inventar uma função, ignorar um caso de borda ou reproduzir um padrão inseguro. Aceitar sem revisar não é ganhar velocidade: é trocar tempo de escrita por depuração futura, com juros. E se você colar no prompt uma chave de API ou dado de cliente, o vazamento já aconteceu: não há "desfazer" para informação enviada a um serviço externo.

Por isso esta aula não é um tour de ferramenta. Nomes, telas, planos e recursos mudam a cada poucos meses `[VERIFICAR: estado atual de cada ferramenta citada]`. O que permanece é o método: escolher o modo de interação, controlar o contexto, registrar as regras do projeto, revisar o diff, rodar os testes e saber quando *não* delegar.

## Conceitos

### Três modos de interação: autocomplete, chat e agente

Quase toda ferramenta de IA para programar oferece, com nomes variados, três modos de interação. A diferença entre eles é a decisão mais importante do dia a dia, porque cada modo delega uma quantidade diferente de autonomia — e exige uma quantidade diferente de revisão.

O **autocomplete** (sugestão inline ou *ghost text*) é o modo mais discreto: enquanto você digita, a IA sugere a continuação do trecho — o resto da linha, o corpo da função, o próximo item da lista — e você aceita com uma tecla ou ignora continuando a digitar. O contexto é local: o arquivo aberto, os trechos vizinhos e, dependendo da ferramenta, arquivos relacionados `[VERIFICAR]`. Brilha em código previsível a partir do entorno — repetir um padrão, preencher uma estrutura, o caso seguinte de um `switch`. O risco é pequeno, mas existe: aceitar no piloto automático um sinal trocado é um clássico.

O **chat no editor** é a conversa dentro do ambiente de desenvolvimento: você pede explicação de um trecho, uma refatoração ou cola um erro, e a IA responde e, em muitas ferramentas, propõe edições que você aplica ou descarta `[VERIFICAR]`. A diferença para um chat genérico é o contexto: a ferramenta pode incluir o arquivo aberto, a seleção e trechos do projeto — ou os que você indicar. É o modo do "me explica" e do "reescreve tratando o erro", com o controle ainda seu.

O **agente no editor** é o modo de maior autonomia: você descreve uma tarefa ("adiciona paginação nessa listagem, seguindo o padrão das outras telas") e a IA planeja, lê arquivos, edita vários deles, roda comandos e testes e itera sobre os erros, para você aprovar ou interromper. É o que mais acelera tarefas delimitadas em vários arquivos — e o que mais pode sair do trilho: editar o que não devia, enfraquecer um teste para "passar", resolver o sintoma em vez da causa. Agentes são aprofundados no Módulo 4; aqui vale o limite: maior autonomia, menor passo, revisão mais rigorosa.

Regra prática de escolha: sabe exatamente o que escrever e só falta digitar, autocomplete. Precisa entender, decidir ou transformar um trecho delimitado, chat. Tarefa mecânica, em vários arquivos, com critério claro de pronto (testes passando, padrão existente para imitar), agente — com o diff revisado arquivo a arquivo antes do commit.

```mermaid
flowchart LR
    A["Autocomplete<br/>sugere enquanto você digita"] --> B["Chat<br/>pergunta, explica, propõe edição"]
    B --> C["Agente<br/>planeja, edita, roda comandos"]
    A -.->|"autonomia e revisão necessárias crescem"| C
```

### O contexto do codebase: o que a IA sabe do seu projeto

Um LLM, sozinho, não sabe nada do seu projeto: ele conhece o que foi enviado na conversa. No editor, a ferramenta monta esse envio por você — e essa montagem é o **contexto do codebase**: os trechos do repositório (arquivos abertos, seleção, símbolos relacionados, busca interna, regras do projeto) que acompanham o pedido para o modelo responder "dentro" do projeto. Como cada ferramenta seleciona ou indexa esses trechos é detalhe que muda com o tempo `[VERIFICAR]`; o conceito é outro: **a qualidade da resposta é limitada pela qualidade do contexto**.

Daí os dois erros simétricos do começo. Contexto de menos: pedir "corrige esse bug" sem o erro, a função e quem a chama faz a IA preencher as lacunas com o padrão mais comum que conhece, que pode não ser o seu — inclusive inventando função que não existe. Contexto demais ou errado: despejar o projeto inteiro, ou deixar a ferramenta puxar um arquivo antigo e parecido, faz o modelo imitar o padrão errado com total confiança. Contexto também custa janela e pode afetar limites e preço `[VERIFICAR]`. E tudo o que entra nele sai da sua máquina para algum serviço, salvo configurações locais específicas `[VERIFICAR]`: segredo, dado pessoal ou código não autorizado não pode entrar.

Controlar contexto é decisivo: indique os arquivos relevantes, abra o arquivo certo antes de perguntar, cole o erro completo e desconfie de citação a algo que não existe no projeto. Se a IA inventou, corrija o contexto antes de repetir o pedido.

### Editores com IA: panorama e critérios de comparação

O mercado se organiza, de forma simplificada, em dois arquétipos. De um lado, o **editor generalista com assistente**: você mantém o editor que já usa — o exemplo mais comum é o VS Code — e adiciona um assistente como extensão ou recurso integrado `[VERIFICAR: recursos atuais]`. A vantagem é não trocar de ambiente; a desvantagem pode ser uma integração menos profunda. Do outro, o **editor orientado a IA**: produtos como Cursor e Windsurf colocam a conversa, a edição em vários arquivos e o contexto do projeto no centro da experiência `[VERIFICAR: posicionamento e recursos atuais]`. A vantagem tende a ser a fluidez desse fluxo; o custo é adotar um editor novo, com seu ecossistema e seu ritmo de mudança.

Repare no que esta aula *não* faz: não declara vencedor nem lista preços, planos, modelos ou recursos exclusivos. Isso muda rápido demais para um texto de curso. A pergunta certa é "qual atende aos critérios do meu trabalho, verificados hoje, na fonte oficial?":

- **Contexto e controle:** você indica arquivos, vê o que foi enviado e exclui pastas sensíveis? `[VERIFICAR]`
- **Privacidade e governança:** para onde o código vai, é retido, é usado para treino, há não retenção ou modelo local? A empresa permite? `[VERIFICAR]`
- **Modos e autonomia:** autocomplete, chat e agente no grau que você precisa, com aprovação antes de editar e rodar comandos? `[VERIFICAR]`
- **Integração:** terminal, testes, Git, depurador e a stack do seu projeto funcionam bem? `[VERIFICAR]`
- **Regras de projeto:** a ferramenta lê um arquivo de instruções do repositório e o respeita? `[VERIFICAR]`
- **Custo e limites:** preço e o que acontece quando o limite acaba, na página oficial no dia da decisão `[VERIFICAR]`.
- **Saída fácil (lock-in):** o que você perde ao trocar? Regras no repositório viajam; configuração proprietária, nem sempre.

Teste honesto vale mais que comparativo: mesma tarefa real e pequena nas candidatas, medindo tempo até o código revisado e testado — não até o primeiro gerado.

### Regras de projeto para IA: o arquivo de instruções

Se o contexto é o que a IA sabe *desta vez*, as **regras de projeto** são o que ela deve saber *sempre*: um arquivo de texto no repositório, lido pela ferramenta a cada interação, com o que um colega novo precisaria aprender — stack, estilo, como rodar testes, padrões de arquitetura, o que nunca fazer. Nome e formato exatos variam por ferramenta `[VERIFICAR]`; o conceito é um só, e o arquivo é em grande parte reaproveitável entre ferramentas. Este repositório do curso tem um arquivo assim governando como agentes produzem as aulas: mesmo mecanismo, aplicado a texto.

Regra boa tem três propriedades. É **específica**: "use `fetch` com `AbortController` e timeout de 5 s nas chamadas externas" orienta; "escreva código limpo" não, porque o modelo já acha que escreve código limpo. É **verificável**: dá para olhar o resultado e dizer se cumpriu. E é **curta**: é contexto permanente, consome janela em toda interação e, virando manual de cem páginas, dilui o essencial. Comece com uma página — contexto em três linhas, stack, comandos, convenções que mais geram retrabalho e proibições — e cresça só quando um erro se repetir: regra nova nasce de erro real, não de imaginação preventiva.

Dois cuidados: regra não é garantia — o modelo pode ignorá-la, e o crítico precisa também de lint, teste e revisão. E o arquivo, revisado em pull request, **nunca contém segredo**: tudo nele é, por desenho, enviado à ferramenta.

### O fluxo que funciona: pedir, revisar, testar

O fluxo profissional tem cinco passos. **Delimite**: uma tarefa por pedido, com critério de pronto. **Contextualize**: arquivos certos, erro completo, regras no lugar. **Gere em passo pequeno**: três edições revisáveis valem mais que uma gigante; se o diff não cabe na sua cabeça, está grande demais para aprovar. **Revise o diff inteiro**, linha a linha, como o pull request de um colega: o que mudou, o que mudou *sem você pedir*, que caso de borda ficou de fora, que dependência nova apareceu. **Teste**: suíte, lint e typecheck — e, se a IA escreveu os testes, leia as asserções, porque teste que não pode falhar não prova nada.

A IA acelera a escrita; decisões e verificação continuam suas, como um par experiente com um júnior velocíssimo. Sinal de alerta: se não consegue explicar o que o código aceito faz e por que está certo, você não revisou — só aprovou. Volte um passo e reduza a mudança.

### Vibe coding: onde funciona e onde quebra

**Vibe coding** é o nome popularizado para programar guiando a IA por descrições de alto nível e aceitando o resultado pelo comportamento aparente — "funcionou, segue" — sem ler o código gerado em detalhe. O fenômeno ficou visível com relatos de produtos pequenos, inclusive micro-SaaS, construídos rapidamente por pessoas sozinhas ou times mínimos `[VERIFICAR: relatos e números atuais — esta aula não os afirma]`. Como fenômeno, é instrutivo: o custo da primeira versão despencou. Como método profissional, tem fronteira clara.

Ele funciona onde o custo do erro é baixo e o feedback é imediato: protótipo descartável, script pessoal, página interna, exploração de biblioteca nova. Aí "funciona na minha frente" é critério suficiente, porque ninguém depende daquilo e jogar fora é barato. Ele quebra onde o erro custa caro ou aparece tarde: autenticação, pagamento, dados de clientes, regra de negócio com exceção, concorrência, segurança. O código que "parece funcionar" esconde exatamente os casos que importam — e, como ninguém leu, ninguém sabe onde estão as minas. O sintoma clássico é o projeto que anda rápido por semanas e depois trava: cada pedido quebra algo antigo e nem a IA nem o humano entendem o código acumulado. Isso é **dívida técnica**: velocidade emprestada do futuro, com juros em retrabalho.

Use a velocidade, não terceirize o entendimento: protótipo descartável pode ir no modo vibe; o que vai para produção passa pelo fluxo completo, tenha nascido como nasceu. E desconfie de relato que não conta a manutenção — a primeira versão é a parte barateada; manter e proteger continua sendo o trabalho.

## Exemplo prático comentado

O exemplo não é um programa gerado por IA, e sim a peça que torna a geração mais confiável: um arquivo de regras de projeto comentado, mais um validador em Node.js sem dependências que o lê, confere a estrutura e resume as regras. Ele mora em `exemplos/modulo-01/aula-07/`: `regras-ia-exemplo.md` (modelo comentado para adaptar), `validar-regras.mjs` (validador) e `README.md` (como rodar).

O arquivo segue a receita da aula: contexto em poucas linhas, stack, comandos, convenções específicas e proibições — incluindo nunca incluir segredo. Os comentários em HTML explicam o porquê de cada seção e são ignorados pelo validador. O trecho essencial mostra as três conferências que importam:

```js
// 1) Seções obrigatórias: sem elas, a IA não sabe testar nem o que evitar.
for (const secao of SECOES_OBRIGATORIAS) {
  if (!secoes.has(secao)) erros.push(`Seção obrigatória ausente: "## ${secao}"`);
}

// 2) Regra vaga não orienta: sinaliza termos que não são verificáveis.
if (/\b(código limpo|boas práticas|seja cuidadoso)\b/i.test(regra)) {
  avisos.push(`Regra vaga (não verificável): "${regra}"`);
}

// 3) Segredo nunca entra: padrão de chave/senha/token reprova o arquivo.
if (/(api[_-]?key|senha|password|token|secret)\s*[:=]\s*\S+/i.test(linha)) {
  erros.push(`Possível segredo na linha ${numero}: remova antes de usar.`);
}
```

O validador é propositalmente simples (regex e contagem, sem parser de Markdown): separa **erro** (estrutura quebrada, possível segredo — reprova, saída 1) de **aviso** (regra vaga ou longa) e resume as regras por seção.

Código completo: `exemplos/modulo-01/aula-07/` (como rodar está no README da pasta).

## Mão na massa

1. Rode o validador no exemplo: `node exemplos/modulo-01/aula-07/validar-regras.mjs`. Esperado: resumo por seção, nenhum erro, saída 0.
2. Copie `regras-ia-exemplo.md` para um projeto seu e reescreva cada seção com as convenções reais dele. Valide apontando para o seu arquivo: `node validar-regras.mjs caminho/do/arquivo.md`. Esperado: estrutura aprovada; avisos apontam regras a tornar específicas.
3. Quebre de propósito numa cópia: apague a seção de segurança, adicione "escreva código limpo" e uma linha falsa com cara de segredo (valor inventado, nunca real). Esperado: erro para seção ausente e possível segredo, aviso para a regra vaga, saída 1. Desfaça.
4. Instale o arquivo no seu editor, no nome/formato que a ferramenta espera `[VERIFICAR na documentação oficial]`, e peça em modo chat uma função seguindo uma convenção das regras. Esperado: a convenção respeitada sem você repeti-la — conferida no diff, não na promessa.
5. Repita tarefa parecida em modo agente, se houver, com critério de pronto e aprovação manual `[VERIFICAR]`. Revise o diff, rode os testes e anote o que as regras acertaram, o que foi ignorado e que regra nova o erro justifica. Esperado: no máximo uma ou duas regras novas, de erro real.

## Armadilhas e erros comuns

- **Colar segredo no prompt ou no contexto:** chave, senha, token, `.env` ou dado de cliente enviado à ferramenta não volta. Mostre a *forma* da configuração com valores falsos; se um segredo real já foi colado, trate como vazado: revogue e gere outro.
- **Aceitar o diff sem ler:** o código gerado parece certo, e é aí que mora o erro caro. Se não consegue explicar o que aceitou, reduza o passo até caber na sua leitura.
- **Tarefa grande demais de uma vez:** "refatora o módulo inteiro" mistura dez decisões numa aprovação só. Delimite, gere em passos pequenos, teste entre eles.
- **Contexto errado, resposta confiante:** arquivo antigo parecido ou erro resumido de memória faz a IA imitar o padrão errado. Corrija o contexto antes de repetir o pedido.
- **Confiar no teste que a própria IA escreveu:** asserção fraca passa sempre e não prova nada. Leia as asserções; no caso crítico, escreva você o teste.
- **Vibe coding em produção e ferramenta por demonstração:** protótipo descartável pode ir no "funcionou, segue"; autenticação, pagamento e dado de cliente, não. E adote ferramenta por critério verificado e tarefa real, não por recurso da moda.

## Boas práticas e trade-offs

Trate a saída da IA como código de um colega júnior muito rápido: útil, revisável e sem autoridade. Isso custa minutos de leitura por tarefa e economiza horas de depuração — troca boa quase sempre, exceto em código descartável de verdade. Invista no arquivo de regras como em documentação de onboarding: uma página bem escrita paga dividendos em toda interação, mas exige manutenção, porque regra desatualizada é seguida com confiança. Revise-a no mesmo pull request em que a stack ou as convenções mudarem.

Nos trade-offs de ferramenta não há resposta única. Editor generalista com assistente preserva seu ambiente, ao custo de integração possivelmente menos profunda; editor orientado a IA tende ao fluxo mais fluido, ao custo de trocar de ambiente `[VERIFICAR: estado atual de cada opção]`. Autonomia de agente acelera o mecânico, ao custo de revisão mais pesada — aprovação manual e passo pequeno são o que a torna utilizável. Contexto generoso ajuda até certo ponto e depois atrapalha, além de expor mais código; contexto enxuto e certo vence. E privacidade tem preço: configurações restritivas ou modelo local podem limitar recursos `[VERIFICAR]`, mas são a única opção quando a política da empresa ou a natureza do código exige — decisão anterior ao primeiro arquivo colado, não posterior.

## Resumo da aula

IA no editor aparece em três modos — autocomplete, chat e agente — com autonomia e revisão crescentes. A resposta é limitada pelo contexto do codebase: de menos faz inventar, errado faz imitar o padrão errado, e tudo nele sai da sua máquina. Editores generalistas com assistente e editores orientados a IA se comparam por critérios verificáveis na fonte oficial, nunca por demonstração. Regras de projeto funcionam quando específicas, verificáveis e curtas, sem segredo. O fluxo é delimitar, contextualizar, gerar em passo pequeno, revisar o diff e testar. Vibe coding serve para descartável; em produção vira dívida técnica e risco de segurança.

**Depois desta aula, você deve saber fazer:** escolher entre autocomplete, chat e agente para uma tarefa dada; montar e corrigir o contexto de um pedido; comparar duas ferramentas pelos critérios da aula, marcando o que precisa verificar; escrever e validar um arquivo de regras de projeto; revisar e testar código gerado antes de aceitar; e dizer, para um cenário concreto, se vibe coding é aceitável ou é dívida anunciada.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Autocomplete | Sugestão inline da IA enquanto você digita, aceita ou ignorada no ponto em que aparece. |
| Chat no editor | Conversa com a IA dentro do ambiente de desenvolvimento, com contexto do projeto e edições propostas para você aplicar. |
| Agente no editor | Modo em que a IA planeja e executa uma tarefa em vários passos — ler, editar, rodar comandos — sob sua supervisão. |
| Contexto do codebase | Trechos do repositório que a ferramenta envia ao modelo junto do pedido para ele responder dentro do projeto. |
| Regras de projeto | Arquivo de instruções no repositório, lido pela ferramenta em toda interação, com convenções, comandos e proibições do projeto. |
| Diff | Conjunto de alterações propostas ou feitas no código, mostrado linha a linha para revisão antes do commit. |
| Vibe coding | Programar guiando a IA por descrições de alto nível e aceitando o resultado pelo comportamento aparente, sem ler o código em detalhe. |
| Dívida técnica | Custo futuro de uma decisão ou código mal compreendido hoje, pago depois em retrabalho e depuração. |
| Lock-in | Dependência que torna caro trocar de ferramenta. |

## Perguntas e respostas

**1. Qual é a diferença prática entre autocomplete, chat e agente?**
Autonomia: o autocomplete sugere e você decide trecho a trecho; o chat propõe edições que você aplica; o agente executa a tarefa em vários passos. Maior autonomia, menor passo e revisão mais rigorosa.

**2. Por que a IA inventou uma função que não existe no projeto?**
O contexto provavelmente não mostrou a função real e o modelo preencheu a lacuna com o nome mais plausível. Indique os arquivos certos e confira no diff se o citado existe.

**3. VS Code com assistente, Cursor ou Windsurf: qual é o melhor?**
A aula não declara vencedor: recursos, planos e preços mudam rápido `[VERIFICAR]`. Compare pelos critérios, na fonte oficial, testando com tarefa real e medindo tempo até o código revisado e testado.

**4. O que faz uma regra de projeto ser boa?**
Ser específica, verificável e curta — e nascer de erro real repetido. "Toda função nova de regra de negócio tem teste" orienta; "código limpo" não.

**5. Regra no arquivo garante obediência?**
Não. O modelo pode ignorá-la, sobretudo em pedidos longos ou contraditórios. O crítico precisa também de lint, teste e revisão humana.

**6. Posso colar meu `.env` para a IA ajudar a configurar?**
Não. Segredo enviado a serviço externo é tratado como vazado. Mostre a forma com valores falsos; se já colou um real, revogue e gere outro.

**7. Vibe coding é proibido?**
Não: cabe onde o erro custa pouco e o feedback é imediato. Quebra em produção, autenticação, pagamento e dados de clientes, onde "parece funcionar" esconde os casos que importam.

**8. Como sei que revisei de verdade?**
Você explica com suas palavras o que o código faz, por que está certo e que borda ele trata — e os testes, com asserções lidas, passam. Sem isso, só aprovou.

## Flashcards

| Frente | Verso |
|--------|-------|
| Três modos de IA no editor, em ordem de autonomia? | Autocomplete, chat e agente. |
| O que limita a qualidade da resposta no editor? | A qualidade do contexto do codebase enviado ao modelo. |
| Três propriedades de uma regra de projeto boa? | Específica, verificável e curta. |
| O que nunca entra em prompt, contexto ou arquivo de regras? | Segredo: chave, senha, token e dado sensível. |
| Colei um segredo real na IA. E agora? | Trate como vazado: revogue e gere outro. |
| Fluxo profissional em cinco passos? | Delimitar, contextualizar, gerar em passo pequeno, revisar o diff, testar. |
| Sinal de que você não revisou o código aceito? | Não conseguir explicar o que ele faz e por que está certo. |
| Onde vibe coding funciona? | Protótipo descartável, script pessoal e exploração de baixo custo de erro. |
| Onde vibe coding quebra? | Produção, autenticação, pagamento e dados de clientes. |
| Como comparar editores com IA sem cair em propaganda? | Por critérios verificáveis, na fonte oficial, testando com tarefa real. |

## Exercícios

Exercícios: `exercicios/modulo-01/aula-07-exercicios.md` (gabarito separado). Em resumo: escolher o modo de interação, diagnosticar pelo contexto, comparar ferramentas por critério, validar regras, revisar diff gerado e julgar cenários de vibe coding.

## Leituras e fontes oficiais

Confira recursos, planos, preços e privacidade na documentação oficial, no dia da decisão. Links a confirmar na revisão `[VERIFICAR]`:

- VS Code — documentação oficial: <https://code.visualstudio.com/docs> `[VERIFICAR]`
- Cursor — documentação oficial: <https://docs.cursor.com> `[VERIFICAR]`
- Windsurf — documentação oficial: <https://docs.windsurf.com> `[VERIFICAR]`

Não consultadas nesta produção: itens `[VERIFICAR]` para a revisão, sem inventar recursos, preços ou versões.

## Próxima aula

Na **Aula 8 — MCP e automação no dia a dia: um panorama**, você vê como a IA se conecta a sistemas externos — arquivos, APIs, bancos de dados — por um protocolo comum, o MCP: depois do contexto do projeto, o acesso controlado ao mundo fora do editor. Aprofundamento no Módulo 3.


---

# Parte 8 de 11

# Módulo 1 — Aula 8: MCP e automação no dia a dia — um panorama

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 8 — MCP e automação no dia a dia: um panorama
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático
**Pré-requisitos:** Aulas 1 a 7 deste módulo (em especial o que é um LLM, prompts básicos e IA no editor) e noções de APIs e JSON
**Nível:** iniciante em IA aplicada, intermediário em programação

Esta é uma aula de panorama: aqui você aprende a **reconhecer, usar e avaliar** o MCP (Model Context Protocol) e a automação com IA no trabalho de dev — não a construir um servidor MCP. A construção, com protocolo, transporte, segurança e testes, é o Módulo 3 inteiro.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Explicar o problema das integrações customizadas entre aplicações de IA e serviços externos.
2. Descrever, em visão geral, os papéis de host, cliente MCP e servidor MCP.
3. Diferenciar tools, resources e prompts em nível conceitual, com um exemplo de cada.
4. Relacionar MCP e function calling sem confundir os dois.
5. Identificar usos práticos no dia a dia: gerar testes, consultar documentação atualizada e navegar/extrair dados de sites.
6. Desenhar, em nível conceitual, um fluxo de automação com gatilho, passos, verificação e aprovação humana.
7. Avaliar riscos de permissão, dados, custo e confiança antes de conectar uma ferramenta a um assistente.

## Por que isso importa

Um LLM sozinho gera texto a partir do contexto que recebe. Ele não lê o seu repositório, não consulta a documentação atual da biblioteca que você usa nem roda a suíte de testes — a menos que a aplicação ao redor faça isso e entregue o resultado no contexto, ou execute ações em nome dele. É essa fronteira entre "modelo que conversa" e "sistema que age no seu ambiente" que esta aula atravessa.

É aqui que o ganho aparece — e também o risco. Conectado às ferramentas certas, o assistente deixa de responder de memória e passa a responder a partir de fontes e ações reais. Conectado com permissão demais a ferramentas não auditadas, pode vazar dados, apagar coisas ou gastar dinheiro em chamadas repetidas. Entender o desenho antes de conectar é a diferença entre automação útil e automação que você desliga na primeira semana.

## Conceitos

### O problema: cada integração era um projeto à parte

Imagine três aplicações de IA — um editor com assistente, um chat interno e um script seu — e quatro serviços que elas precisariam acessar: repositório, documentação interna, sistema de chamados e um banco de leitura. Sem padrão comum, cada par aplicação–serviço pede integração própria: autenticação, formato de chamada, tratamento de erro e manutenção próprios. São até doze integrações, e cada serviço ou aplicação nova multiplica o trabalho. É o clássico problema N×M: o esforço cresce com o produto, não com a soma.

E o custo maior é manter: a API muda, a credencial expira, e cada cópia da cola precisa de atualização — com qualidade variando, pois uma valida entrada e outra age em silêncio. A saída conhecida é um protocolo comum: cada aplicação implementa um lado uma vez, cada serviço o outro uma vez, e qualquer combinação compatível conversa (N+M). Foi assim com HTTP e drivers de banco. O MCP é essa aposta para conectar aplicações baseadas em LLM ao mundo externo.

### O que é o MCP, em uma frase e em um desenho

O **MCP (Model Context Protocol)** é um protocolo aberto que padroniza como uma aplicação de IA descobre e usa capacidades externas — ferramentas executáveis, dados de contexto e modelos de interação — oferecidas por programas chamados servidores MCP. O servidor anuncia o que oferece, a aplicação apresenta isso ao modelo, e as chamadas acontecem por mensagens estruturadas, com argumentos descritos por schema. Mensagens, transporte e ciclo de vida são o Módulo 3; aqui basta o desenho.

Três papéis o organizam. O **host** é a aplicação que você usa: editor com assistente, chat, sua própria aplicação. Dentro dele vive o **cliente MCP**, que mantém a conexão com um servidor. Do outro lado, o **servidor MCP** encapsula um serviço ou fonte de dados — API, banco, arquivos, site — e expõe suas capacidades pelo protocolo. Um host conecta vários servidores, e o mesmo servidor atende hosts diferentes: é a economia do N+M.

```mermaid
flowchart LR
    U[Você] --> H[Host: editor, chat ou sua aplicação]
    H --> M[Modelo de linguagem]
    H --> C1[Cliente MCP]
    H --> C2[Cliente MCP]
    C1 <-->|protocolo MCP| S1[Servidor MCP:<br/>documentação]
    C2 <-->|protocolo MCP| S2[Servidor MCP:<br/>repositório e testes]
    S1 --> A1[(API ou base<br/>de documentação)]
    S2 --> A2[(Repositório, CI,<br/>sistema de chamados)]
```

Duas coisas no desenho: o modelo não fala com o serviço diretamente — propõe chamadas, e quem executa é a aplicação e o servidor, mediação onde entram validação, permissão e log. E o servidor é a fronteira de confiança: guarda as credenciais do serviço e decide o que expõe. Servidor bem desenhado expõe pouco e com precisão; o preguiçoso expõe "execute qualquer comando" e transfere o risco para você.

### Tools, resources e prompts: três tipos de capacidade

Um servidor MCP pode oferecer três tipos de capacidade. **Tools** são funções executáveis: recebem argumentos estruturados, fazem algo — consultar, criar, atualizar, rodar um teste — e devolvem um resultado. Cada tool é anunciada com nome, descrição e schema, porque é da descrição que o modelo decide se e como chamá-la; descrição vaga gera chamada errada.

**Resources** são dados de contexto para leitura: conteúdo de arquivo, registro, documento, esquema de tabela. A diferença é de intenção: resource é material para ler e raciocinar, não ação — "me mostre o contrato" (resource) versus "registre esta alteração" (tool). **Prompts** são modelos de interação reutilizáveis que o servidor oferece, como "revise este diff seguindo nosso checklist", invocados deliberadamente em vez de reescritos toda vez.

Para guardar: tools agem, resources informam, prompts orientam. Nem todo servidor oferece os três; no dia a dia, tools e resources concentram o valor.

### Como uma chamada acontece, passo a passo

Você pede ao host: "gere testes para esta função consultando nossa documentação de padrões". O host apresenta ao modelo as capacidades anunciadas pelos servidores conectados, e o modelo, em vez de responder direto, propõe uma chamada — nome da tool e argumentos, seguindo o schema. A aplicação pode pedir sua aprovação (sobretudo se a ação escreve, apaga ou custa), o cliente envia a chamada, o servidor valida os argumentos, executa contra o serviço real e devolve o resultado, que entra no contexto para o modelo continuar ou responder ancorado no retorno.

Os pontos de controle são: descrição e schema limitam o que pode ser pedido; aprovação humana barra o que não deve acontecer; validação no servidor recusa argumento malformado; log registra o que foi feito. Quando uma automação dá errado, quase sempre um deles estava ausente ou frouxo.

### E o function calling, onde entra?

Function calling (ou tool use) é o mecanismo pelo qual um modelo, dentro da API de um provedor específico, propõe chamadas a funções que a sua aplicação declarou naquela conversa; o MCP, por sua vez, padroniza como essas capacidades são oferecidas por servidores reutilizáveis, conectáveis a hosts diferentes. Em resumo: function calling descreve como o modelo pede uma ação dentro de uma integração; MCP descreve como ferramentas e dados são expostos de forma portável entre aplicações — os dois se combinam, não competem, e a decisão prática entre eles é tratada no Módulo 3.

### Usos no dia a dia de quem programa

Três usos valem como repertório. **Gerar testes com contexto real**: conectado ao repositório, o assistente lê a função, os testes vizinhos e as convenções do projeto antes de propor casos — caminho feliz, inválido, borda — em vez de inventar uma API plausível. O ganho é um rascunho que já respeita o seu código; o ciclo só fecha quando você revisa, roda a suíte e o resultado volta para a conversa.

**Consultar documentação atualizada**: o conhecimento do modelo tem data de corte e mistura versões; uma tool de busca sobre a documentação vigente troca memória por fonte, e a resposta pode citar o trecho consultado. Não elimina erro — a busca pode trazer o trecho errado —, mas muda a natureza dele: de invenção silenciosa para divergência verificável.

**Navegar e extrair de sites**: abrir páginas, ler tabelas e extrair dados para comparar, coletar ou resumir. Aqui o cuidado dobra: site é conteúdo de terceiros, muda sem aviso, pode bloquear automação e conter texto malicioso tentando instruir o modelo (injeção de prompt). Extrair para ler é um uso; agir logado em seu nome é outro, bem mais sensível. Disponibilidade e limites variam por cliente e serviço [VERIFICAR na documentação do cliente que você usa].

### Orquestração: de chamada avulsa a fluxo de automação

Automação é o passo seguinte: um **fluxo** que roda com pouca supervisão. Todo fluxo bem desenhado tem as mesmas peças: **gatilho** (horário, evento, abertura de pull request), **passos** (buscar, transformar, decidir, agir), **verificação** do resultado e **aprovação humana** antes de ação irreversível ou cara. Ferramentas de automação e orquestração montam essas peças conectando serviços e etapas com modelo no meio; nomes, planos e capacidades mudam rápido e devem ser conferidos na fonte oficial [VERIFICAR].

Dois conceitos decidem a confiabilidade. **Idempotência**: rodar o mesmo passo duas vezes (retry, gatilho em dobro) não pode duplicar o efeito — o mesmo chamado criado duas vezes é falha de desenho, não azar. **Falha visível**: passo que falha para o fluxo ou desvia para erro com aviso, nunca finge sucesso. E etapa com modelo pede validação de formato e checagem depois, porque a saída varia. Automação boa é chata: previsível, registrada e fácil de desligar.

### Riscos: permissão, dados, custo e confiança

Conectar ferramentas é dar a um sistema probabilístico acesso a sistemas reais; quatro riscos merecem nome. **Permissão**: cada tool amplia o que pode ser feito em seu nome — vale o menor privilégio, leitura quando basta, aprovação para escrever ou apagar. **Dados**: o que a tool retorna entra no contexto e pode seguir para provedor, logs e resposta; segredo e dado pessoal pedem decisão explícita sobre o que trafega. **Custo**: chamada de ferramenta dispara novas rodadas do modelo e às vezes cobrança do serviço; fluxo mal limitado repete chamadas em laço e vira fatura — limite de passos, tempo e gasto é parte do desenho [VERIFICAR limites e preços no serviço conectado].

O quarto é **confiar na ferramenta**: servidor de terceiro é código alheio com suas credenciais, descrevendo a si mesmo ao modelo — e o conteúdo que ele retorna também é texto que pode tentar instruir o modelo. Trate os dois como entrada não confiável: origem conhecida, revisão do que é exposto, aprovação no que importa. Segurança em profundidade é o Módulo 10 e MCP seguro é aula do Módulo 3; aqui fica o reflexo: conectar é decisão de segurança, não só de conveniência.

## Exemplo prático comentado

O exemplo é uma **simulação didática**: não há protocolo MCP, transporte, host nem rede. É um arquivo Node sem dependências que imita três ideias de um servidor real — registro de ferramentas com nome, descrição e schema; chamada validada antes de executar; log do aceito e do recusado. Repare na descrição escrita para quem decide usar a ferramenta (no cenário real, o modelo) e no schema fechado, com `additionalProperties: false` recusando campo não previsto.

```js
registrarFerramenta({
  nome: "buscar_na_documentacao",
  descricao: "Busca trechos da documentação interna por termo. Use antes de responder sobre regras do sistema.",
  schema: {
    type: "object",
    properties: {
      termo: { type: "string", minLength: 2 },
      limite: { type: "integer", minimum: 1, maximum: 5 },
    },
    required: ["termo"],
    additionalProperties: false,
  },
  executar({ termo, limite = 3 }) {
    const busca = termo.toLowerCase();
    return DOCUMENTACAO_FICTICIA
      .filter((doc) => `${doc.titulo} ${doc.trecho}`.toLowerCase().includes(busca))
      .slice(0, limite);
  },
});
```

Ao rodar, ele lista as três ferramentas (descoberta), executa três chamadas válidas e recusa três problemáticas: campo obrigatório faltando, tipo errado com um campo inventado `apagarTudo` e uma ferramenta inexistente `apagar_banco_de_dados`. Nenhuma recusada executa; todas deixam rastro com `status=recusada`. Validar antes e registrar sempre é o comportamento a procurar, em versão adulta, em qualquer servidor que você conectar.

Código completo: `exemplos/modulo-01/aula-08/` (como rodar está no README da pasta).

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-08/servidor-de-ferramentas-de-brinquedo.mjs` e confira a saída: três ferramentas descobertas, três chamadas com `status=ok` e três com `status=recusada`, cada uma com o motivo. Se algum resultado diferir, pare e entenda por quê antes de seguir.
2. Adicione uma quarta ferramenta ao registro — por exemplo, `contar_palavras`, recebendo `texto` obrigatório — com descrição e schema fechados. Resultado esperado: ela aparece na descoberta e uma chamada válida retorna a contagem, logada.
3. Tente quebrar a sua ferramenta: chame sem o campo obrigatório, com tipo errado e com um campo extra. Resultado esperado: as três chamadas são recusadas com mensagens claras e nenhuma executa.
4. Reescreva a descrição de uma ferramenta de forma vaga ("faz coisas com texto") e reflita: se um modelo tivesse só essa descrição para decidir, quando ele chamaria a ferramenta errada? Depois restaure a descrição precisa.
5. No papel, desenhe um fluxo de automação do seu trabalho com gatilho, três passos, uma verificação e um ponto de aprovação humana. Marque onde cada risco da aula — permissão, dados, custo, confiança — aparece no desenho.

## Armadilhas e erros comuns

- **Conectar tudo de uma vez:** quanto mais ferramentas e permissões, maior a superfície de erro e de abuso. Comece com leitura, poucas tools e um caso de uso; amplie com evidência.
- **Achar que tool é garantia de verdade:** a ferramenta retorna dados, mas o modelo pode escolher a tool errada, passar argumento errado ou interpretar mal o retorno. Fonte consultada reduz invenção; não dispensa conferência.
- **Descrição de tool mal escrita:** é a partir dela que o modelo decide. Descrição vaga ou que promete demais gera chamada errada e resultado confuso — trate descrição como interface, não como comentário.
- **Confundir simulação com protocolo:** o exemplo desta aula imita ideias; um servidor MCP real tem mensagens, transporte, ciclo de vida e segurança próprios. Não leve o brinquedo para produção achando que é MCP.
- **Automatizar sem freio:** fluxo sem limite de passos, sem verificação e sem aprovação em ação irreversível transforma um erro pequeno em estrago repetido — e caro.
- **Tratar retorno de ferramenta como instrução confiável:** página, documento ou chamado podem conter texto tentando comandar o modelo. Conteúdo retornado é dado, não ordem.

## Boas práticas e trade-offs

O critério é proporcionalidade: conexão, permissão e autonomia acompanham o valor da tarefa e o custo do erro. Tools de leitura sobre documentação e repositório já entregam a maior parte do ganho com risco baixo. Escrita pede aprovação humana ou ambiente descartável com log completo. Autonomia sem supervisão só com verificação automática forte, limites de custo e botão de desligar testado.

Trade-offs: servidor de terceiro economiza tempo, mas é código alheio com suas credenciais — velocidade em troca de auditoria. Servidor próprio dá controle, mas vira produto para manter (construir bem é o Módulo 3). Muitas ferramentas dão alcance, mas aumentam custo de contexto, escolha errada e superfície de permissão; poucas e bem descritas vencem. Modelo no meio do fluxo dá flexibilidade ao preço de saída variável: decisão exata pede código determinístico, com o modelo nas bordas.

## Resumo da aula

O MCP existe para trocar o problema N×M das integrações customizadas por um padrão comum: hosts conectam, via clientes, a servidores que expõem capacidades sobre APIs, dados e serviços. Essas capacidades são de três tipos — tools que agem, resources que informam e prompts que orientam — anunciadas com descrição e schema para o modelo decidir e a aplicação controlar. No dia a dia, isso aparece gerando testes com contexto do repositório, consultando documentação atualizada em vez de memória e navegando ou extraindo dados de sites com cuidado redobrado. Automação orquestra essas peças em fluxos com gatilho, passos, verificação e aprovação humana, desenhados para idempotência e falha visível. E tudo isso só vale com os riscos nomeados: menor permissão, dados sob decisão explícita, custo limitado e confiança tratada como algo a verificar, não a presumir.

**Depois desta aula, você deve saber fazer:** explicar o problema N×M e como um protocolo o ataca; desenhar host, cliente, servidor e serviços e dizer quem executa o quê; diferenciar tools, resources e prompts com exemplos; situar function calling sem confundi-lo com MCP; propor um fluxo de automação com verificação e aprovação; e avaliar uma conexão nova pelos quatro riscos antes de ativá-la.

## Glossário

- **MCP (Model Context Protocol):** protocolo aberto que padroniza como aplicações de IA descobrem e usam ferramentas, dados e modelos de interação oferecidos por servidores.
- **Host:** a aplicação que você usa (editor, chat, sua aplicação) e que conecta servidores MCP.
- **Cliente MCP:** componente dentro do host que mantém a conexão com um servidor e fala o protocolo.
- **Servidor MCP:** programa que encapsula um serviço ou fonte de dados e expõe suas capacidades pelo protocolo.
- **Tool:** função executável oferecida por um servidor, com nome, descrição e schema de argumentos.
- **Resource:** dado de contexto disponibilizado para leitura, como arquivo, registro ou documento.
- **Prompt (no MCP):** modelo de interação reutilizável oferecido pelo servidor, invocado deliberadamente.
- **Schema:** descrição estruturada dos argumentos aceitos por uma tool, usada para validar chamadas.
- **Function calling:** mecanismo pelo qual o modelo propõe chamadas a funções declaradas pela aplicação, dentro da API de um provedor.
- **Orquestração:** coordenação de passos, ferramentas e verificações num fluxo de automação.
- **Idempotência:** propriedade de um passo cujo efeito não se duplica quando ele roda mais de uma vez.
- **Menor privilégio:** conceder só as permissões necessárias para a tarefa, nada além.
- **Injeção de prompt:** texto malicioso em conteúdo lido pelo modelo tentando fazê-lo seguir instruções de terceiros.

## Perguntas e respostas

**1. O MCP é um modelo de IA ou um serviço que eu assino?**
Nenhum dos dois: é um protocolo, um padrão de comunicação entre aplicações de IA e servidores que expõem ferramentas e dados. Quem oferece o modelo continua sendo o provedor; quem oferece a capacidade é o servidor; o MCP padroniza a conversa entre host e servidor.

**2. Quem executa a ação quando o assistente "usa uma ferramenta"?**
A aplicação e o servidor. O modelo propõe a chamada a partir das capacidades anunciadas; o host pode pedir sua aprovação; o cliente envia a chamada; o servidor valida os argumentos e executa contra o serviço real. O modelo, sozinho, não toca em nada.

**3. Qual é a diferença prática entre tool e resource?**
Tool age: recebe argumentos e faz algo, como buscar, criar ou rodar um teste. Resource informa: é dado disponibilizado para leitura e raciocínio, como o conteúdo de um arquivo ou o esquema de uma tabela. Se a intenção é executar, é tool; se é ler para decidir, é resource.

**4. MCP substitui function calling?**
Não; eles atuam em camadas diferentes e se combinam. Function calling é como o modelo propõe uma chamada dentro da integração com um provedor; MCP é como ferramentas e dados são expostos de forma portável por servidores conectáveis a vários hosts. A decisão entre abordagens é aprofundada no Módulo 3.

**5. Consultar documentação por ferramenta elimina a alucinação?**
Reduz e muda a natureza do erro, mas não elimina. A busca pode retornar o trecho errado e o modelo pode interpretá-lo mal. A vantagem é que a resposta passa a ter fonte conferível, em vez de depender só da memória de treino.

**6. Por que descrição de tool importa tanto?**
Porque é a partir dela — junto do schema — que o modelo decide se chama, qual chama e com quais argumentos. Descrição vaga gera escolha errada; descrição precisa, dizendo o que faz e quando usar, é parte da interface da ferramenta.

**7. Qual é o risco de conectar um servidor de terceiro?**
É código de terceiro operando com suas credenciais e descrevendo a si mesmo ao modelo. Permissão ampla, origem desconhecida e retorno contendo instruções maliciosas são os pontos de atenção; origem conhecida, menor privilégio e aprovação em ações de escrita são as defesas básicas.

**8. O exemplo desta aula é um servidor MCP?**
Não, e isso é deliberado: é uma simulação em um arquivo só, sem protocolo nem transporte, que imita registro, schema, validação e log. Construir servidor MCP de verdade é o Módulo 3 inteiro.

## Flashcards

1. **P:** Que problema o MCP ataca? **R:** O N×M das integrações customizadas entre aplicações de IA e serviços.
2. **P:** O que é o host? **R:** A aplicação que você usa e que conecta servidores MCP.
3. **P:** E o cliente MCP? **R:** O componente dentro do host que fala o protocolo com um servidor.
4. **P:** E o servidor MCP? **R:** O programa que encapsula um serviço e expõe suas capacidades pelo protocolo.
5. **P:** Tools, resources e prompts fazem o quê? **R:** Tools agem, resources informam, prompts orientam.
6. **P:** Quem executa a ação de uma tool? **R:** O servidor, após validação; o modelo só propõe a chamada.
7. **P:** Para que serve o schema de uma tool? **R:** Descrever e validar os argumentos aceitos antes de executar.
8. **P:** MCP e function calling competem? **R:** Não; atuam em camadas diferentes e se combinam.
9. **P:** Documentação via ferramenta elimina alucinação? **R:** Não; troca invenção por erro verificável com fonte.
10. **P:** Peças de um fluxo de automação? **R:** Gatilho, passos, verificação e aprovação humana.
11. **P:** O que é idempotência num fluxo? **R:** Rodar o passo de novo não duplica o efeito.
12. **P:** Os quatro riscos ao conectar ferramentas? **R:** Permissão, dados, custo e confiança na ferramenta.
13. **P:** Retorno de ferramenta é instrução confiável? **R:** Não; é dado de terceiros e pode conter injeção de prompt.

## Exercícios

Os exercícios completos, com gabarito separado, estão em `exercicios/modulo-01/aula-08-exercicios.md`. Em resumo: (1) contar integrações no desenho N×M e no desenho com protocolo; (2) classificar capacidades em tool, resource ou prompt; (3) estender a simulação com uma ferramenta nova e chamadas recusadas; (4) desenhar um fluxo de automação com verificação e aprovação; (5) auditar riscos de uma conexão proposta; (6) decidir entre uso interativo, automação e não automatizar em cenários dados.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- Documentação oficial do Model Context Protocol — conceitos, arquitetura e especificação: https://modelcontextprotocol.io/ [VERIFICAR a revisão vigente da especificação antes de citar versão]
- Repositório e especificação do projeto são referenciados a partir da documentação oficial acima; prefira sempre a fonte oficial a resumos de terceiros, pois o protocolo evolui [VERIFICAR].

## Próxima aula

Na Aula 9, o fio muda de "conectar ferramentas" para "conectar conhecimento": busca por significado, com RAG e embeddings, num primeiro projeto. Guarde o desenho desta aula — host, cliente, servidor, capacidades e riscos — porque o Módulo 3 vai abri-lo peça por peça, e quase tudo que você construir daqui em diante vai conectar o modelo a alguma coisa.


---

# Parte 9 de 11

# Módulo 1 — Aula 9: Busca por significado: RAG, embeddings e o primeiro projeto

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 9 de 11 — Busca por significado: RAG, embeddings e o primeiro projeto
**Duração estimada:** 40–55 minutos de leitura e estudo, mais o projeto prático
**Pré-requisitos:** Aula 2 — LLMs por dentro (embeddings, similaridade de cosseno, janela de contexto e alucinação) e JavaScript básico. SQL básico ajuda na parte de Postgres, mas não é obrigatório.
**Nível:** iniciante em IA aplicada, intermediário em programação

Nesta aula, você monta a primeira arquitetura completa de aplicação com IA: um sistema que responde a partir dos **seus** documentos, citando as fontes, em vez de responder só com o que o modelo memorizou no treino. É uma introdução com projeto: o aprofundamento fica para o Módulo 2 (orquestração) e o Módulo 8 (padrões arquiteturais).

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Explicar por que um LLM sozinho não basta para responder sobre dados próprios, recentes ou verificáveis.
2. Descrever os dois pipelines do RAG — indexação e consulta — e o papel de cada etapa.
3. Explicar chunking e justificar tamanho de chunk como decisão com trade-off.
4. Usar embeddings e similaridade de cosseno para busca por significado, retomando a Aula 2.
5. Dizer o que um banco vetorial faz e quando Postgres com pgvector é uma escolha razoável.
6. Montar um contexto com trechos recuperados (top-k), pedir resposta com fontes e tratar o caso "não encontrei".
7. Avaliar um RAG simples com perguntas de teste e reconhecer as armadilhas mais comuns.

## Por que isso importa

Imagine o suporte de uma loja: "em quantos dias posso pedir reembolso?" A resposta está na política da empresa, que muda com o tempo e não estava no treino de nenhum modelo. Mandando só a pergunta ao LLM, ele responde com o padrão do que lojas costumam dizer — fluente, confiante e possivelmente errado para a sua loja: a alucinação da Aula 2 sobre um fato que você tinha num documento.

As alternativas ingênuas falham: colar todos os documentos no prompt estoura a janela de contexto e encarece cada chamada; busca por palavra-chave (o `LIKE '%reembolso%'`) quebra quando o cliente pergunta "quero meu dinheiro de volta", sem palavra em comum com "política de reembolso".

O RAG resolve isso com uma ideia simples: **antes de gerar, buscar**. O sistema recupera os trechos relevantes e os entrega ao LLM como contexto, com instrução de responder a partir deles e citar as fontes. É provavelmente a arquitetura de IA aplicada mais usada em produtos reais — suporte, busca interna, assistentes sobre documentação — e, no fundo, engenharia de software comum: indexação, busca, montagem de prompt e avaliação. O modelo é só a última etapa.

## Conceitos

### Por que o LLM sozinho não basta

Da Aula 2, guarde três fatos. Primeiro: o conhecimento do modelo vem do pré-treino, com data de corte — ele não sabe o que aconteceu depois, nem conhece os documentos internos da sua empresa. Segundo: ele gera continuações plausíveis, não fatos verificados; sem fonte no contexto, um número específico ("30 dias") é uma aposta estatística. Terceiro: a janela de contexto é finita e paga por token, então "mandar tudo" não escala.

Junte os três e a conclusão é arquitetural: para perguntas sobre um acervo seu, o LLM deve ser o **redator**, não a **fonte**. A fonte é o seu banco de documentos; o trabalho do sistema é encontrar os trechos certos e colocá-los na frente do modelo na hora da pergunta. Isso é o RAG.

### O que é RAG

RAG é a sigla de *retrieval-augmented generation*, geração aumentada por recuperação. O nome diz tudo: a geração de texto do LLM é **aumentada** com trechos **recuperados** de uma base externa no momento da consulta. A técnica foi descrita num artigo de 2020 (Lewis et al., nas fontes ao final) e virou o padrão prático para "conversar com os próprios documentos".

Um RAG tem dois pipelines bem diferentes, e confundir os dois é fonte de metade dos bugs. O pipeline de **indexação** roda antes, quando os documentos entram ou mudam: ele prepara o acervo para ser buscado. O pipeline de **consulta** roda a cada pergunta: ele busca, monta o contexto e gera a resposta. Indexação é trabalho de bastidor (pode ser lento, roda em lote); consulta é caminho do usuário (precisa ser rápida).

### Pipeline de indexação: chunking, embedding, armazenamento

**Coleta e limpeza.** Os documentos chegam de arquivos, páginas, registros ou PDFs. Antes de qualquer IA, há trabalho comum de dados: extrair o texto, remover cabeçalhos e menus repetidos e guardar metadados (fonte, título, data, permissão). É o metadado que permite citar a fonte e filtrar por permissão: ninguém pode receber trecho de documento que não poderia abrir.

**Chunking.** Um documento inteiro é grande demais para ser a unidade de busca: você quer o parágrafo da política, não o manual inteiro. Chunking é fatiar em trechos (chunks) menores, cada um com um assunto coeso — por parágrafo, por seção, ou por tamanho fixo com sobreposição (overlap) entre vizinhos, para a frase cortada na fronteira não perder o sentido. O tamanho é um trade-off: pequeno demais perde contexto ("ele vale por 30 dias" — ele quem?); grande demais mistura assuntos e desperdiça janela. Não há número mágico: há medir com perguntas de teste.

**Embedding de cada chunk.** Aqui entra a Aula 2, com uma diferença: lá o embedding era de tokens dentro do LLM; aqui um modelo de embeddings dedicado recebe o texto inteiro (chunk ou pergunta) e devolve um único vetor do significado dele. Pergunta e chunk precisam do **mesmo** modelo, senão os vetores vivem em espaços diferentes e a comparação não significa nada. Trocar de modelo depois exige reindexar tudo.

**Armazenamento.** Cada chunk é guardado junto com seu vetor e seus metadados, num lugar que saiba responder "quais vetores estão mais próximos deste?". Esse lugar é o banco vetorial, tema da próxima seção.

```mermaid
flowchart LR
    A[Documentos<br/>arquivos, páginas, registros] --> B[Limpeza + metadados<br/>fonte, título, permissão]
    B --> C[Chunking<br/>fatiar em trechos coesos]
    C --> D[Embedding de cada chunk<br/>texto vira vetor]
    D --> E[(Banco vetorial<br/>chunk + vetor + metadados)]
```

### Embeddings no uso: busca por similaridade

Na Aula 2, a similaridade de cosseno media o quanto dois vetores apontam para a mesma direção: perto de 1, significados próximos; perto de 0, sem relação. Na busca, fazemos exatamente isso em escala: o vetor da pergunta é comparado com os vetores dos chunks, e os mais próximos são os candidatos a responder. É por isso que "quero meu dinheiro de volta" pode encontrar "política de reembolso" sem nenhuma palavra em comum — os vetores capturam significado, não grafia. Essa é a diferença entre busca **lexical** (palavras iguais, como `LIKE` ou TF-IDF) e busca **semântica** (significado próximo, via embeddings). As duas têm valor, e combiná-las é tema do RAG avançado; nesta aula, o foco é a semântica.

Dois cuidados com os scores. Similaridade não é probabilidade de estar certo: score alto diz "mesmo assunto", não "responde à pergunta" nem "é verdadeiro". E sempre haverá um chunk "mais próximo", mesmo para pergunta fora do acervo ("qual é a capital da França?" num suporte de loja). Por isso sistemas sérios usam um limiar mínimo e, abaixo dele, respondem que não encontraram.

### Bancos vetoriais e o Postgres com pgvector

Um banco vetorial guarda vetores e busca os vizinhos mais próximos de um vetor de consulta. Comparar com todos os chunks, um a um (busca exata, como no exemplo desta aula), funciona até certo tamanho. Com milhões de chunks, entram índices aproximados (ANN), que trocam um pouco de precisão por muita velocidade. Para o primeiro projeto, basta saber que o índice existe e é um trade-off.

Há bancos dedicados e extensões para bancos que você já usa. Para quem já tem Postgres — comum em produtos JS/TS —, a extensão **pgvector** adiciona coluna de vetor e operadores de distância, guardando chunks, vetores e metadados na mesma tabela, com filtro por metadado na mesma consulta. A vantagem é operacional: um banco só para operar. O SQL abaixo é **ilustrativo** — tipo, operadores e índices variam por versão e devem ser conferidos na documentação oficial [VERIFICAR sintaxe e limites na versão instalada]:

```sql
-- EXEMPLO ILUSTRATIVO (conferir na documentação do pgvector)
create table chunks (
  id        bigserial primary key,
  fonte     text not null,        -- metadado para citação e filtro
  titulo    text,
  texto     text not null,        -- o chunk em si
  embedding vector(1536)          -- dimensão depende do modelo de embeddings
);

-- busca dos 5 chunks mais próximos do vetor da pergunta
select fonte, texto
from chunks
order by embedding <=> $1        -- operador de distância (exemplo)
limit 5;
```

Repare: não é só o vetor. Sem texto e fonte ao lado, você acharia vizinhos sem saber o que dizer nem citar. E a dimensão é propriedade do modelo de embeddings: trocar de modelo pode mudá-la e obriga a reindexar.

### Pipeline de consulta: da pergunta à resposta com fontes

Cada pergunta percorre quatro passos. **Um:** a pergunta vira vetor, pelo mesmo modelo da indexação. **Dois:** a busca devolve os **top-k** chunks mais próximos (k de 3 a 5 é um ponto de partida comum), filtrados por metadado — por exemplo, só o que aquele usuário pode ver. **Três:** os trechos são montados no prompt, identificados pela fonte, com instrução de responder só a partir deles, citar e admitir quando não responderem. **Quatro:** o LLM gera a resposta, apresentada com citações — idealmente clicáveis.

```mermaid
flowchart LR
    A[Pergunta do usuário] --> B[Embedding da pergunta<br/>mesmo modelo da indexação]
    B --> C[Busca por similaridade<br/>top-k chunks + filtros]
    C --> D[Montar contexto<br/>trechos identificados por fonte]
    D --> E[LLM gera resposta<br/>só a partir dos trechos]
    E --> F[Resposta com fontes citadas<br/>ou 'não encontrei']
```

O passo três merece atenção porque é onde a engenharia mora. Um esqueleto de prompt de consulta, em português claro, costuma ter esta forma:

```text
Responda à pergunta usando SOMENTE os trechos abaixo.
Cite a fonte de cada afirmação no formato [fonte].
Se os trechos não responderem à pergunta, diga que não encontrou
essa informação nos documentos. Não invente prazos, valores ou regras.

Trechos:
[politica-reembolso] O cliente pode pedir reembolso em até 30 dias...
[entrega-e-frete] O prazo de entrega padrão é de 3 a 7 dias úteis...

Pergunta: em quantos dias posso pedir reembolso?
```

Isso não elimina a alucinação, mas torna a afirmação conferível e dá ao modelo uma saída honesta em vez de forçá-lo a inventar.

### Avaliação simples: perguntas de teste

RAG sem avaliação é chute com interface bonita. A avaliação mínima é um conjunto de 10 a 30 perguntas de teste com respostas esperadas, rodado a cada mudança de chunking, modelo ou prompt, cobrindo três grupos: resposta num trecho conhecido (anote qual chunk deveria vir no top-k), paráfrases sem palavras em comum (o teste da busca semântica) e perguntas fora do acervo (a resposta certa é "não encontrei").

Meça as duas metades separadamente. Na **recuperação**: o chunk certo apareceu no top-k? Na **geração**: a resposta usa só os trechos, cita a fonte certa e admite quando não sabe? Se o chunk certo nem chega ao prompt, nenhum ajuste de prompt salva; se chega e a resposta erra, o problema é contexto ou instrução. Métricas formais vêm adiante no curso; aqui, a lista de perguntas já cumpre o papel.

### O primeiro projeto: JS + Postgres, em arquitetura

O projeto desta aula — conceitual, para implementar com as ferramentas do Módulo 2 — tem esta forma: um script de indexação em Node lê os documentos (comece com Markdown de uma pasta), fatia em chunks, chama o modelo de embeddings e grava texto, vetor e metadados no Postgres com pgvector. Um endpoint de consulta gera o embedding da pergunta, busca o top-k com filtro de permissão, monta o prompt, chama o LLM e devolve resposta e fontes. Um arquivo de perguntas de teste registra acertos de recuperação e de resposta.

Registre as decisões: chunking, modelo de embeddings e dimensão, k, limiar, instrução de citação e como documentos atualizados entram (reindexar o documento inteiro ao mudar é o caminho simples para começar). Nada disso exige framework de orquestração: são funções suas chamando APIs e SQL.

## Exemplo prático comentado

O exemplo está em `exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs` (Node, sem dependências e sem LLM): pipeline inteiro em miniatura sobre quatro documentos fictícios de uma loja — chunking por parágrafo, vetores **TF-IDF** no lugar de embeddings, busca por cosseno e resposta extrativa com trechos citados. TF-IDF é busca lexical (cada dimensão é uma palavra, pesada por raridade) e mostra a mecânica sem esconder nada atrás de uma API. Trocar TF-IDF por um modelo de embeddings é o que vira busca por significado; trocar a montagem extrativa por um LLM é o que vira resposta redigida.

Rodando o arquivo, a indexação produz 12 chunks e um vocabulário de 146 termos. A pergunta "Em quantos dias posso pedir reembolso da compra?" recupera `politica-reembolso#1` com score 0,493 — o trecho dos 30 dias, correto. "Esqueci minha senha, como recupero o acesso à conta?" recupera `conta-e-senha#1` com 0,463. "Qual é a capital da França?" fica abaixo do limiar e a resposta é "não encontrei essa informação nos documentos indexados" — o comportamento honesto que queremos. E o experimento mais instrutivo: "Quero meu dinheiro de volta, como faço?" recupera `politica-reembolso#2` com 0,254 apenas porque a palavra "volta" aparece em "o valor volta para o mesmo meio de pagamento" — um acerto por acidente lexical, com o chunk errado para a pergunta (ele não diz o prazo nem como pedir). É a limitação do TF-IDF aparecendo em números: sem embeddings de verdade, paráfrase é loteria.

Código completo: `exemplos/modulo-01/aula-09/` (como rodar está no README da pasta).

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs` e confira os scores citados acima. Resultado esperado: 12 chunks, vocabulário de 146 termos e as quatro perguntas respondidas como descrito.
2. Faça suas próprias perguntas pela linha de comando, por exemplo `node exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs "O frete é gratuito acima de qual valor?"`. Resultado esperado: `entrega-e-frete#2` no topo, com score em torno de 0,580.
3. Teste paráfrases sem palavras em comum com os documentos ("como devolvo um item que não serviu?") e observe a busca lexical falhar ou acertar por acidente. Anote cada caso: é a sua primeira lista de perguntas de teste.
4. Mude o `LIMIAR` no código para um valor alto (0,6) e rode de novo: perguntas legítimas passam a responder "não encontrei". Depois baixe para 0: até a capital da França ganha um trecho "relevante". Você acabou de sentir o trade-off do limiar.
5. Adicione um quinto documento fictício (por exemplo, troca de tamanho) e uma pergunta sobre ele. Confira se o chunk certo entra no top-k sem quebrar as perguntas anteriores.

## Armadilhas e erros comuns

- **Chunk ruim:** fatias que cortam a frase no meio, misturam dois assuntos ou separam a regra da exceção ("vale por 30 dias" num chunk, "exceto produtos digitais" em outro). A busca até acerta o assunto, mas o trecho entregue ao LLM está incompleto — e a resposta sai incompleta com citação e tudo. Chunking se avalia com perguntas de teste, não no olhômetro.
- **Contexto demais:** aumentar o k "para garantir" despeja trechos fracos no prompt, encarece a chamada, dilui a atenção e dá ao modelo material para misturar assuntos. Top-k pequeno com bons chunks vence top-k grande com ruído.
- **Alucinação com fonte errada:** a resposta cita um documento real, mas a afirmação não está nele — veio de outro trecho ou da memória do modelo. Citação não é prova; é um convite à conferência. Por isso a avaliação precisa checar se a afirmação está na fonte citada.
- **Sem saída para "não sei":** se o prompt não autoriza admitir ausência de informação, e a busca sempre devolve o chunk menos irrelevante, o sistema responde qualquer pergunta com o acervo errado. Limiar de similaridade e instrução de "não encontrei" são parte do desenho, não enfeite.
- **Vazar documento por permissão:** buscar no acervo inteiro e só depois pensar em quem pode ver o quê expõe trecho interno para quem não deveria. Filtro de permissão entra na busca, junto dos metadados — antes de montar o contexto.
- **Trocar o modelo de embeddings sem reindexar:** vetores de modelos diferentes não são comparáveis. Misturar vetores antigos e novos na mesma tabela produz busca silenciosamente errada.

## Boas práticas e trade-offs

Comece pelo desenho mais simples que responde com fontes e meça com perguntas de teste antes de sofisticar: busca híbrida, reranking e reescrita de pergunta são temas dos Módulos 2 e 8 e só se justificam com um erro medido que corrijam. Guarde metadados desde o primeiro dia — custam pouco na indexação e são caríssimos de reconstruir. Prefira o banco que você já opera até a escala provar o contrário. E registre as decisões (modelo, chunk, k, limiar): mudar qualquer uma muda o sistema inteiro, e sem registro não há como comparar versões.

## Resumo da aula

Um LLM sozinho responde com a memória difusa do pré-treino: sem os seus documentos, sem dados recentes e sem fonte conferível. O RAG inverte os papéis — o acervo é a fonte, o LLM é o redator. Na indexação, documentos são limpos, fatiados em chunks coesos, convertidos em vetores por um modelo de embeddings e guardados com metadados num banco vetorial (Postgres com pgvector é o caminho pragmático para quem já usa Postgres). Na consulta, a pergunta vira vetor pelo mesmo modelo, a busca por similaridade devolve o top-k de trechos, e o prompt pede resposta só a partir deles, com fontes citadas e permissão para dizer "não encontrei". Avaliação com perguntas de teste, separando erro de recuperação de erro de geração, é o que transforma a demonstração em sistema.

**Depois desta aula, você deve saber fazer:** desenhar os dois pipelines de um RAG e justificar cada etapa; escolher chunking, k e limiar como decisões medidas, não chutes; montar um prompt de consulta com trechos identificados e instrução de citação; e diagnosticar se um erro nasceu na recuperação ou na geração.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| RAG | Geração aumentada por recuperação: buscar trechos relevantes e entregá-los ao LLM como contexto antes de gerar a resposta. |
| Chunk / chunking | Trecho de documento / o ato de fatiar documentos em trechos coesos, unidade de busca e de citação. |
| Modelo de embeddings | Modelo que converte um texto inteiro num vetor de significado; pergunta e chunk usam o mesmo modelo. |
| Busca semântica | Busca por proximidade de significado entre vetores, em vez de palavras iguais. |
| Busca lexical | Busca por casamento de palavras (ex.: `LIKE`, TF-IDF); quebra em paráfrases sem termos em comum. |
| Banco vetorial | Armazenamento que guarda vetores e busca os vizinhos mais próximos de um vetor de consulta. |
| pgvector | Extensão do Postgres que adiciona coluna de vetor e operadores de distância ao banco relacional. |
| Top-k | Os k chunks mais similares à pergunta, entregues como contexto ao LLM. |
| Limiar de similaridade | Score mínimo para um trecho ser considerado relevante; abaixo dele, a resposta é "não encontrei". |
| ANN | Busca aproximada de vizinhos: troca um pouco de precisão por velocidade em acervos grandes. |
| Metadados | Dados sobre o chunk (fonte, título, data, permissão) usados para citar e filtrar. |

## Perguntas e respostas

**1. Por que não colar todos os documentos no prompt e dispensar a busca?**
Porque a janela de contexto é finita e paga por token: acervo grande não cabe, e mesmo cabendo, contexto gigante encarece, demora e dilui a atenção do modelo. A busca entrega só os trechos relevantes para aquela pergunta.

**2. Qual é a diferença entre busca lexical e busca semântica?**
A lexical casa palavras iguais ("reembolso" encontra "reembolso") e falha em paráfrases ("dinheiro de volta"). A semântica compara vetores de significado, então encontra trechos sobre o mesmo assunto mesmo sem palavras em comum.

**3. Por que pergunta e chunk precisam do mesmo modelo de embeddings?**
Porque cada modelo define seu próprio espaço vetorial. Vetores de modelos diferentes não são comparáveis: a distância entre eles não significa nada. Trocar de modelo exige reindexar o acervo.

**4. O chunk mais similar sempre responde à pergunta?**
Não. Similaridade mede mesmo assunto, não resposta nem verdade. Sempre existe um chunk "mais próximo", mesmo para pergunta fora do acervo — daí o limiar e a resposta "não encontrei".

**5. Chunk menor é sempre melhor, por ser mais preciso?**
Não. Pequeno demais perde contexto e separa regra de exceção; grande demais mistura assuntos e desperdiça janela. O tamanho certo se descobre com perguntas de teste sobre o seu acervo.

**6. Citar a fonte elimina a alucinação?**
Não. O modelo pode afirmar algo que não está na fonte citada. A citação torna a afirmação conferível — e a avaliação precisa conferir justamente isso.

**7. Preciso de um banco vetorial dedicado para começar?**
Em geral, não. Se você já opera Postgres, pgvector guarda chunks, vetores e metadados num sistema só, com filtro por metadado na mesma consulta. Banco dedicado se justifica por escala ou necessidade medida.

**8. A resposta saiu errada. Por onde começo a investigar?**
Separe as metades: o chunk certo estava no top-k entregue ao LLM? Se não, o erro é de recuperação (chunking, embedding, busca). Se estava, o erro é de geração (montagem de contexto ou instrução).

## Flashcards

| Frente | Verso |
|--------|-------|
| O que significa RAG? | Geração aumentada por recuperação: buscar trechos e gerar a resposta a partir deles. |
| Quais são os dois pipelines do RAG? | Indexação (preparar o acervo) e consulta (buscar, montar contexto, gerar). |
| Para que serve o chunking? | Fatiar documentos em trechos coesos, unidade de busca, contexto e citação. |
| Busca lexical vs. semântica? | Palavras iguais vs. significado próximo via vetores. |
| Por que o mesmo modelo de embeddings? | Vetores de modelos diferentes vivem em espaços incomparáveis. |
| O que é top-k? | Os k chunks mais similares à pergunta, entregues ao LLM. |
| Para que serve o limiar de similaridade? | Abaixo dele, responder "não encontrei" em vez de forçar um trecho irrelevante. |
| Citação garante verdade? | Não; torna a afirmação conferível. A fonte citada pode não conter a afirmação. |
| Erro de recuperação ou de geração: como separar? | Chunk certo fora do top-k = recuperação; dentro e resposta errada = geração. |
| Vantagem do pgvector para quem já usa Postgres? | Vetores, texto e metadados num banco só, com filtro na mesma consulta. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-09-exercicios.md`
(gabarito em arquivo separado, na mesma pasta). Em resumo: (1) desenhar
os pipelines para um acervo dado; (2) decidir chunking com trade-offs;
(3) estender o RAG de brinquedo e montar perguntas de teste; (4)
diagnosticar erros de recuperação e de geração; (5) projetar o primeiro
RAG com JS e Postgres em arquitetura.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (2020) — o artigo que nomeou e descreveu o RAG: https://arxiv.org/abs/2005.11401
- Documentação do pgvector — instalação, tipos, operadores e índices da extensão: https://github.com/pgvector/pgvector
- Documentação de embeddings da OpenAI — como modelos de embeddings são usados para busca: https://platform.openai.com/docs/guides/embeddings
- Aula 2 — LLMs por dentro — embeddings e similaridade de cosseno, base desta aula.

## Próxima aula

Na Aula 10, "Modelo aberto ou fechado? Open-source vs. proprietário", a decisão sai da arquitetura e vai para a escolha do modelo que roda nela — incluindo rodar modelos localmente. O RAG que você desenhou aqui volta no Módulo 2, orquestrado com APIs de verdade, e no Módulo 8, como padrão arquitetural.


---

# Parte 10 de 11

# Módulo 1 — Aula 10: Modelo aberto ou fechado? Open-source vs. proprietário

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 10 — Modelo aberto ou fechado? Open-source vs. proprietário
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático
**Pré-requisitos:** Aula 2 (LLMs por dentro — transformers, embeddings e attention), em especial a visão geral de modelos proprietários e de pesos abertos apresentada no fim dela; JavaScript básico para o exemplo
**Nível:** iniciante em IA, intermediário em programação

Na Aula 2 você viu, em poucos parágrafos, que existem modelos proprietários acessados como serviço e modelos de pesos abertos executáveis na sua infraestrutura. Aqui essa visão geral vira decisão de engenharia: dado um produto, um orçamento, um tipo de dado e um time, qual arranjo escolher — e como defender a escolha com critérios, não com torcida. Nomes, versões, preços e limites mudam rápido; o que fica é o método. Onde um fato muda rápido, você verá [VERIFICAR]: confira na fonte oficial na data da decisão.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Distinguir pesos abertos de open source completo, nomeando o que pode faltar (dados de treino, código, licença permissiva).
2. Comparar fechado, aberto hospedado e local em qualidade, custo total, latência, privacidade, controle e operação.
3. Explicar conceitualmente o que são roteadores e agregadores de modelos, e o que eles resolvem e o que eles custam.
4. Explicar o que significa rodar um modelo localmente: hardware, memória, quantização, privacidade e custo.
5. Aplicar um framework de decisão com critérios ponderados e vetos a cenários concretos, justificando a recomendação.
6. Desenhar estratégia híbrida por tarefa, sem lock-in desnecessário.

## Por que isso importa

Toda aplicação com LLM começa com uma escolha econômica e jurídica: de quem é o modelo, onde ele roda e para onde vão os dados. Escolher mal cobra caro: dado sensível enviado para fora sem base legal, GPU comprada antes de validar o produto, fatura por token inviabilizando tarefa simples de alto volume, ou lock-in descoberto justamente na hora de trocar de fornecedor. E um time que acopla todo o código aos detalhes de um único fornecedor descobre o preço do lock-in justamente quando quer trocar.


## Conceitos

### Primeiro, separar três arranjos, não dois

A discussão costuma ser apresentada como uma briga de dois lados, mas na prática você decide entre pelo menos três arranjos de execução. No **modelo fechado via API**, os pesos ficam com o fornecedor; você envia texto pela rede e recebe texto, pagando pelo uso. Nos **pesos abertos hospedados**, você baixa os parâmetros do modelo e os executa numa infraestrutura sob seu controle — um servidor com GPU alugado em nuvem, uma máquina da empresa, um ambiente privado — e a sua aplicação chama esse serviço interno. No **modelo local**, os pesos rodam no próprio dispositivo ou servidor onde a aplicação vive: o notebook do desenvolvedor, o celular do usuário, um servidor na rede interna sem saída para a internet.


```mermaid
flowchart TD
    A[Decisão] --> B[Quem tem os pesos?]
    A --> C[Onde roda?]
    A --> D[Para onde vão os dados?]
    B --> B1[Fornecedor: fechado]
    B --> B2[Você baixa: pesos abertos]
    C --> C1[API externa]
    C --> C2[Sua nuvem ou servidor]
    C --> C3[Dispositivo local]
    D --> D1[Sai da sua fronteira]
    D --> D2[Fica na sua fronteira]
```

### Pesos abertos não é sinônimo de open source completo

Aqui mora a distinção conceitual mais importante da aula. Um software é open source, na definição clássica da Open Source Initiative, quando sua licença garante liberdades como usar, estudar, modificar e redistribuir, com acesso ao código-fonte. Transportando para modelos de IA, um modelo plenamente aberto teria de abrir várias camadas: os **pesos** (os parâmetros treinados), o **código** de treino e de inferência, os **dados** de treino (ou ao menos sua descrição detalhada e procedência) e uma **licença** que permita uso, modificação e redistribuição sem restrições incompatíveis com essas liberdades.

Na prática, a maioria dos modelos chamados de "abertos" abre só a primeira camada: os pesos podem ser baixados e executados, mas os dados de treino não são públicos, o código de treino pode não ser, e a licença pode impor condições — limite de uso comercial, proibição de certos usos, obrigação de atribuição, restrição a derivados, ou exigência de licença separada acima de certa escala [VERIFICAR a licença de cada modelo antes de qualquer uso comercial]. Isso não torna esses modelos ruins; torna o rótulo impreciso. O termo tecnicamente honesto é **pesos abertos** (open weights), e a pergunta de engenharia é sempre: o que exatamente foi aberto, sob quais termos? A licença importa porque pode vetar o seu uso comercial, travar derivados e mudar entre versões: leia-a, registre versão e termos como registra uma dependência, e envolva jurídico quando ela não for permissiva clássica.


### O lado fechado: o que você ganha e o que você entrega

No arranjo fechado via API, você compra um serviço pronto. As vantagens típicas são reais: acesso, em geral, aos modelos de fronteira mais capazes do momento [VERIFICAR na data da decisão, pois a liderança muda]; zero operação de GPU, fila, atualização e escala; início em minutos, pagando só pelo uso; e um fornecedor responsável por disponibilidade, segurança da infraestrutura e evolução do modelo. Para validar um produto e para times pequenos, esse arranjo costuma ser o ponto de partida certo. Em troca, os dados saem da sua fronteira sob os termos do fornecedor sobre retenção e uso para treino [VERIFICAR], a versão pode mudar ou ser descontinuada [VERIFICAR], não há offline nem inspeção de pesos, e o custo variável por token pesa quando o volume cresce numa tarefa simples.


### O lado aberto hospedado: controle com conta de operação

Hospedar pesos abertos inverte a troca. Você ganha controle: escolhe a versão exata e a congela, decide onde os dados ficam, pode ajustar o modelo aos seus dados, audita o comportamento com os mesmos pesos que rodam em produção e troca de hardware ou de nuvem sem pedir permissão. Em volume alto e estável, o custo por requisição tende a cair, porque você paga pela máquina, não por token — desde que a máquina esteja bem utilizada, ponto ao qual voltaremos.


### Rodar localmente: hardware, quantização, privacidade e custo

Rodar localmente é levar o arranjo hospedado ao extremo da proximidade: o modelo executa no dispositivo do usuário ou num servidor da rede interna. Os ganhos são os mais fortes em privacidade e independência: o dado não sai da máquina, não há custo por requisição, funciona offline e a latência não depende de rede. É o arranjo natural para dados íntimos, campo sem conectividade e protótipos sem gastar API. Mas "roda local" é relação entre modelo, quantização, contexto e hardware — e distribuir pesos grandes e suportar hardware heterogêneo também custa.

O limite é físico. Um modelo precisa caber na memória disponível — memória da GPU ou RAM do sistema — e gerar tokens rápido o bastante para a experiência não travar. De forma conceitual, o espaço ocupado pelos pesos cresce com o número de parâmetros e com a precisão numérica de cada parâmetro: guardar cada peso com menos bits ocupa menos memória. É aí que entra a **quantização**: representar os pesos com precisão reduzida (por exemplo, de 16 bits para 8 ou 4 bits por peso) para caber em hardware menor e, muitas vezes, gerar mais rápido. O custo é alguma perda de qualidade, que varia por modelo, método e tarefa — e que só a sua avaliação mede [VERIFICAR métodos e formatos suportados pela ferramenta de execução escolhida]. Além dos pesos, a memória também guarda o cache da atenção do contexto em andamento, então contexto longo consome memória extra: janela grande em hardware pequeno é uma conta que precisa fechar.


### Roteadores e agregadores: uma porta para muitos modelos

Entre você e os modelos pode existir um intermediário. Um **agregador** (ou gateway de modelos) oferece uma única API, uma única conta e um único faturamento para acessar modelos de vários fornecedores, abertos e fechados. Um **roteador** vai um passo além: decide, por regra ou por heurística, qual modelo atende cada requisição — a tarefa simples vai para o modelo barato e rápido, a difícil para o modelo capaz; se um fornecedor cai ou limita, outro assume.

Isso resolve integração única, comparação e troca com pouco atrito, resiliência e otimização de custo. Mas intermediário também é dependência: dados passam por mais uma parte, a margem entra no preço [VERIFICAR cobrança] e o roteamento automático pode trocar o modelo sem você notar. Separe sua aplicação dos fornecedores por camada fina sua, registrando modelo, versão, custo e latência por chamada. Nomes e condições mudam rápido [VERIFICAR]; o conceito fica.

### Custo total: API, GPU própria e local na mesma conta

Comparar preço por token com preço de GPU é comparar maçã com pomar. O custo que importa é o **custo total por tarefa bem-sucedida**, incluindo tudo o que cada arranjo exige. Na API, entram tokens de entrada e saída, chamadas repetidas por erro ou por qualidade insuficiente, e o custo de engenharia de prompts e validações. No hospedado, entram aluguel ou compra de GPU, energia, ociosidade (máquina ligada esperando requisição também custa), engenharia de plataforma, monitoramento e o custo de oportunidade do time. No local, entram hardware do usuário ou da empresa, distribuição e suporte, e o custo invisível de qualidade menor gerando retrabalho humano.


### Latência, qualidade e lock-in: os critérios que a fatura não mostra

Latência não é um número só: há o tempo até o primeiro token e o tempo total da resposta, e ambos dependem de rede, fila do fornecedor, tamanho do contexto, tamanho da resposta e hardware. Modelo local elimina rede, mas pode gerar devagar em hardware fraco; API de fronteira pode gerar rápido, mas soma rede e fila; hospedado perto da aplicação, com hardware folgado, pode ser o mais rápido dos três. Meça no seu cenário — latência de benchmark alheio não decide produto. **Lock-in** é o custo de sair: cresce com prompts e formatos específicos de um fornecedor e cai com camada fina de abstração, saída validada por esquema, eval portável e registro de modelo e versão por chamada. Ele também existe no mundo aberto, via licença restritiva ou stack específico.

Qualidade, idem: ranking público mede tarefas de outros. A sua é a taxa de acerto na sua tarefa, dados, idioma e formato — modelo menor bem ajustado pode vencer o de fronteira numa tarefa estreita e perder de lavada numa aberta. Monte eval honesta, rode os candidatos, só então discuta preço.


### Privacidade e compliance: onde o dado vai, quem vê, por quanto tempo

Privacidade não se resume a "mandar ou não mandar para a API". A análise completa pergunta: quais dados entram no prompt (dado pessoal? dado sensível? segredo comercial?), para onde trafegam, quem pode acessá-los, por quanto tempo ficam retidos, se são usados para treinar modelos, quais subprocessadores participam e qual é a base legal do tratamento — no Brasil, a LGPD é o marco a considerar, com apoio jurídico para o caso concreto. Um arranjo fechado com contrato adequado, retenção zero e região de processamento definida pode ser conforme; um modelo local mal protegido no dispositivo do usuário pode vazar pelo endpoint. E o inverso também é verdade: há dados que simplesmente não devem sair da fronteira da organização, e aí o arranjo externo está vetado antes de qualquer pontuação.


### Estratégia híbrida e roteamento por tarefa

Na prática, produtos maduros raramente escolhem um arranjo único para tudo. Eles roteiam por tarefa: classificação, extração e resumo curto vão para modelo pequeno, aberto ou local, barato e rápido; raciocínio difícil, código complexo e casos raros de alto valor vão para o modelo de fronteira via API; dados sensíveis ficam dentro da fronteira, dados públicos podem sair. Um classificador ou regra simples decide a rota, e uma avaliação contínua confere se a rota barata continua acertando o suficiente; quando a confiança cai, escala-se para o modelo maior.


### Framework de decisão: vetos primeiro, pesos depois, medição sempre

Juntando tudo, o método desta aula tem quatro passos. Primeiro, liste as **restrições duras (vetos)**: dado que não pode sair, offline obrigatório, licença incompatível, qualidade mínima, latência máxima, auditoria exigida. Opção vetada sai da mesa; nenhuma média ponderada compensa proibição. Segundo, defina **critérios e pesos** do cenário: qualidade na tarefa, custo total previsível, latência, privacidade, controle e facilidade de operação, com peso maior para o que realmente importa naquele contexto. Terceiro, pontue cada opção restante com **evidência sua** — avaliação própria, preço consultado na data, latência medida, licença lida — e não com reputação. Quarto, olhe a **margem**: diferença pequena é empate técnico, e empate se resolve com protótipo medido, não com planilha mais bonita.

| Critério | API proprietária (fechado) | Pesos abertos hospedados | Pesos abertos locais |
|---|---|---|---|
| Qualidade de fronteira | Tendência: mais alta [VERIFICAR] | Depende do modelo e do hardware | Limitada pelo hardware |
| Custo | Variável por token; ótimo p/ começar | Fixo de infra; vence em volume estável | Sem custo por requisição; hardware é o custo |
| Latência | Rede + fila + geração | Controlável, perto da aplicação | Sem rede; geração pode ser lenta |
| Privacidade | Dado sai; depende de contrato | Dado na sua fronteira | Dado não sai da máquina |
| Controle e versão | Do fornecedor | Seu: congela, audita, ajusta | Seu, no dispositivo |
| Facilidade de operação | Máxima | Mínima: plataforma é sua | Média: distribuição e suporte |
| Offline | Não | Só dentro da sua rede | Sim |
| Lock-in típico | Fornecedor e formatos | Licença e stack de execução | Licença e hardware dos usuários |

A tabela resume tendências: confirme cada célula no seu cenário [VERIFICAR o que muda rápido].

## Exemplo prático comentado

O exemplo executável está em `exemplos/modulo-01/aula-10/decisao-modelo.mjs` (Node.js, sem dependências). Ele implementa o framework acima: três arranjos pontuados de 1 a 5 em seis critérios, cinco cenários com pesos diferentes e vetos explícitos. As notas são ilustrativas e genéricas — tendências típicas, não medições de modelo algum — e nenhum preço é citado. O trecho central é a pontuação ponderada com veto antes da soma:

```js
function pontuar(opcao, pesos) {
  let soma = 0, pesoTotal = 0;
  const contribuicoes = [];
  for (const criterio of CRITERIOS) {
    const peso = pesos[criterio] ?? 0;
    const pontos = OPCOES[opcao][criterio] * peso;
    soma += pontos;
    pesoTotal += peso;
    contribuicoes.push({ criterio, peso, nota: OPCOES[opcao][criterio], pontos });
  }
  return { total: pesoTotal ? soma / pesoTotal : 0, contribuicoes };
}
```

Rodando o arquivo, a startup recomenda API (4,12/5); a clínica veta a API e empata tecnicamente entre hospedado (4,00) e local (3,84); alto volume e empresa regulada recomendam hospedado (3,85 e 4,16); offline só aceita local. Mesmas notas, pesos diferentes, recomendações diferentes: é a lição. No projeto real, substitua cada nota por evidência sua.

Código completo: `exemplos/modulo-01/aula-10/` (como rodar está no README da pasta).

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-10/decisao-modelo.mjs` e confira as cinco recomendações.
2. Adicione um cenário seu (o produto que você quer construir) com pesos honestos e pelo menos um veto se ele existir. Rode e leia onde a recomendação ganha e perde.
3. Mude um peso de cada vez (ex.: privacidade da startup de 1 para 5) e veja quando a recomendação vira — análise de sensibilidade.
4. Pegue um modelo de pesos abertos qualquer e leia a licença dele até o fim, listando: uso comercial permitido? Limites? Atribuição? Derivados? [VERIFICAR a versão atual dos termos]. Compare com uma licença permissiva clássica.
5. Monte uma avaliação mínima da sua tarefa: 20 casos reais com resposta esperada. É ela que pontua "qualidade".

## Armadilhas e erros comuns

- **Chamar pesos abertos de "open source" sem ler a licença:** ela pode restringir justamente o seu uso [VERIFICAR antes de uso comercial].
- **Comparar preço por token com preço de GPU:** o certo é custo total por tarefa bem-sucedida.
- **Hospedar antes de validar:** volume baixo ou instável transforma infra própria em custo fixo queimando caixa.
- **Achar que local é grátis e privado por definição:** hardware, distribuição, suporte e segurança custam; qualidade baixa gera retrabalho.
- **Usar roteador sem registrar o modelo:** sem saber quem respondeu, não há auditoria nem reprodução.
- **Decidir qualidade por ranking público:** sem eval própria, a nota de qualidade é ficção.

## Boas práticas e trade-offs

Comece pelo arranjo mais simples que respeita os vetos — em geral a API — e trate migração para aberto ou local como otimização guiada por medição, não identidade. Mantenha camada fina sua entre aplicação e modelo, com registro de modelo, versão, custo e latência por chamada; congele versões e licenças como dependências; monte a eval antes de discutir fornecedor e rode-a a cada troca. Com roteador ou agregador, leia termos de dados e cobrança [VERIFICAR]. Revisite a decisão periodicamente: preços, modelos e licenças mudam [VERIFICAR].

## Resumo da aula

Aberto ou fechado não é torcida, é decisão de engenharia com três arranjos práticos: API proprietária, pesos abertos hospedados e modelo local. Pesos abertos não significam open source completo: dados, código e licença podem estar fechados ou restritos, e a licença pode vetar o seu uso. O fechado entrega qualidade de fronteira e zero operação, cobrando em privacidade, controle e custo variável; o hospedado entrega controle e custo marginal baixo em volume, cobrando operação de plataforma; o local entrega privacidade, offline e custo zero por requisição, limitado por hardware, quantização e qualidade. Roteadores e agregadores unificam acesso e otimizam custo, ao preço de mais um intermediário para auditar. A decisão madura aplica vetos primeiro, pesos por cenário depois, notas vindas de medição própria — e, quando as tarefas variam, roteia cada uma para o arranjo certo numa estratégia híbrida.

**Depois desta aula, você deve saber fazer:** distinguir pesos abertos de open source completo e ler uma licença com olhar de produto; comparar os três arranjos em custo total, latência, privacidade, controle e operação; explicar quantização e limites de hardware do modelo local; e aplicar o framework de vetos e critérios ponderados a um cenário real, justificando a recomendação e reconhecendo empate técnico.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Pesos (parâmetros) | Os números treinados do modelo; baixá-los permite executar o modelo fora do fornecedor. |
| Pesos abertos | Modelo cujos pesos podem ser baixados e executados por terceiros, sob a licença dele. |
| Open source completo | Abertura de código, dados e pesos sob licença que garante usar, estudar, modificar e redistribuir. |
| Modelo fechado/proprietário | Modelo acessado como serviço; pesos e detalhes internos ficam com o fornecedor. |
| Licença do modelo | Termos que dizem o que você pode fazer com pesos e derivados; pode restringir uso comercial. |
| Inferência local | Executar o modelo no dispositivo ou servidor onde a aplicação vive, sem chamada externa. |
| Quantização | Representar pesos com menos bits para caber em menos memória, com possível perda de qualidade. |
| Agregador/gateway | Intermediário que oferece uma API única para modelos de vários fornecedores. |
| Roteador de modelos | Camada que escolhe qual modelo atende cada requisição, por regra, custo ou dificuldade. |
| Lock-in | Custo e atrito de trocar de fornecedor, modelo ou stack depois de adotado. |
| Custo total por tarefa | Todos os custos do arranjo divididos pelas tarefas concluídas com sucesso. |
| Veto (restrição dura) | Requisito que elimina uma opção antes de qualquer pontuação ponderada. |
| Avaliação (eval) | Conjunto de casos reais da tarefa com resultado esperado, usado para medir qualidade. |

## Perguntas e respostas

**1. Pesos abertos e open source são a mesma coisa?**
Não. Pesos abertos significa que os parâmetros podem ser baixados e executados. Open source completo exigiria também código e dados abertos sob licença permissiva. Na prática, muitos modelos abrem só os pesos, com licença própria e restritiva em algum grau [VERIFICAR por modelo].

**2. Modelo aberto é gratuito?**
Os pesos podem não custar nada para baixar, mas executar custa: hardware, energia, operação, engenharia e suporte. Em volume baixo, a API paga pode sair mais barata que a máquina própria ociosa.

**3. Quando a API proprietária costuma vencer?**
Na validação, em qualidade de fronteira, volume baixo ou imprevisível e time pequeno — se os dados puderem sair sob contrato adequado.

**4. O que a quantização faz e qual é o preço dela?**
Ela guarda cada peso com menos bits, ocupando menos memória e muitas vezes gerando mais rápido, o que viabiliza rodar localmente. O preço é alguma perda de qualidade, variável por modelo e tarefa, que só a sua avaliação mede.

**5. Para que serve um roteador ou agregador de modelos?**
Integração única, troca fácil, resiliência e rota por custo/dificuldade — ao preço de mais um intermediário e da obrigação de registrar qual modelo respondeu.

**6. Privacidade é garantida usando modelo aberto?**
Não pelo rótulo, e sim pela implantação: onde os dados trafegam, ficam e quem acessa. Pesos abertos hospedados na sua fronteira ou locais tendem a proteger mais, mas endpoint mal protegido vaza em qualquer arranjo.

**7. Como comparo custo de API com custo de GPU própria?**
Pelo custo total por tarefa bem-sucedida, no seu volume real. API vence começando; infra própria, com volume alto e máquina bem utilizada [VERIFICAR preços].

**8. O que é estratégia híbrida?**
Rotear cada tarefa para o arranjo certo: simples e volumosa para aberto/local, difícil para fronteira, sensível dentro da fronteira. Paga-se complexidade.

## Flashcards

| Frente | Verso |
|--------|-------|
| Pesos abertos = open source? | Não: pode faltar código, dados e licença permissiva. |
| O que a licença do modelo pode fazer? | Restringir uso comercial, derivados e escala; pode vetar o produto. |
| Três arranjos práticos? | API proprietária, pesos abertos hospedados, modelo local. |
| Vantagem típica do fechado? | Qualidade de fronteira e zero operação, pagando por uso. |
| Vantagem típica do hospedado? | Controle, versão congelada e custo marginal baixo em volume. |
| Vantagem típica do local? | Privacidade, offline e custo zero por requisição. |
| O que é quantização? | Pesos com menos bits: menos memória, possível perda de qualidade. |
| Agregador/roteador resolve o quê? | Integração única, troca fácil, resiliência e rota por custo/dificuldade. |
| Custo certo para comparar? | Custo total por tarefa bem-sucedida, não preço por token. |
| Primeiro passo do framework? | Vetos: restrições duras eliminam opções antes da pontuação. |
| Margem pequena na pontuação significa? | Empate técnico: decida com protótipo medido. |
| Estratégia híbrida é o quê? | Rotear cada tarefa para o arranjo certo, medindo qualidade por rota. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-10-exercicios.md`
(gabarito em arquivo separado, na mesma pasta).

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- [Open Source Initiative — The Open Source Definition](https://opensource.org/osd) — critérios clássicos do que é open source, base da distinção para pesos abertos.
- [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) — exemplo de licença permissiva clássica, para comparar com licenças próprias de modelos.
- [MIT License (OSI)](https://opensource.org/license/mit) — outra licença permissiva de referência.
- [Frantar et al., "GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers" (2022)](https://arxiv.org/abs/2210.17323) — quantização de pesos pós-treino, fundamento conceitual da seção de modelo local.
- [Kwon et al., "Efficient Memory Management for Large Language Model Serving with PagedAttention" (2023)](https://arxiv.org/abs/2309.06180) — por que servir LLM é um problema de memória (cache de atenção) e não só de cálculo.
- Documentação e termos oficiais do fornecedor ou modelo que você for adotar — preços, limites, retenção de dados, depreciação de versões e licença mudam rápido [VERIFICAR na data da decisão].

## Próxima aula

Na próxima aula, seguimos da escolha do modelo para o uso em produto. Guarde o framework — vetos, pesos, medição própria e registro —: ele volta em toda escolha de fornecedor e infraestrutura do curso.


---

# Parte 11 de 11

# Módulo 1 — Aula 11: Agentes em ação — um panorama da automação avançada

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 11 — Agentes em ação: um panorama da automação avançada
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático
**Pré-requisitos:** Aulas 1–10 deste módulo, em especial a Aula 2 (como um LLM funciona), a Aula 7 (IA no editor), a Aula 8 (panorama de MCP) e a Aula 9 (panorama de RAG); JavaScript básico
**Nível:** iniciante em IA, intermediário em programação

Última aula do Módulo 1 e, como as Aulas 8 e 9, um **panorama**: reconhecer o que é um agente, como ele decide em etapas e quando é a ferramenta certa — não construir um agente de produção, que é o Módulo 4. Agentes amarram o módulo: modelo (Aulas 2 e 3), prompts (Aula 6), IA no editor (Aula 7), conexão com sistemas (Aula 8) e conhecimento externo (Aula 9) passam a trabalhar em ciclo, com o modelo decidindo o próximo passo.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Diferenciar chatbot, workflow e agente pelo critério de quem decide o próximo passo.
2. Descrever o loop percepção → raciocínio → ação → feedback e o papel das ferramentas nele.
3. Distinguir, em visão geral, contexto, memória da tarefa e memória de longo prazo.
4. Explicar por que autonomia exige guardrails e humano no circuito.
5. Estimar como custo, latência e erro se compõem ao longo dos passos de um agente.
6. Decidir se uma tarefa pede agente, workflow ou chamada simples; situar a aula no mapa do Módulo 1 e na ponte para o Módulo 2.

## Por que isso importa

"Agente" virou a palavra da moda em IA, usada para quase tudo: de um chatbot com um botão a mais até sistemas que passam horas executando tarefas sozinhos. Para quem programa, o risco é duplo. O primeiro é comprar o rótulo: montar uma arquitetura complexa, cara e difícil de depurar para uma tarefa que uma chamada simples ao modelo — ou um script comum, sem IA nenhuma — resolveria melhor. O segundo é o oposto: tratar um agente de verdade como chatbot, sem limite de passos, sem registro do que ele fez e sem aprovação humana antes de ele apagar, enviar ou publicar alguma coisa.

Agentes que escrevem código são o exemplo mais próximo da sua rotina: você pede "corrija este bug" e recebe uma alteração pronta para revisão, com testes rodados no caminho. Entender o mecanismo muda como você delega trabalho a essas ferramentas e como julga o resultado — e é a base do Módulo 3 (MCP) e do Módulo 4 (agentes em profundidade).

## Conceitos

### Chatbot, workflow e agente: quem decide o próximo passo?

O critério é **quem controla o fluxo**. Num **chatbot**, o modelo responde e para; quem decide o depois é a pessoa. Há histórico no contexto, mas nenhuma ação sobre o mundo: só texto.

Num **workflow**, o caminho é pré-definido no código: classificar o e-mail; se for reclamação, resumir e gerar rascunho; se for orçamento, extrair os itens. O LLM entra em pontos específicos, mas ordem e desvios foram escritos por você — comportamento previsível, depuração seguindo o desenho.

Num **agente**, quem decide o próximo passo é o próprio modelo, em tempo de execução. Você entrega um objetivo ("corrija o bug do desconto e prove com os testes"), ferramentas que ele pode usar e limites; ele escolhe a sequência: rodar os testes, ler um arquivo, editar outro, rodar os testes de novo. O número de passos não é conhecido de antemão, porque depende do que ele encontrar. É essa decisão dinâmica — e não "usar ferramentas" isoladamente — que caracteriza um agente.

| | Chatbot | Workflow | Agente |
|---|---|---|---|
| Quem decide o próximo passo | A pessoa | O código (caminho fixo) | O modelo, a cada passo |
| Age sobre sistemas externos | Não | Sim, nos pontos previstos | Sim, escolhendo quando e como |
| Número de passos | 1 resposta por mensagem | Conhecido pelo desenho | Desconhecido até executar |
| Previsibilidade | Alta | Alta | Menor; varia entre execuções |
| Custo e latência típicos | Baixos | Moderados e estimáveis | Maiores e variáveis |

Na prática, os três convivem num mesmo produto. A pergunta de engenharia nunca é "agente ou nada?", e sim "quanta decisão eu preciso delegar ao modelo nesta tarefa?".

### O loop do agente: perceber, raciocinar, agir, receber feedback

Um agente trabalha em ciclo, e em cada volta quatro coisas acontecem. Na **percepção**, ele recebe o estado atual: o objetivo, o que já foi feito e o resultado da última ação. No **raciocínio**, o modelo avalia esse estado e escolhe a próxima ação — ou conclui que o objetivo foi atingido, ou que está travado. Na **ação**, a escolha é executada de verdade: uma ferramenta é chamada, um arquivo é editado. No **feedback**, o resultado volta para o contexto — a saída dos testes, o conteúdo do arquivo, o erro da API — e vira a percepção da volta seguinte.

```mermaid
flowchart TD
    O[Objetivo + limites] --> P[Percepção<br/>estado atual e histórico]
    P --> R[Raciocínio<br/>o modelo escolhe a próxima ação]
    R --> D{Objetivo atingido<br/>ou limite estourado?}
    D -->|sim| F[Fim: entrega o resultado<br/>ou devolve o controle]
    D -->|não| G[Guardrails<br/>a ação é permitida?]
    G -->|bloqueada / pede aprovação| H[Humano no circuito]
    H --> P
    G -->|permitida| A[Ação<br/>chama uma ferramenta]
    A --> FB[Feedback<br/>resultado ou erro da ferramenta]
    FB --> P
```

Dois detalhes: o raciocínio é refeito a cada volta, com informação nova — é isso que permite reagir ao imprevisto em vez de executar um roteiro cego. E o loop precisa de **critérios de parada** explícitos (objetivo atingido, limite de passos, tempo ou custo, erro repetido). Sem eles, um agente confuso entra em *runaway loop*, gastando tempo e dinheiro sem progredir. Limite de passos é parte do desenho, não detalhe.

### Ferramentas: as mãos do agente

Um LLM, sozinho, só produz texto (Aula 2). **Ferramentas** (*tools*) são as funções que o seu programa oferece ao modelo para ele agir e observar: buscar no código, ler e editar arquivos, rodar testes, consultar um banco, chamar uma API. Cada ferramenta é descrita por nome, finalidade e parâmetros; quando o modelo decide usá-la, emite uma chamada estruturada (ferramenta + argumentos), o seu código executa a função e devolve o resultado, que entra no contexto para a próxima decisão. Esse mecanismo é o *function calling* / *tool use*, aprofundado no Módulo 4; e o MCP, visto em panorama na Aula 8, é um protocolo para padronizar como essas ferramentas são oferecidas, aprofundado no Módulo 3.

A qualidade das ferramentas decide boa parte da qualidade do agente: nome claro, parâmetros bem descritos e erro informativo ("arquivo não encontrado; arquivos próximos: …") permitem ao modelo se corrigir na volta seguinte; erro mudo ("falhou") empurra para tentativa e erro, e cada tentativa custa um passo. E oferecer a ferramenta é decisão sua: um agente que só pode **consultar** pedidos é muito mais seguro que um que pode **cancelar** e **reembolsar** — a lista de ferramentas é, ela mesma, um guardrail.

### Memória e contexto, em visão geral

"Memória" de agente é um termo guarda-chuva para três coisas diferentes. A primeira é a **janela de contexto** (Aula 2): tudo o que o modelo enxerga na chamada atual — instruções, objetivo, histórico de ações e resultados. É a memória de trabalho, e tem tamanho finito: numa tarefa longa, o histórico cresce, custa mais a cada passo e eventualmente precisa ser resumido ou cortado, com perda de detalhe. A segunda é a **memória da tarefa**: o registro estruturado do que já foi feito e descoberto (arquivos lidos, hipóteses descartadas), guardado pelo programa fora do modelo e injetado no contexto conforme a necessidade. A terceira é a **memória de longo prazo**, entre tarefas e sessões: preferências do usuário, fatos sobre o projeto, lições de execuções anteriores, geralmente num banco de dados — muitas vezes com busca por significado, reaproveitando embeddings (Aula 2) e a ideia de RAG (Aula 9).

O ponto do panorama é um só: o modelo não "lembra" entre chamadas; tudo o que parece memória é o seu programa guardando informação e recolocando-a no contexto na hora certa (o como, em profundidade, é o Módulo 4). Contexto é escasso e pago por token: despejar tudo em toda chamada deixa o agente caro, lento e menos focado.

### Autonomia com guardrails e humano no circuito

Autonomia não é um interruptor, é um **grau**. Na ponta contida, o agente só sugere e a pessoa executa. Um degrau acima, ele executa ações reversíveis sozinho (ler, buscar, rodar testes, editar numa cópia de trabalho) e pede aprovação para as irreversíveis ou caras (publicar, apagar, enviar, gastar). Na ponta mais autônoma, trabalha por longos períodos e só reporta no fim — adequado apenas quando o erro é barato, detectável e reversível.

**Guardrails** são limites impostos pelo programa, não pedidos no prompt: ferramentas e arquivos permitidos, validação de argumentos, teto de passos/tempo/custo, *sandbox* para código executado e *log* das decisões. Prompt orienta o comportamento provável; guardrail impõe o possível. Ação que não pode acontecer precisa ser impossível ou bloqueada no código.

**Humano no circuito** (*human-in-the-loop*) é o desenho em que pontos de decisão voltam para a pessoa: aprovar um plano, confirmar uma ação irreversível, revisar o resultado. Coloque o humano nos pontos de maior risco e menor frequência: aprovação a cada passo destrói o ganho e treina a pessoa a aprovar sem ler; nenhuma aprovação, com efeitos reais, é apostar que o modelo não erra — e ele erra (Aula 2).

### Agentes que escrevem código: o exemplo que você já vive

O caso mais maduro de agente, para o seu dia a dia, é o **agente de codificação**. Conceitualmente — sem entrar em produtos, versões ou preços, que mudam rápido e foram tratados na Aula 7 — ele aparece em formas com autonomia crescente: a **sugestão no editor**, que completa o trecho que você escreve e não decide nada sozinha; o **chat acoplado ao projeto**, que lê arquivos indicados por você e propõe trechos para você aplicar; o **agente no editor ou no terminal**, que recebe uma tarefa ("adicione validação neste formulário e rode os testes"), explora o repositório, edita vários arquivos, executa comandos e itera sobre os erros; e o **agente em segundo plano**, que trabalha numa cópia isolada do código e devolve uma proposta de alteração pronta para revisão, como um colega abriria para você revisar.

Em todas, o loop é o mesmo — muda o tamanho da delegação e onde o humano entra. Programação é terreno favorável porque existe **feedback objetivo e barato**: compilador, testes, linter e tipos dizem, sem opinião, se a ação funcionou. Sem um verificador assim ("escreva um texto bom"), o resultado depende quase só do primeiro palpite.

Para acelerar de verdade: delegue tarefas com critério verificável ("os testes X passam", "sem mudar a API pública"), dê o contexto que um colega novo precisaria e revise lendo o diff, não só o resumo que o agente escreveu sobre si mesmo.

### O preço do loop: custo, latência e erro composto

Cada volta é uma nova chamada ao modelo, com contexto maior que o anterior. **Custo**: vinte passos são vinte chamadas com contextos crescentes — ordens de grandeza acima da resposta única de um chatbot. **Latência**: os passos são sequenciais, então o tempo soma; tarefas de agente se medem em minutos. **Erro composto**: com 95% de acerto por passo, dez passos têm 0,95¹⁰ ≈ 60% de atravessar sem desvio; com 90%, ≈ 35% (números ilustrativos, curva real). Tarefa longa pede verificadores que detectem o desvio cedo.

"Funcionou na demonstração" e "funciona de forma confiável, todo dia, a custo aceitável" são afirmações muito diferentes. A engenharia de agentes (Módulo 4) é, em boa parte, encurtar o loop, baratear cada volta e inserir verificação onde o erro composto mais morde.

### Quando agente é exagero

A decisão mais valiosa aqui é saber **não** usar um agente. Sinais de algo mais simples: caminho conhecido e fixo (workflow ou uma chamada só); resposta em texto e a pessoa decide o resto (chatbot); solução determinística barata (consulta, regra, script — IA não é obrigatória); erro caro e irreversível sem verificador; tarefa curta demais para pagar ferramentas, guardrails e logs.

Teste rápido, em três perguntas: **(1)** os passos são imprevisíveis de verdade, ou consigo desenhar o fluxo? Se consigo, workflow. **(2)** Existe feedback objetivo para se corrigir? Sem ele, o loop vira chute repetido. **(3)** O valor da tarefa paga custo, latência e revisão? Agente se justifica quando a tarefa é aberta, as etapas dependem do que for encontrado, há como verificar e o preço do loop compensa. Fora disso, é complexidade sem necessidade — e complexidade, em sistema probabilístico, cobra juros em depuração.

## Exemplo prático comentado

O exemplo é um **agente de brinquedo** em Node, sem dependências e sem LLM: `exemplos/modulo-01/aula-11/agente-de-brinquedo.mjs`. O "cérebro" é uma função de regras que escolhe a próxima ferramenta pelo estado acumulado — num agente real, esse papel é do modelo. O esqueleto é o de verdade: loop, ferramentas simuladas (`rodarTestes`, `buscarTexto`, `lerArquivo`, `aplicarPatch`), guardrail, limite de passos e log. A tarefa: corrigir um `calcularTotal` que ignora o desconto.

O coração do programa é o loop, e ele cabe em poucas linhas:

```js
for (let passo = 1; passo <= limiteDePassos; passo++) {
  const decisao = decidirProximaAcao(estado); // raciocínio
  if (decisao.tipo === "concluir") break;     // critério de parada
  const resultado = executarComGuardrail(decisao); // ação + guardrail
  registrarFeedback(estado, decisao, resultado);   // feedback -> estado
}
```

Rodando `node agente-de-brinquedo.mjs`, o log mostra a tarefa se resolvendo em etapas — cada decisão usa o feedback anterior: só depois de ver o teste falhar ele procura o código; só depois de ler o arquivo propõe o patch; e não declara vitória ao aplicar o patch, roda os testes de novo para verificar:

```text
[passo 1] decisão: antes de mexer, reproduzir a falha
[passo 1] ação: rodarTestes({})
[passo 1] feedback: FALHA — 1 teste falhou: ... esperado 90, obtido 100
[passo 2] ação: buscarTexto({"termo":"calcularTotal"})
[passo 4] ação: aplicarPatch({"caminho":"src/precos.js", ...})
[passo 5] decisão: patch aplicado; verificar se a falha sumiu
[passo 5] feedback: ok — 3 testes passaram, 0 falharam
[passo 6] CONCLUÍDO em 5 ações.
```

Na segunda execução, com limite de 3 passos, o loop é interrompido no meio e devolve o controle — parar e reportar, em vez de insistir para sempre. Detalhes no README da pasta do exemplo.

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-11/agente-de-brinquedo.mjs` e leia o log inteiro. Resultado esperado: a primeira execução conclui em 5 ações; a segunda para no limite de 3 passos, com a mensagem de interrupção.
2. Mude o limite da segunda execução de `3` para `10` e rode de novo. Resultado esperado: as duas execuções concluem — o limite era o único freio.
3. Provoque o guardrail: em `decidirProximaAcao`, troque o caminho do patch para `"src/outro.js"` e rode. Resultado esperado: feedback `BLOQUEADO pelo guardrail`, patch nunca aplicado e passos restantes consumidos tentando de novo. Desfaça ao terminar.
4. Mapeie uma execução real de um agente de codificação nas quatro etapas do loop. Onde estavam guardrails e aprovação humana?

## Armadilhas e erros comuns

- **Chamar tudo de agente:** chatbot com ferramenta ou workflow com LLM no meio não é agente. Caminho fixo no código é workflow — e isso é ótimo: mais barato, previsível e depurável.
- **Agente sem critério de parada:** sem limite de passos, tempo e custo, o agente confuso repete ações sem progredir (*runaway loop*) e a conta chega antes do resultado.
- **Guardrail só no prompt:** instruir "nunca apague arquivos" não impede a tentativa; quem impede é permissão, validação e lista de ferramentas no código.
- **Ferramentas poderosas demais, cedo demais:** escrita, exclusão e envio antes de o agente provar que acerta leitura e consulta. Comece só-leitura, meça, amplie com evidência.
- **Confiar no resumo do próprio agente:** o relatório final ("corrigi e testei") é texto gerado, não prova. Confira o diff, os testes e o log.
- **Ignorar o erro composto:** funcionar uma vez na demonstração não diz a taxa de sucesso em cem execuções. Tarefa longa sem verificador acumula desvio até o resultado ficar inutilizável.

## Boas práticas e trade-offs

Comece pelo desenho mais simples que resolve: chamada única, depois workflow, só então agente — cada degrau compra flexibilidade pagando com previsibilidade, custo e depuração. Sendo agente o desenho certo, invista nas bordas: ferramentas claras, permissão mínima, limites explícitos, log completo e humano nos pontos irreversíveis. O trade-off central é autonomia versus controle. E meça taxa de sucesso, passos médios e custo por execução: são eles que dizem se o agente paga o próprio loop.

## Resumo da aula

Um agente é um sistema em que o modelo decide, a cada passo, a próxima ação — diferente do chatbot (a pessoa conduz) e do workflow (o código fixa o caminho). Ele gira o loop percepção → raciocínio → ação → feedback, usando ferramentas e observando o resultado antes de decidir de novo. Memória é o programa recolocando informação no contexto, finito e pago por token. Autonomia é um grau, e graus maiores exigem guardrails no código e humano nos pontos irreversíveis. O loop tem preço — custo, latência e erro composto —, o que torna verificadores objetivos, como testes, o melhor amigo de um agente. E a decisão mais importante é não usar agente quando algo mais simples resolve.

**Depois desta aula, você deve saber fazer:** classificar um sistema como chatbot, workflow ou agente justificando pelo controle do fluxo; desenhar o loop de um agente com ferramentas, guardrails e critérios de parada; e defender, para uma tarefa concreta, se ela merece um agente — ou algo mais simples.

### Fechamento do Módulo 1: o mapa do que você aprendeu

O módulo construiu a base em três movimentos. **Fundamentos (Aulas 1–5):** história e contexto da IA; LLMs por dentro (tokens, embeddings, attention, contexto, alucinação); ML na web; sua primeira IA do zero em JavaScript; ML no browser em projetos reais. **Uso prático (Aulas 6–7):** prompts no básico bem feito e IA no editor. **Panoramas e escolhas (Aulas 8–11):** MCP, RAG com primeiro projeto, modelo aberto ou fechado e agentes. Cada panorama apontou para seu aprofundamento — MCP no Módulo 3, agentes no 4, RAG nos Módulos 2 e 8 — porque cada conceito é ensinado uma vez, em profundidade, no lugar certo.

### Ponte para o Módulo 2

Até aqui, você usou IA como usuário avançado. O **Módulo 2 — APIs generativas e engenharia de prompts** muda seu papel para construtor: provedores em comparação, prompts avançados, resposta previsível e barata, RAG levado a sério, erros/retries/observabilidade, LLM no seu back-end e modelos multimodais. É onde o panorama vira sistema seu, com suas regras de custo, erro e qualidade.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Agente | Sistema em que o LLM decide dinamicamente os próximos passos e o uso de ferramentas para atingir um objetivo. |
| Workflow | Sistema em que LLMs e ferramentas são orquestrados por um caminho pré-definido no código. |
| Loop do agente | Ciclo percepção → raciocínio → ação → feedback, repetido até o objetivo ou um limite. |
| Ferramenta (tool) | Função oferecida ao modelo, com nome e parâmetros descritos, para agir ou consultar sistemas externos. |
| Function calling / tool use | Mecanismo pelo qual o modelo emite uma chamada estruturada a uma ferramenta e recebe o resultado no contexto. |
| Guardrail | Limite imposto pelo programa — permissão, validação, teto de passos/custo — que restringe o que o agente pode fazer. |
| Humano no circuito | Desenho em que pontos de decisão ou aprovação voltam para uma pessoa durante a execução. |
| Runaway loop | Loop sem progresso nem critério de parada, consumindo tempo e custo até ser interrompido. |
| Erro composto | A confiabilidade total é o produto das confiabilidades por passo; tarefas longas acumulam desvio. |
| Sandbox | Ambiente isolado onde ações do agente, como executar código, rodam sem afetar o sistema real. |

## Perguntas e respostas

**1. Qual é a diferença essencial entre workflow e agente?**
Quem decide o próximo passo. No workflow, o caminho está pré-definido no código e o LLM preenche pontos específicos; no agente, o modelo escolhe dinamicamente a sequência de ações e ferramentas, e o número de passos só se conhece executando.

**2. Por que o feedback das ferramentas é tão importante?**
Porque transforma chute em correção. O resultado de cada ação — saída de teste, conteúdo de arquivo, erro de API — volta ao contexto e informa a próxima decisão. Sem feedback objetivo, o agente repete palpites; com feedback claro, detecta o desvio e se corrige no passo seguinte.

**2. O agente "lembra" da conversa anterior sozinho?**
Não. O modelo não guarda estado entre chamadas; tudo o que parece memória é o seu programa armazenando informação e recolocando-a na janela de contexto quando necessário. Contexto é finito e custa por token, então guardar e recuperar bem é parte do desenho.

**2. Por que guardrail não pode ser só uma instrução no prompt?**
Porque prompt influencia probabilidade, não garante comportamento: o modelo pode interpretar mal ou simplesmente errar. Guardrail de verdade é imposto no código — ferramenta não oferecida, argumento validado, escrita bloqueada fora da lista, limite de passos — e vale mesmo quando o modelo pede o contrário.

**2. Por que agentes de codificação funcionam relativamente bem?**
Porque programação oferece feedback objetivo e barato: compilador, testes, linter e tipos dizem sem opinião se a ação funcionou. Isso permite ao agente errar, observar e corrigir dentro do loop, em vez de depender só do primeiro palpite.

**2. Como custo e erro crescem numa tarefa de agente?**
Cada passo é uma nova chamada ao modelo, com contexto maior que o anterior, então custo e latência somam por passo. E a confiabilidade total é o produto da de cada passo: mesmo com 95% por passo, dez passos dão cerca de 60% de atravessar sem desvio — daí os verificadores no caminho.


## Flashcards

| Frente | Verso |
|--------|-------|
| Chatbot, workflow ou agente: qual o critério? | Quem decide o próximo passo: a pessoa, o código ou o modelo. |
| Quais são as quatro etapas do loop do agente? | Percepção, raciocínio, ação e feedback. |
| Por que limite de passos é obrigatório? | Sem critério de parada, o agente pode entrar em runaway loop, gastando tempo e custo sem progredir. |
| Guardrail no prompt basta? | Não: prompt orienta probabilidade; guardrail é imposto no código. |
| Onde colocar o humano no circuito? | Nos pontos irreversíveis, caros ou de alto risco — não a cada passo. |
| O que é erro composto? | A confiabilidade total é o produto da de cada passo; tarefas longas acumulam desvio. |
| Por que agente de código funciona bem? | Testes e compilador dão feedback objetivo e barato para ele se corrigir. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-11-exercicios.md`
(gabarito em arquivo separado, na mesma pasta).

## Leituras e fontes oficiais

- [Building effective agents — Anthropic](https://www.anthropic.com/engineering/building-effective-agents) — a distinção entre workflows e agentes e quando cada um vale a pena, na fonte. Consultado em 2026-12-30.
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — artigo que formaliza intercalar raciocínio e ação com observação do ambiente, base conceitual do loop desta aula. Consultado em 2026-12-30.
- [Model Context Protocol](https://modelcontextprotocol.io) — site oficial do MCP, protocolo de conexão de ferramentas visto em panorama na Aula 8 e aprofundado no Módulo 3. Consultado em 2026-12-30.

## Próxima aula

Você fechou o Módulo 1. O **Módulo 2 — APIs generativas e engenharia de prompts** começa pelo mercado de IA como serviço e por quem fornece os modelos: é onde você passa a construir com IA, controlando custo, erro e qualidade.
