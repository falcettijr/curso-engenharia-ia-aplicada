# Exercícios — Módulo 1, Aula 7: IA no editor: acelerando o trabalho de dev

Pré-requisitos: Aula 7 concluída e o exemplo `exemplos/modulo-01/aula-07/` rodando na sua máquina. Gabarito em `aula-07-gabarito.md` — tente antes de olhar.

## Exercício 1 — Qual modo para qual tarefa?

Para cada tarefa, escolha **autocomplete**, **chat** ou **agente** e justifique em uma frase, considerando autonomia e custo de revisão:

a) Completar os próximos casos de um `switch` que segue o padrão dos casos já escritos no arquivo.
b) Entender por que uma função existente lança exceção só quando a lista vem vazia.
c) Adicionar o mesmo campo de auditoria (`criadoEm`, `atualizadoEm`) em doze modelos que seguem o mesmo padrão, com testes existentes cobrindo cada um.
d) Decidir entre duas abordagens de cache para uma tela específica, com prós e contras no contexto do projeto.
e) Reescrever o módulo de autenticação inteiro "para ficar mais moderno".

## Exercício 2 — Diagnosticando pelo contexto

Em cada cenário, diga o problema de contexto mais provável e a correção:

a) Você pede "corrige esse bug" e a IA devolve uma função que chama `buscarUsuarioPorEmail`, que não existe no projeto.
b) Você pede uma tela nova "igual às outras" e a IA imita o padrão de uma tela antiga, já abandonada pelo time.
c) Você cola a mensagem de erro resumida de memória ("deu erro de undefined") e a IA propõe três correções diferentes, nenhuma no lugar certo.
d) A resposta vem genérica e ignora a convenção de tratamento de erro do projeto, que está documentada no repositório mas nunca foi apresentada à ferramenta.

## Exercício 3 — Comparando ferramentas por critério

Escolha duas ferramentas de IA para programar (por exemplo, um editor generalista com assistente e um editor orientado a IA). Sem afirmar preço, plano ou recurso de memória:

a) Monte uma tabela com os critérios da aula (contexto e controle, privacidade, autonomia, integração, regras de projeto, custo e limites, facilidade de saída) e, para cada célula, escreva **o que você verificaria e onde** (fonte oficial), marcando `[VERIFICAR]` o que ainda não conferiu.
b) Descreva o teste prático que você faria com uma tarefa real sua para decidir, e qual número você mediria.
c) Diga em que situação a política de privacidade decidiria sozinha, antes de qualquer outro critério.

## Exercício 4 — Regras de projeto: vagueza não orienta

Reescreva cada regra vaga como regra específica e verificável, inventando um contexto plausível de projeto e declarando-o:

a) "Escreva código limpo e siga boas práticas."
b) "Seja cuidadoso com segurança."
c) "Use a stack do projeto."
d) "Capriche nos testes."

Depois, rode o validador do exemplo sobre um arquivo com as suas versões: `node exemplos/modulo-01/aula-07/validar-regras.mjs seu-arquivo.md`. O que ele aprovou, o que ele avisou e o que ele *não* consegue conferir?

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

## Exercício 6 — Vibe coding: pode ou é dívida?

Para cada cenário, decida: **vibe coding aceitável**, **só com fluxo completo** (delimitar, revisar, testar) ou **não delegar sem entendimento prévio**. Justifique com custo do erro e momento em que ele aparece:

a) Protótipo descartável para mostrar a ideia de uma tela a um sócio amanhã.
b) Script pessoal que renomeia fotos numa pasta sua, com cópia de segurança.
c) Tela de login e recuperação de senha de um micro-SaaS que vai cobrar de clientes.
d) Primeira versão de um produto pequeno para validar se alguém paga, ainda sem dados reais de clientes.
e) O mesmo produto do item (d), seis meses depois, com clientes pagantes e pedidos de novas funcionalidades toda semana.
f) Migração de dados de produção gerada por IA, "porque o script rodou sem erro no ambiente de teste".
