# Gabarito — Módulo 1, Aula 7: IA no editor: acelerando o trabalho de dev

## Exercício 1

a) **Autocomplete.** O padrão já está no arquivo e a sugestão aparece no ponto exato; aceitar ou ignorar custa um olhar.
b) **Chat.** É tarefa de entendimento sobre um trecho delimitado: mostrar a função, quem a chama e o erro completo, e pedir explicação antes de qualquer edição.
c) **Agente.** Tarefa mecânica, repetida em vários arquivos, com padrão existente para imitar e testes como critério de pronto — revisando o diff arquivo a arquivo.
d) **Chat.** É decisão, não digitação: você quer argumentos no contexto do projeto para decidir você, não uma edição automática.
e) **Nenhum dos três, do jeito que está pedido.** Tarefa grande, vaga e em área crítica (autenticação): o diff seria irrevisável. O caminho é delimitar — primeiro entender o estado atual em modo chat, depois mudanças pequenas, testadas e revisadas uma a uma.

## Exercício 2

a) **Contexto de menos:** a função real não estava no contexto e o modelo inventou o nome mais plausível. Correção: indicar os arquivos relevantes (onde a busca de usuário realmente mora) e conferir no diff se tudo o que foi citado existe.
b) **Contexto errado:** a ferramenta puxou o arquivo antigo parecido e a IA imitou o padrão abandonado. Correção: indicar explicitamente uma tela atual como referência e registrar o padrão vigente no arquivo de regras.
c) **Contexto degradado:** erro resumido de memória perde arquivo, linha e pilha. Correção: colar a mensagem completa e o trecho envolvido; sem isso, a IA chuta.
d) **Contexto permanente ausente:** convenção documentada para humanos não chega à ferramenta sozinha. Correção: arquivo de regras de projeto lido em toda interação — e verificação (lint/teste/revisão), porque regra não é garantia.

## Exercício 3

Resposta aberta; o gabarito é o critério de correção:

a) A tabela deve ter os sete critérios da aula e, em cada célula, uma verificação concreta com fonte oficial (documentação, página de preços, política de privacidade/treino) — não uma afirmação de memória. Qualquer preço, plano, limite ou recurso afirmado sem fonte e data está errado por método, mesmo se o número estiver certo hoje: marque `[VERIFICAR]`.
b) O teste deve usar uma tarefa real e pequena do próprio projeto, o mesmo pedido e o mesmo contexto nas candidatas, medindo **tempo até o código revisado e testado** — não tempo até o primeiro código gerado. Medir só a geração premia quem gera rápido o que você demora a consertar.
c) Quando o código é sigiloso, há dado pessoal/sensível ou a política da empresa restringe para onde o código pode ir: aí retenção, uso para treino e opção local/restritiva `[VERIFICAR]` eliminam candidatas antes de qualquer comparação de recurso ou preço.

## Exercício 4

Exemplos de reescrita (contexto declarado: API Node.js de loja, como no exemplo da aula):

a) "Funções de regra de negócio ficam em `src/regras/` e não acessam rede nem disco; quem chama é responsável por buscar e salvar."
b) "Segredos só de variáveis de ambiente lidas em `src/config.mjs`; nunca inclua chave, senha ou token em código, prompt ou log; toda entrada externa é validada antes do uso."
c) "Node.js com módulos ES e biblioteca padrão; não adicione framework nem dependência nova sem justificar no resumo da mudança."
d) "Toda função nova de regra de negócio tem teste do caso feliz e de um caso de erro; a suíte inteira (`node --test`) passa antes de concluir."

Sobre o validador: ele aprova estrutura (seções obrigatórias, título, regras presentes) e reprova padrão de segredo; avisa regra vaga/longas e placeholders. Ele **não** confere se a regra é verdadeira para o seu projeto, se a ferramenta a lê no formato esperado `[VERIFICAR]` nem se a IA vai obedecê-la — isso é papel de lint, teste e revisão do diff.

## Exercício 5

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

## Exercício 6

a) **Vibe coding aceitável.** Descartável, feedback imediato, custo do erro é refazer a demonstração.
b) **Aceitável, com a cópia de segurança fazendo o papel de rede de proteção.** Sem cópia, renomear em massa é irreversível e pediria ao menos leitura do script e um teste numa pasta pequena.
c) **Não delegar sem entendimento prévio.** Autenticação e recuperação de senha são onde o erro custa caro e aparece tarde (invasão, vazamento); fluxo completo, revisão especializada e testes são o mínimo — "parece funcionar" não é critério.
d) **Aceitável para validar, com fronteira declarada:** sem dados reais e sem cobrança de verdade, a primeira versão pode nascer rápido; o que não pode é ela virar produção por inércia, sem passar por leitura, regras e testes quando os primeiros clientes chegarem.
e) **Só com fluxo completo.** Com clientes pagantes, o código acumulado que ninguém leu vira o gargalo: cada pedido quebra algo antigo. É a dívida do vibe coding vencendo — paga-se com leitura, testes de caracterização e regras de projeto, em passos pequenos.
f) **Não delegar sem entendimento prévio.** Migração de produção é irreversível na prática e "rodou no teste" não prova correção nos dados reais: exige leitura integral, ensaio com cópia dos dados, plano de volta e conferência dos resultados — a IA pode rascunhar, a responsabilidade e a verificação são suas.
