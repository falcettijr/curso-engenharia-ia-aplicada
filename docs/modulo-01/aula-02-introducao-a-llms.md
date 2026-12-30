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
