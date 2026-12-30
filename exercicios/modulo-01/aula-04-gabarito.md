# Gabarito — Módulo 1, Aula 4: Sua primeira IA do zero, em JavaScript

## Exercício 1

a) **Classificação multiclasse** (maçã, laranja, limão). Features: peso, diâmetro estimado pela câmera, cor média. Erro mais caro: depende da operação — em geral, mandar fruta para a caixa errada tem custo parecido nos dois sentidos; o que importa é a acurácia geral e onde as confusões se concentram.
b) **Classificação binária** (spam / legítimo). Features: presença de palavras típicas, número de links, remetente conhecido ou não. Erro mais caro: classificar e-mail legítimo como spam (falso positivo) — a mensagem some. Precisão da classe spam é a métrica crítica.
c) **Regressão** (alvo numérico contínuo: preço). Features: área, número de quartos, bairro codificado numericamente. Erro: superestimar e subestimar têm custos diferentes conforme o uso (precificação para venda versus avaliação para financiamento); a métrica deve refletir isso, não só o erro médio.
d) **Classificação binária** (revisar / não revisar), ou multiclasse por urgência. Features: valores dos exames, idade, histórico. Erro mais caro: deixar passar um caso grave (falso negativo) — recall da classe "revisar" é a métrica crítica, mesmo ao custo de mais falsos alarmes.

## Exercício 2

1. **Leakage de normalização.** Média e desvio calculados com o teste fazem o treino "conhecer" a distribuição do teste. Aqui o efeito tende a ser pequeno, mas a avaliação deixa de ser honesta: em produção, você não terá os dados futuros para calcular estatísticas.
2. **Split sem embaralhar, com dados ordenados por classe.** O teste pode ficar com uma única classe (ou proporção muito diferente da real), medindo outra coisa que não o desempenho geral. Falta embaralhar e estratificar.
3. **Teste usado para escolher hiperparâmetros.** Ao selecionar a configuração pelo teste, ele vira validação: a escolha se ajusta àqueles exemplos específicos.
4. **Métrica otimista reportada como desempenho esperado.** Consequência dos itens anteriores: o número está inflado e não estima produção. O correto é decidir na validação e consultar o teste uma vez, no fim.
5. **Divergência treino/produção.** O modelo aprendeu com features normalizadas e recebe valores crus: as entradas ficam fora da escala conhecida e as previsões degradam em silêncio, sem erro. Pré-processamento é parte do modelo e viaja com os pesos.

## Exercício 3

a) Peso: (225 − 173) / 52 = **+1,0**. Doçura: (7,5 − 5,4) / 2,1 = **+1,0**. A fruta está um desvio-padrão acima da média nas duas features.
b) Peso: (121 − 173) / 52 = **−1,0**. Doçura: (3,3 − 5,4) / 2,1 = **−1,0**. Um desvio abaixo da média nas duas.
c) Porque média e desvio são estatísticas aprendidas dos dados. Calculá-las com validação/teste vaza a distribuição desses conjuntos para o treino (leakage) e produz uma avaliação otimista; em produção, os dados futuros não estão disponíveis para esse cálculo.
d) O significado das features muda a cada lote: a mesma fruta recebe z-scores diferentes conforme as companhias do lote, e o modelo — treinado com a escala fixa do treino — passa a operar fora do regime conhecido. As estatísticas do treino ficam congeladas e são aplicadas a cada exemplo novo.

## Exercício 4

a) Acertos: 90 + 95 = 185 de 200 → **acurácia de 92,5%**. Classes equilibradas: o baseline (sempre uma classe) acerta **50%**. O modelo está muito acima do chute.
b) Precisão de spam: dos 95 previstos como spam, 90 eram spam → 90/95 ≈ **94,7%**. Recall de spam: dos 100 spams reais, 90 foram encontrados → **90%**.
c) Quer melhorar a **precisão** de spam (menos e-mails legítimos jogados no spam — hoje são 5). Em troca, tende a cair o **recall**: sendo mais conservador para dizer "spam", mais spams escapam para a caixa de entrada (hoje são 10).
d) Acurácia: 191/200 = **95,5%**, mas o baseline de chutar sempre "legítimo" já acerta 190/200 = **95%**. O modelo agrega só 0,5 ponto sobre o chute — e pode estar perdendo quase todos os spams. Em problema desbalanceado, acurácia sem baseline e sem precisão/recall por classe engana.

## Exercício 5

a) **Overfitting** em andamento: o modelo decora o treino e a perda de validação já piora, mesmo com a acurácia estável (a perda enxerga a confiança, a acurácia só o acerto). Ação: early stopping perto da época 120; depois, avaliar menos capacidade ou mais dados.
b) **Leakage por duplicatas.** O teste continha cópias de exemplos do treino, então media memorização, não generalização. Ação: deduplicar antes do split (ou agrupar duplicatas no mesmo conjunto) e refazer a avaliação.
c) **Métrica enganosa / baseline ignorado.** Chutar a majoritária já dá 95%; 96% é ganho marginal e pode esconder recall péssimo na classe minoritária. Ação: reportar baseline, matriz de confusão e precisão/recall por classe.
d) **Experimento não reproduzível.** Sem seed fixa e sem registro de hiperparâmetros, não há como comparar configurações nem defender o melhor número. Ação: fixar seeds, registrar seed/split/hiperparâmetros/métricas de cada rodada e, se a variação for grande, usar conjuntos maiores ou validação cruzada.

## Exercício 6

a) Referência (seed 42, resultado determinístico): baseline de **33,3%**; perda de validação **1,4061** na época 0, **0,0526** na época 150 e **0,0585** na época 300; acurácia de teste de **95,6%**; matriz de confusão com 15/15 maçãs, 13/15 laranjas (2 previstas como maçã) e 15/15 limões.
b) Com **30 épocas**, o modelo já chega a 100,0% na validação e 97,8% no teste — neste problema fácil, o aprendizado essencial acontece rápido, e treinar mais não melhora a acurácia. Com **2.000 épocas**, a perda de treino cai a 0,0230 e a de validação sobe a 0,0758 (contra o mínimo de 0,0526 por volta da época 150), com o teste de volta a 95,6%: overfitting sem ganho. O early stopping pararia na região em que a perda de validação é mínima — e repare que decidir isso olhando o teste seria o erro do Exercício 2; a validação é quem manda.
c) Sem normalização, o treino **trava**: a perda estaciona em torno de 1,11 e a acurácia fica em 33,3% em todos os conjuntos — nível do baseline. O peso, na casa das centenas, satura a tanh da camada oculta (saídas coladas em −1 ou 1, derivada quase zero) e os gradientes somem. É o efeito de escala em sua forma extrema: a feature maior não só "grita", ela desliga o aprendizado.
d) O resultado muda pouco (as estatísticas de 300 e de 210 frutas são parecidas), mas o procedimento continua errado: a avaliação passa a usar informação do teste, e em produção esse cálculo é impossível com dados futuros. Leakage pequeno continua sendo leakage — e em outros problemas, com duplicatas ou features do futuro, o estrago é grande.
e) Com as seeds 7 e 123, a acurácia de teste é 97,8% nas duas, contra 95,6% da seed 42 — diferença de uma única fruta (o teste tem 45: cada uma vale ≈2,2 pontos). Conclusão: métrica de um único split pequeno é ruidosa; reporte com essa ressalva, use conjuntos maiores ou validação cruzada quando a decisão importar, e nunca escolha a seed pelo melhor número — isso é outra forma de se enganar.
