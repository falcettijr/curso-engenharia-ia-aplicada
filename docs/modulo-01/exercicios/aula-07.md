# Exercícios interativos — Módulo 1, Aula 7: IA no editor: acelerando o trabalho de dev

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-07">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Qual modo para qual tarefa?

Para cada tarefa, escolha **autocomplete**, **chat** ou **agente** e justifique em uma frase, considerando autonomia e custo de revisão:

a) Completar os próximos casos de um `switch` que segue o padrão dos casos já escritos no arquivo.
b) Entender por que uma função existente lança exceção só quando a lista vem vazia.
c) Adicionar o mesmo campo de auditoria (`criadoEm`, `atualizadoEm`) em doze modelos que seguem o mesmo padrão, com testes existentes cobrindo cada um.
d) Decidir entre duas abordagens de cache para uma tela específica, com prós e contras no contexto do projeto.
e) Reescrever o módulo de autenticação inteiro "para ficar mais moderno".

<div class="exercicio-form" data-exercicio="aula-07-ex1">
  <label class="exercicio-rotulo" for="aula-07-ex1-resposta">Sua resposta</label>
  <textarea id="aula-07-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-07-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-07-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-07-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Autocomplete.** O padrão já está no arquivo e a sugestão aparece no ponto exato; aceitar ou ignorar custa um olhar.
    b) **Chat.** É tarefa de entendimento sobre um trecho delimitado: mostrar a função, quem a chama e o erro completo, e pedir explicação antes de qualquer edição.
    c) **Agente.** Tarefa mecânica, repetida em vários arquivos, com padrão existente para imitar e testes como critério de pronto — revisando o diff arquivo a arquivo.
    d) **Chat.** É decisão, não digitação: você quer argumentos no contexto do projeto para decidir você, não uma edição automática.
    e) **Nenhum dos três, do jeito que está pedido.** Tarefa grande, vaga e em área crítica (autenticação): o diff seria irrevisável. O caminho é delimitar — primeiro entender o estado atual em modo chat, depois mudanças pequenas, testadas e revisadas uma a uma.

## Exercício 2 — Diagnosticando pelo contexto

Em cada cenário, diga o problema de contexto mais provável e a correção:

a) Você pede "corrige esse bug" e a IA devolve uma função que chama `buscarUsuarioPorEmail`, que não existe no projeto.
b) Você pede uma tela nova "igual às outras" e a IA imita o padrão de uma tela antiga, já abandonada pelo time.
c) Você cola a mensagem de erro resumida de memória ("deu erro de undefined") e a IA propõe três correções diferentes, nenhuma no lugar certo.
d) A resposta vem genérica e ignora a convenção de tratamento de erro do projeto, que está documentada no repositório mas nunca foi apresentada à ferramenta.

<div class="exercicio-form" data-exercicio="aula-07-ex2">
  <label class="exercicio-rotulo" for="aula-07-ex2-resposta">Sua resposta</label>
  <textarea id="aula-07-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-07-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-07-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-07-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Contexto de menos:** a função real não estava no contexto e o modelo inventou o nome mais plausível. Correção: indicar os arquivos relevantes (onde a busca de usuário realmente mora) e conferir no diff se tudo o que foi citado existe.
    b) **Contexto errado:** a ferramenta puxou o arquivo antigo parecido e a IA imitou o padrão abandonado. Correção: indicar explicitamente uma tela atual como referência e registrar o padrão vigente no arquivo de regras.
    c) **Contexto degradado:** erro resumido de memória perde arquivo, linha e pilha. Correção: colar a mensagem completa e o trecho envolvido; sem isso, a IA chuta.
    d) **Contexto permanente ausente:** convenção documentada para humanos não chega à ferramenta sozinha. Correção: arquivo de regras de projeto lido em toda interação — e verificação (lint/teste/revisão), porque regra não é garantia.

## Exercício 3 — Comparando ferramentas por critério

Escolha duas ferramentas de IA para programar (por exemplo, um editor generalista com assistente e um editor orientado a IA). Sem afirmar preço, plano ou recurso de memória:

a) Monte uma tabela com os critérios da aula (contexto e controle, privacidade, autonomia, integração, regras de projeto, custo e limites, facilidade de saída) e, para cada célula, escreva **o que você verificaria e onde** (fonte oficial), marcando `[VERIFICAR]` o que ainda não conferiu.
b) Descreva o teste prático que você faria com uma tarefa real sua para decidir, e qual número você mediria.
c) Diga em que situação a política de privacidade decidiria sozinha, antes de qualquer outro critério.

<div class="exercicio-form" data-exercicio="aula-07-ex3">
  <label class="exercicio-rotulo" for="aula-07-ex3-resposta">Sua resposta</label>
  <textarea id="aula-07-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-07-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-07-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-07-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Resposta aberta; o gabarito é o critério de correção:

    a) A tabela deve ter os sete critérios da aula e, em cada célula, uma verificação concreta com fonte oficial (documentação, página de preços, política de privacidade/treino) — não uma afirmação de memória. Qualquer preço, plano, limite ou recurso afirmado sem fonte e data está errado por método, mesmo se o número estiver certo hoje: marque `[VERIFICAR]`.
    b) O teste deve usar uma tarefa real e pequena do próprio projeto, o mesmo pedido e o mesmo contexto nas candidatas, medindo **tempo até o código revisado e testado** — não tempo até o primeiro código gerado. Medir só a geração premia quem gera rápido o que você demora a consertar.
    c) Quando o código é sigiloso, há dado pessoal/sensível ou a política da empresa restringe para onde o código pode ir: aí retenção, uso para treino e opção local/restritiva `[VERIFICAR]` eliminam candidatas antes de qualquer comparação de recurso ou preço.

## Exercício 4 — Regras de projeto: vagueza não orienta

Reescreva cada regra vaga como regra específica e verificável, inventando um contexto plausível de projeto e declarando-o:

a) "Escreva código limpo e siga boas práticas."
b) "Seja cuidadoso com segurança."
c) "Use a stack do projeto."
d) "Capriche nos testes."

Depois, rode o validador do exemplo sobre um arquivo com as suas versões: `node exemplos/modulo-01/aula-07/validar-regras.mjs seu-arquivo.md`. O que ele aprovou, o que ele avisou e o que ele *não* consegue conferir?

<div class="exercicio-form" data-exercicio="aula-07-ex4">
  <label class="exercicio-rotulo" for="aula-07-ex4-resposta">Sua resposta</label>
  <textarea id="aula-07-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-07-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-07-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-07-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Exemplos de reescrita (contexto declarado: API Node.js de loja, como no exemplo da aula):

    a) "Funções de regra de negócio ficam em `src/regras/` e não acessam rede nem disco; quem chama é responsável por buscar e salvar."
    b) "Segredos só de variáveis de ambiente lidas em `src/config.mjs`; nunca inclua chave, senha ou token em código, prompt ou log; toda entrada externa é validada antes do uso."
    c) "Node.js com módulos ES e biblioteca padrão; não adicione framework nem dependência nova sem justificar no resumo da mudança."
    d) "Toda função nova de regra de negócio tem teste do caso feliz e de um caso de erro; a suíte inteira (`node --test`) passa antes de concluir."

    Sobre o validador: ele aprova estrutura (seções obrigatórias, título, regras presentes) e reprova padrão de segredo; avisa regra vaga/longas e placeholders. Ele **não** confere se a regra é verdadeira para o seu projeto, se a ferramenta a lê no formato esperado `[VERIFICAR]` nem se a IA vai obedecê-la — isso é papel de lint, teste e revisão do diff.

## Exercício 5 — Revisando um diff gerado por IA

Considere este trecho proposto por uma IA para "validar o desconto de um pedido":

```js
export function aplicarDesconto(pedido, percentual) {
  const desconto = pedido.total * (percentual / 100);
  pedido.total = pedido.total - desconto;
  console.log("desconto aplicado", pedido);
  return pedido;
}
```

a) Liste pelo menos quatro problemas que uma revisão linha a linha deveria pegar (pense em casos de borda, efeitos colaterais, convenções da aula e segurança/privacidade de log).
b) Escreva os testes que você exigiria antes de aceitar, incluindo pelo menos um caso que a implementação atual reprovaria.
c) Reescreva a função corrigida e diga que regra de projeto, se existisse no arquivo, teria prevenido cada problema.

<div class="exercicio-form" data-exercicio="aula-07-ex5">
  <label class="exercicio-rotulo" for="aula-07-ex5-resposta">Sua resposta</label>
  <textarea id="aula-07-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-07-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-07-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-07-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Problemas (quatro bastam; há mais): **sem validação** — percentual negativo, maior que 100, `NaN` ou pedido sem `total` produzem resultado absurdo em silêncio; **efeito colateral** — muta o objeto recebido, surpreendendo quem chamou e dificultando teste; **`console.log` com o pedido inteiro** — viola a convenção de não logar em código commitado e pode expor dado do cliente no log; **arredondamento ignorado** — dinheiro em ponto flutuante sem regra de centavos gera divergência de cobrança; **sem limite de negócio** — nada impede desconto de 100% ou mais se a regra do negócio não permitir.
    b) Testes mínimos: desconto de 10% sobre total conhecido; 0% não altera; 100% zera (se permitido) ou é recusado (se não); percentual negativo e acima de 100 são recusados; entrada inválida (`NaN`, pedido sem total) é recusada; o objeto original não é mutado — este último reprova a implementação atual, assim como o de percentual negativo.
    c) Exemplo de correção (valida, não muta, sem log, com regra de arredondamento declarada):

    ```js
    export function aplicarDesconto(pedido, percentual) {
      if (!pedido || typeof pedido.total !== "number" || Number.isNaN(pedido.total)) {
        return { erro: "pedido inválido" };
      }
      if (typeof percentual !== "number" || percentual < 0 || percentual > 100) {
        return { erro: "percentual deve estar entre 0 e 100" };
      }
      const desconto = Math.round(pedido.total * percentual) / 100;
      return { ...pedido, total: Math.round((pedido.total - desconto) * 100) / 100 };
    }
    ```

    Regras que teriam prevenido: "toda entrada externa é validada antes do uso" (validação), "nenhum `console.log` em código commitado; dado de cliente não vai para log" (log), "funções de regra de negócio não mutam os argumentos" (efeito colateral) e "valores monetários são arredondados para centavos na borda da função" (arredondamento) — todas específicas e verificáveis, como pede a aula.

## Exercício 6 — Vibe coding: pode ou é dívida?

Para cada cenário, decida: **vibe coding aceitável**, **só com fluxo completo** (delimitar, revisar, testar) ou **não delegar sem entendimento prévio**. Justifique com custo do erro e momento em que ele aparece:

a) Protótipo descartável para mostrar a ideia de uma tela a um sócio amanhã.
b) Script pessoal que renomeia fotos numa pasta sua, com cópia de segurança.
c) Tela de login e recuperação de senha de um micro-SaaS que vai cobrar de clientes.
d) Primeira versão de um produto pequeno para validar se alguém paga, ainda sem dados reais de clientes.
e) O mesmo produto do item (d), seis meses depois, com clientes pagantes e pedidos de novas funcionalidades toda semana.
f) Migração de dados de produção gerada por IA, "porque o script rodou sem erro no ambiente de teste".

<div class="exercicio-form" data-exercicio="aula-07-ex6">
  <label class="exercicio-rotulo" for="aula-07-ex6-resposta">Sua resposta</label>
  <textarea id="aula-07-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-07-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-07-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-07-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Vibe coding aceitável.** Descartável, feedback imediato, custo do erro é refazer a demonstração.
    b) **Aceitável, com a cópia de segurança fazendo o papel de rede de proteção.** Sem cópia, renomear em massa é irreversível e pediria ao menos leitura do script e um teste numa pasta pequena.
    c) **Não delegar sem entendimento prévio.** Autenticação e recuperação de senha são onde o erro custa caro e aparece tarde (invasão, vazamento); fluxo completo, revisão especializada e testes são o mínimo — "parece funcionar" não é critério.
    d) **Aceitável para validar, com fronteira declarada:** sem dados reais e sem cobrança de verdade, a primeira versão pode nascer rápido; o que não pode é ela virar produção por inércia, sem passar por leitura, regras e testes quando os primeiros clientes chegarem.
    e) **Só com fluxo completo.** Com clientes pagantes, o código acumulado que ninguém leu vira o gargalo: cada pedido quebra algo antigo. É a dívida do vibe coding vencendo — paga-se com leitura, testes de caracterização e regras de projeto, em passos pequenos.
    f) **Não delegar sem entendimento prévio.** Migração de produção é irreversível na prática e "rodou no teste" não prova correção nos dados reais: exige leitura integral, ensaio com cópia dos dados, plano de volta e conferência dos resultados — a IA pode rascunhar, a responsabilidade e a verificação são suas.
