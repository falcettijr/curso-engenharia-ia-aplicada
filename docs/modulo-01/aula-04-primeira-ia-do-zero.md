# Módulo 1, Aula 4 — Sua primeira IA do zero, em JavaScript

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 4 — Sua primeira IA do zero, em JavaScript
**Duração estimada:** 30–45 minutos de leitura e estudo, mais o exemplo
**Pré-requisitos:** Aula 1 (história e contexto da IA), Aula 2 (LLMs por dentro) e [Aula 3 (tensores e redes neurais)](aula-03-fundamentos-de-web-machine-learning.md); JavaScript básico (arrays, funções, laços)
**Nível:** iniciante em machine learning, intermediário em programação

Na [Aula 3](aula-03-fundamentos-de-web-machine-learning.md) você treinou uma rede mínima para aprender XOR: quatro exemplos, uma saída, o ciclo perda → gradiente → atualização à mão. Aquilo foi o fenômeno isolado, sem atrito. Esta aula monta um **projeto de IA completo e pequeno**, de ponta a ponta, em JavaScript puro: formular o problema, preparar dados, separar treino, validação e teste, normalizar, treinar, medir com métricas honestas e fazer inferência em exemplos nunca vistos. É esse ciclo — não a arquitetura da rede — que separa "rodei um tutorial" de "sei construir um sistema de machine learning", e ele reaparece em tudo que vem depois no curso, mudando só escala e ferramentas.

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
