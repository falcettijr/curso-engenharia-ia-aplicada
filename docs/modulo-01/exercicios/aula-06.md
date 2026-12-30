# Exercícios interativos — Módulo 1, Aula 6: Prompts que funcionam: o básico bem feito

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-06">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Diagnóstico: qual parte falta? (conceitual)

Para cada prompt fraco abaixo, identifique quais das cinco partes da
anatomia (contexto, tarefa, restrições, formato de saída, exemplos) estão
ausentes ou ambíguas, e qual problema concreto isso tende a causar na
resposta.

a) `melhora esse código`
b) `escreve uma função que busca usuários no banco e retorna ordenado`
c) `explica recursão`
d) `documenta esse módulo, faz um texto bem completo e detalhado sobre tudo que ele faz e poderia fazer`
e) `corrige o bug da tela de login e também aproveita e refatora o CSS e adiciona dark mode`

<div class="exercicio-form" data-exercicio="aula-06-ex1">
  <label class="exercicio-rotulo" for="aula-06-ex1-resposta">Sua resposta</label>
  <textarea id="aula-06-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-06-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-06-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-06-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **`melhora esse código`** — faltam tarefa precisa (melhorar em quê:
    performance, legibilidade, segurança?), contexto (nem o código foi
    colado, no enunciado) e restrições (pode mudar comportamento? pode trocar
    dependências?). Problema típico: refatoração genérica que muda
    comportamento e não ataca o critério que você tinha em mente.
    b) **Endpoint de usuários** — falta contexto (stack, banco, arquivo,
    padrão das outras rotas), restrições (autenticação? limite de resultados?
    campos sensíveis fora da resposta?) e formato. Problema típico: código
    com framework/ORM que o projeto não usa e vazamento de campo que não
    deveria sair na API.
    c) **`explica recursão`** — falta contexto de quem aprende (nível, o que já
    sabe, para que quer) e formato. Problema típico: explicação no nível
    errado — genérica demais para quem já programa, densa demais para quem
    está começando — sem nenhum fechamento de verificação.
    d) **Documentação "bem completa... e poderia fazer"** — a tarefa convida à
    invenção: falta a restrição central de documentar só o comportamento
    presente no código e listar ambiguidades como perguntas. Problema típico:
    documentação fluente descrevendo comportamento que não existe.
    e) **Bug + refatoração + dark mode** — três tarefas empilhadas, sem
    contexto nem erro. Problema típico: tudo pela metade, diff gigante
    impossível de revisar, e o bug original sem diagnóstico.

## Exercício 2 — Reescreva o prompt de codar (aplicação)

Reescreva o prompt abaixo usando as cinco partes da anatomia. Cenário que
você pode assumir: API em Node.js com JavaScript puro, já existe
`src/rotas/pedidos.js`, e a lista de pedidos vem de um array em memória
por enquanto.

> `faz um endpoint que lista pedidos com paginação`

Sua reescrita deve deixar explícitos, no mínimo: onde o código entra, o
que a paginação recebe e devolve, o que não deve ser alterado, o formato
da resposta do assistente e um exemplo de entrada → saída.

<div class="exercicio-form" data-exercicio="aula-06-ex2">
  <label class="exercicio-rotulo" for="aula-06-ex2-resposta">Sua resposta</label>
  <textarea id="aula-06-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-06-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-06-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-06-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Uma reescrita válida (a sua pode diferir nos detalhes, não nas partes):

    ```text
    Contexto: API em Node.js, JavaScript puro (ES modules). Já existe
    src/rotas/pedidos.js exportando rotas no padrão do projeto; os pedidos
    vêm, por enquanto, de um array em memória `pedidos`.
    Tarefa: implemente GET /pedidos com paginação por query string
    (?pagina=1&porPagina=20), retornando os itens da página e o total.
    Restrições: sem dependências novas; não altere as rotas existentes;
    pagina inválida (0, negativa ou não numérica) retorna 400; porPagina
    máximo de 100.
    Formato: só o código da nova rota e, abaixo, casos de teste manuais
    (URL → resposta esperada), incluindo os casos de borda.
    Exemplos: GET /pedidos?pagina=1&porPagina=2 com 5 pedidos →
    200 { itens: [2 pedidos], total: 5, pagina: 1, porPagina: 2 };
    GET /pedidos?pagina=0 → 400.
    ```

    Critérios: contexto situa stack e arquivo; tarefa tem verbo e contrato
    (entrada/saída); restrições protegem o existente e definem os casos de
    borda; formato pede código verificável; exemplos fixam o formato da
    resposta. Se a sua versão não define o que acontece com página inválida,
    o modelo decide por você — é exatamente o tipo de lacuna a caçar.

## Exercício 3 — Reescreva o prompt de debugar (aplicação)

Um colega colou num assistente apenas isto:

> `meu formulário não salva, dá erro no console, arruma aí`

1. Liste as informações que faltam para o modelo ter chance de diagnosticar
   (pense no padrão "debugar" da aula).
2. Escreva o prompt completo que você mandaria no lugar, inventando um
   cenário plausível e coerente (trecho mínimo, erro, esperado vs.
   observado, o que já foi tentado) e pedindo hipóteses antes da correção.

<div class="exercicio-form" data-exercicio="aula-06-ex3">
  <label class="exercicio-rotulo" for="aula-06-ex3-resposta">Sua resposta</label>
  <textarea id="aula-06-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-06-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-06-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-06-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Falta tudo o que permite diagnosticar: o código (trecho mínimo que
       reproduz), a mensagem de erro completa, comportamento esperado vs.
       observado, ambiente/versões relevantes e o que já foi tentado ou mudou
       recentemente. Sem isso, o modelo só pode chutar causas genéricas.
    2. Exemplo de prompt completo:

    ```text
    Contexto: formulário em JavaScript puro; ao enviar, chamo
    salvarCliente(dados) que faz fetch POST para /clientes.
    Trecho mínimo: [código colado].
    Erro no console: TypeError: dados.endereco is undefined, na linha
    que monta o corpo da requisição.
    Esperado: salvar mesmo sem endereço (campo opcional na tela).
    Observado: exceção e nada é salvo. Começou depois que o campo
    endereço virou opcional, ontem. Já tentei inicializar o objeto
    com endereco: "" e o erro mudou de lugar.
    Tarefa: liste as hipóteses prováveis em ordem, diga como confirmar
    cada uma e só então proponha a menor correção.
    Restrições: não reescreva o formulário inteiro; não esconda o
    problema com optional chaining sem explicar a causa.
    ```

## Exercício 4 — Reescreva para documentar e para aprender (aplicação)

a) Reescreva `documenta essa função` para uma função `calcularFrete(pesoKg,
distanciaKm)` de um e-commerce, definindo público, formato e a restrição
que evita documentação inventada.
b) Reescreva `explica o que é uma Promise` para alguém que já programa
JavaScript com callbacks há um ano, de forma que a resposta termine com
verificação do entendimento de quem perguntou.

<div class="exercicio-form" data-exercicio="aula-06-ex4">
  <label class="exercicio-rotulo" for="aula-06-ex4-resposta">Sua resposta</label>
  <textarea id="aula-06-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-06-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-06-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-06-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Exemplo:

    ```text
    Contexto: função calcularFrete(pesoKg, distanciaKm) de um e-commerce
    em Node.js; quem lê é dev novo no time. [código colado]
    Tarefa: escreva o JSDoc da função e um parágrafo para o README.
    Restrições: documente só o comportamento que está no código
    (incluindo o que acontece com peso ou distância inválidos, se o
    código tratar); o que estiver ambíguo, liste como pergunta ao
    final em vez de inventar regra de negócio.
    Formato: JSDoc primeiro, parágrafo depois, perguntas por último.
    ```

    O ponto inegociável é a restrição anti-invenção com saída para a dúvida
    (perguntas), em vez de preenchimento plausível.

    b) Exemplo:

    ```text
    Contexto: programo JavaScript com callbacks há 1 ano e me perco
    quando há vários encadeados. Tarefa: explique Promise a partir
    desse ponto: o problema que ela resolve, um exemplo mínimo
    convertendo um callback que eu reconheceria, e um erro comum de
    quem está migrando. Formato: etapas curtas; ao final, faça-me
    3 perguntas sobre o que explicou, para eu responder e você
    corrigir na próxima mensagem.
    ```

## Exercício 5 — Few-shot: mostre o padrão (conceitual + prático)

Você quer que o assistente gere mensagens de commit no padrão do seu time,
mas descrever o padrão em palavras saiu confuso nas tentativas anteriores.

1. Escreva um prompt zero-shot tentando descrever o padrão e aponte onde a
   descrição fica ambígua.
2. Reescreva usando few-shot básico: 3 exemplos de mudança → mensagem,
   cobrindo um caso típico, um de correção de bug e um de borda (ex.:
   mudança só de documentação).
3. Explique por que os exemplos tendem a funcionar melhor que a descrição
   — usando o mecanismo da Aula 2, não "porque sim".

<div class="exercicio-form" data-exercicio="aula-06-ex5">
  <label class="exercicio-rotulo" for="aula-06-ex5-resposta">Sua resposta</label>
  <textarea id="aula-06-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-06-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-06-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-06-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. A descrição zero-shot típica ("mensagem curta, no imperativo, com
       prefixo do tipo da mudança...") é ambígua em quase tudo: qual prefixo,
       em que idioma, imperativo de qual verbo, limite de tamanho, entra o
       escopo entre parênteses? Cada ambiguidade vira decisão do modelo.
    2. Few-shot válido, por exemplo:

    ```text
    Gere a mensagem de commit seguindo o padrão dos exemplos.
    Mudança: adicionada rota GET /pedidos com paginação
    Mensagem: feat(pedidos): adiciona listagem paginada
    Mudança: corrigido cálculo de frete para peso acima de 30 kg
    Mensagem: fix(frete): corrige cálculo acima de 30 kg
    Mudança: atualizado README com instruções de instalação
    Mensagem: docs: atualiza instruções de instalação no README
    Agora gere para: removido campo legado da resposta de /clientes
    ```

    3. Pelo mecanismo da Aula 2, o modelo gera a continuação mais provável
       dado o contexto. Exemplos consistentes no contexto tornam o padrão
       (prefixo, escopo, idioma, tamanho) a continuação estatisticamente
       dominante — você mostra a distribuição em vez de tentar descrevê-la
       em palavras, que é onde moram as ambiguidades.

## Exercício 6 — Valide com o exemplo executável (prático, com código)

Use `exemplos/modulo-01/aula-06/construtor-prompts.mjs`.

1. Rode o arquivo e registre as notas do prompt fraco e do bem feito.
2. Transcreva sua reescrita do Exercício 2 para um objeto de partes
   (`contexto`, `tarefa`, `restricoes`, `formato`, `exemplos`), valide com
   `validarPrompt` e registre a nota. Se algum item reprovar, corrija a
   parte correspondente — não o validador — e rode de novo.
3. A nota alta garante que a resposta do modelo virá certa? Responda em
   2–3 frases, dizendo o que o checklist mede e o que continua sendo sua
   responsabilidade.

<div class="exercicio-form" data-exercicio="aula-06-ex6">
  <label class="exercicio-rotulo" for="aula-06-ex6-resposta">Sua resposta</label>
  <textarea id="aula-06-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-06-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-06-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-06-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Prompt fraco: 2/9 itens, nota 22/100. Prompt bem feito: 9/9, nota
       100/100.
    2. A nota exata depende da sua reescrita; o esperado é ficar perto do
       topo depois de corrigir os itens reprovados. Se reprovar em
       "verificação", por exemplo, provavelmente faltou pedir casos de teste
       no formato — corrija o prompt, não o validador.
    3. Não garante. O checklist mede especificação: quantas decisões você
       tomou antes de pedir. A correção da resposta continua exigindo
       verificação — executar, testar e conferir fontes. Prompt perfeito com
       saída não verificada continua sendo confiança cega, só que bem
       formatada.

## Exercício 7 — Verificação da saída (aplicação)

O assistente devolveu uma função que "funciona" no exemplo que ele mesmo
mostrou, usando um método de uma biblioteca que você não reconhece, e
afirmou que ela trata todos os casos de borda.

1. Liste, em ordem, as verificações que você faz antes de commitar esse
   código.
2. Para cada verificação, diga o que ela é capaz de pegar que as outras
   não pegam.
3. Escreva o prompt de iteração que você mandaria de volta se o método
   citado não existisse na documentação oficial — corrigindo sem
   recomeçar a conversa do zero.

<div class="exercicio-form" data-exercicio="aula-06-ex7">
  <label class="exercicio-rotulo" for="aula-06-ex7-resposta">Sua resposta</label>
  <textarea id="aula-06-ex7-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-06-ex7-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-06-ex7-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-06-ex7-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Ordem razoável: (i) ler o código procurando o que ele realmente faz,
       não o que o texto ao redor afirma; (ii) conferir o método
       desconhecido na documentação oficial da biblioteca (existe? assinatura
       e comportamento são esses?); (iii) executar com os casos do próprio
       modelo; (iv) executar com os **seus** casos de borda (vazio, limite,
       entrada inválida, o caso que motivou a tarefa); (v) rodar a suíte de
       testes existente para pegar regressão.
    2. Leitura pega divergência entre explicação e código; documentação pega
       API inventada (alucinação), que teste nenhum pega se o código nem
       roda; execução com casos do modelo pega erro grosseiro; seus casos de
       borda pegam o comportamento que importa para o seu projeto e que o
       modelo não conhecia; a suíte existente pega quebra do que já
       funcionava.
    3. Exemplo de iteração, na mesma conversa:

    ```text
    O método `biblioteca.processarTudo()` que você usou não existe na
    documentação oficial — conferi agora. Reescreva a função usando
    só os métodos documentados [cole a lista ou o trecho relevante],
    mantendo a mesma assinatura e os mesmos casos de teste. Se algo
    não der para fazer com a API real, diga explicitamente em vez de
    inventar um método.
    ```

    Repare: retorno específico, fonte conferida, escopo da correção
    delimitado e a restrição anti-invenção reforçada — sem jogar fora o
    contexto da conversa.
