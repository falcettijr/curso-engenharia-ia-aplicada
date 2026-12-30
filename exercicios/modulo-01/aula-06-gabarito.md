# Gabarito — Módulo 1, Aula 6: Prompts que funcionam: o básico bem feito

Reescrita de prompt não tem resposta única. Compare a sua com as versões
comentadas abaixo pelos critérios: as partes necessárias estão presentes?
As decisões importantes foram tomadas por você, e não deixadas para o
modelo adivinhar? O formato permite verificar a resposta?

## Exercício 1 — Diagnóstico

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

## Exercício 2 — Reescreva o prompt de codar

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

## Exercício 3 — Reescreva o prompt de debugar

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

## Exercício 4 — Documentar e aprender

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

## Exercício 5 — Few-shot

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

## Exercício 6 — Valide com o exemplo executável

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

## Exercício 7 — Verificação da saída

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
