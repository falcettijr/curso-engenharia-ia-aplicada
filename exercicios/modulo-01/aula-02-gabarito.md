# Gabarito — Módulo 1, Aula 2: LLMs por dentro (transformers, embeddings e attention)

## Exercício 1 — Tokens não são palavras

1. a) Código: tokens tendem a ser **mais numerosos** que "palavras" —
   símbolos (`=`, `await`, parênteses, ponto e vírgula) e nomes longos
   e incomuns (`resultadoDaConsulta`, `buscarUsuariosAtivos`) quebram
   em vários pedaços. b) Português comum: tokens em número **parecido
   ou um pouco maior** que as palavras; palavras frequentes podem ser
   um token, mas acentos e formas menos comuns quebram. c) Palavra
   longa e raríssima: **muitos tokens**, pois o tokenizador não a tem
   como unidade e a fatia em pedaços pequenos.
2. O modelo recebe o texto já fatiado em tokens; as letras individuais
   podem não existir como unidades na entrada. Contar letras exige
   enxergar dentro dos tokens, algo que o mecanismo não faz
   naturalmente — ele prevê continuações plausíveis, e "quantas letras
   s" é uma tarefa de inspeção de caracteres, não de plausibilidade.
3. Tokenizadores são otimizados sobretudo para inglês: palavras
   inglesas comuns viram tokens inteiros, enquanto equivalentes em
   português, com acentos e morfologia mais rica, quebram em mais
   pedaços. Como a cobrança é por token, o mesmo significado custa
   mais. (A proporção exata varia por modelo [VERIFICAR no tokenizador
   do fornecedor].)

## Exercício 2 — Similaridade de cosseno na mão

1. Produto escalar: 0·0 + 0,3·0,4 + 0,95·0,95 + 0,9·0,95 + 0 + 0
   = 0,12 + 0,9025 + 0,855 = **1,8775**.
2. Norma de `gato`: √(0,09 + 0,9025 + 0,81) = √1,8025 ≈ **1,343**.
   Norma de `cachorro`: √(0,16 + 0,9025 + 0,9025) = √1,965 ≈ **1,402**.
3. Cosseno = 1,8775 / (1,343 × 1,402) ≈ **0,998**. Interpretação:
   vetores quase na mesma direção — significados muito próximos neste
   espaço de brinquedo (ambos animais domésticos), como mostra a saída
   do exemplo da aula.
4. Similaridade 0: vetores perpendiculares, sem relação nas dimensões
   consideradas. Similaridade −1: direções exatamente opostas,
   "significado contrário" ao longo das dimensões do espaço.

## Exercício 3 — Estenda o exemplo prático

1. Saída esperada do arquivo original: vizinhos de "rei" — rainha
   (0,855), homem (0,830), mulher (0,620); de "gato" — cachorro
   (0,998), lobo (0,788), celular (0,223); de "computador" — software
   (0,998), celular (0,943), rei (0,000). Analogia
   `rei − homem + mulher ≈ rainha` (0,997). Attention de "ele": gato
   36,4%, ele 29,5%, telhado 21,2%, demais abaixo de 5%.
2. Resposta aberta, mas coerente seria algo como
   `princesa: [0.80, 0.10, 0, 0.10, 0, 0.80]` (vizinha de rainha/rei)
   e `notebook: [0, 0, 0, 0.10, 0.95, 0]` (vizinho de computador/
   celular). Se os vizinhos não fizerem sentido, o problema está nos
   valores escolhidos: a geometria reflete exatamente as dimensões
   que você declarou — num modelo real, quem "declara" é o treino.
3. `rainha − mulher + homem ≈ rei`. Esperado: a direção
   "feminino → masculino" é a mesma nos dois pares, então a analogia
   funciona nos dois sentidos. É a mesma geometria do exemplo da aula,
   invertida.
4. Favorecer "lugar/objeto" aumenta o score Q·K de "telhado" e
   diminui o de "gato"; após o softmax, o peso migra para "telhado".
   É o brinquedo imitando o real: a interpretação de um token depende
   de quais outros tokens a attention enfatiza, e isso muda com o
   contexto (por exemplo, "ele estava quente" após falar do telhado
   ao meio-dia).

## Exercício 4 — Diagnóstico de cenários

a) **Alucinação**: sem a política real no contexto, o modelo gera a
   continuação plausível. Correção: fornecer o documento oficial no
   contexto (RAG), exigir citação do trecho e/ou restringir a resposta
   ao material fornecido, com validação.
b) **Custo/latência de contexto**: attention e cobrança crescem com os
   tokens de entrada. Correção: resumir o histórico, enviar só as
   mensagens relevantes, limitar o tamanho do prompt.
c) **Janela de contexto**: a instrução inicial saiu da janela (ou foi
   diluída num contexto gigante). Correção: manter instruções
   essenciais sempre no prompt (system prompt), resumir o histórico e
   não confiar em "memória" implícita.
d) **Temperatura inadequada**: amostragem variada demais para tarefa
   estruturada. Correção: temperatura baixa, formato de saída imposto
   e validado por esquema (JSON schema), com nova tentativa em caso de
   saída inválida.

## Exercício 5 — Decisões de configuração

a) Temperatura **baixa**; contexto enxuto (só o e-mail e as categorias).
   Classificação pede repetibilidade, não criatividade.
b) Temperatura **alta** (ou média-alta); contexto curto com o briefing.
   Variedade é o objetivo; o humano seleciona depois.
c) Temperatura **baixa**; contexto com os trechos relevantes do
   contrato recuperados (RAG), não necessariamente as 80 páginas
   inteiras — custo, latência e diluição de atenção. Exigir citação
   do trecho usado.
d) Temperatura **média**; contexto com o histórico da conversa atual,
   resumindo quando alongar, para caber na janela sem custo excessivo.

## Exercício 6 — Proprietário ou pesos abertos?

- **Clínica:** pesos abertos executados na própria infraestrutura —
  os dados não saem. Trade-offs: precisa operar GPU/monitoramento e
  pode ter modelo menos capaz que o de fronteira; em troca, controle,
  privacidade e custo previsível. Cuidado: "pesos abertos" não é
  licença livre automática — ler os termos do modelo escolhido antes
  do uso [VERIFICAR licença].
- **Startup:** modelo proprietário via API — acesso imediato aos
  modelos mais capazes, sem operar infraestrutura. Trade-offs:
  dependência do fornecedor (preço, mudanças de versão, disponibilidade)
  e envio de dados para fora; em troca, velocidade e capacidade.
