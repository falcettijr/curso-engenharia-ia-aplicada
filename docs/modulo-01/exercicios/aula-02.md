# Exercícios interativos — Módulo 1, Aula 2: LLMs por dentro (transformers, embeddings e attention)

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-02">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Tokens não são palavras (conceitual)

Considere os trechos abaixo:

a) `const resultadoDaConsulta = await buscarUsuariosAtivos();`
b) "A reunião de amanhã foi remarcada para quinta-feira."
c) "anticonstitucionalissimamente"

1. Para cada trecho, estime se o número de tokens tende a ser maior,
   menor ou parecido com o número de palavras. Justifique.
2. Um colega pede ao modelo para contar quantas letras "s" há em
   "anticonstitucionalissimamente" e ele erra. Explique o erro usando
   o conceito de tokenização, sem dizer que o modelo "é burro".
3. Por que um prompt em português pode custar mais que o equivalente
   em inglês, mesmo com o mesmo significado?

<div class="exercicio-form" data-exercicio="aula-02-ex1">
  <label class="exercicio-rotulo" for="aula-02-ex1-resposta">Sua resposta</label>
  <textarea id="aula-02-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-02-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-02-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-02-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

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

## Exercício 2 — Similaridade de cosseno na mão (conceitual + cálculo)

Dados os vetores de brinquedo `gato = [0, 0.3, 0.95, 0.9, 0, 0]` e
`cachorro = [0, 0.4, 0.95, 0.95, 0, 0]` (dimensões da Aula 2):

1. Calcule o produto escalar dos dois vetores.
2. Calcule a norma (comprimento) de cada um.
3. Calcule a similaridade de cosseno e interprete o valor.
4. Se um terceiro vetor tivesse similaridade 0 com `gato`, o que isso
   significaria geometricamente? E similaridade −1?

<div class="exercicio-form" data-exercicio="aula-02-ex2">
  <label class="exercicio-rotulo" for="aula-02-ex2-resposta">Sua resposta</label>
  <textarea id="aula-02-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-02-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-02-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-02-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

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

## Exercício 3 — Estenda o exemplo prático (prático, com código)

Use `exemplos/modulo-01/aula-02/embeddings-e-attention.mjs`.

1. Rode o arquivo e registre os vizinhos de "rei", "gato" e
   "computador" e os pesos de attention de "ele".
2. Adicione as palavras "princesa" e "notebook" ao objeto
   `embeddings`, com valores coerentes nas seis dimensões. Rode de novo
   e anote os vizinhos de cada uma. Os resultados fazem sentido?
   Se não, ajuste os valores e explique o que mudou.
3. Teste a analogia `rainha − mulher + homem`. Qual palavra aparece?
   Isso era esperado? Por quê?
4. Na parte de attention, altere a query de "ele" para favorecer a
   dimensão "lugar/objeto" e reduzir "ser vivo". O que acontece com os
   pesos de "gato" e "telhado"? Relacione com a ideia de que contexto
   muda interpretação.

<div class="exercicio-form" data-exercicio="aula-02-ex3">
  <label class="exercicio-rotulo" for="aula-02-ex3-resposta">Sua resposta</label>
  <textarea id="aula-02-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-02-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-02-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-02-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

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

## Exercício 4 — Diagnóstico de cenários (aplicação)

Para cada cenário, identifique o conceito da aula que explica o
problema e proponha uma correção de engenharia:

a) Um chatbot de suporte inventa, com confiança, uma política de
   reembolso que a empresa nunca teve.
b) Uma aplicação cola o histórico inteiro de 200 mensagens em todo
   prompt; a conta mensal e a latência disparam.
c) Numa conversa longa, o assistente "esquece" uma instrução dada no
   início.
d) Um extrator de dados de notas fiscais, com temperatura alta, ora
   devolve JSON válido, ora devolve texto livre com valores diferentes.

<div class="exercicio-form" data-exercicio="aula-02-ex4">
  <label class="exercicio-rotulo" for="aula-02-ex4-resposta">Sua resposta</label>
  <textarea id="aula-02-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-02-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-02-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-02-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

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

## Exercício 5 — Decisões de configuração (aplicação)

Para cada tarefa, escolha temperatura (baixa, média ou alta) e
estratégia de contexto, justificando pelo mecanismo do modelo:

a) Classificar e-mails de suporte em 5 categorias fixas.
b) Gerar 10 slogans diferentes para uma campanha.
c) Responder perguntas sobre um contrato de 80 páginas fornecido pela
   empresa.
d) Conversar com um usuário sobre o pedido dele, mantendo o histórico
   da conversa atual.

<div class="exercicio-form" data-exercicio="aula-02-ex5">
  <label class="exercicio-rotulo" for="aula-02-ex5-resposta">Sua resposta</label>
  <textarea id="aula-02-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-02-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-02-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-02-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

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

## Exercício 6 — Proprietário ou pesos abertos? (decisão)

Uma clínica quer um assistente interno que resume prontuários. Os dados
não podem sair da infraestrutura da clínica. Outra empresa, uma
startup, quer o melhor modelo possível para gerar código, sem equipe
de infraestrutura. Para cada caso, indique o campo mais adequado
(proprietário via API ou pesos abertos) e dois trade-offs da escolha.
Cite um cuidado com licenças no caso dos pesos abertos.

<div class="exercicio-form" data-exercicio="aula-02-ex6">
  <label class="exercicio-rotulo" for="aula-02-ex6-resposta">Sua resposta</label>
  <textarea id="aula-02-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-02-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-02-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-02-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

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
