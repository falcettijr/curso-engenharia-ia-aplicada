# Módulo 1 — Aula 6: Prompts que funcionam: o básico bem feito

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 6 — Prompts que funcionam: o básico bem feito
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático e os exercícios
**Pré-requisitos:** [Aula 2 — LLMs por dentro](aula-02-introducao-a-llms.md) (tokens, janela de contexto e alucinação) e JavaScript básico
**Nível:** básico — é a introdução a prompts do curso; encadeamento de prompts e templates reutilizáveis são aprofundados no Módulo 2

Estamos na metade do Módulo 1. Você já sabe, pela Aula 2, que um LLM prevê o próximo token a partir do texto que recebeu, que tudo o que ele pode considerar precisa caber na janela de contexto e que ele pode alucinar com total confiança. Esta aula transforma esse mecanismo em prática: como escrever o texto de entrada — o **prompt** — para que a continuação mais provável seja justamente a resposta que você quer. Nada de truque secreto: prompt bom é especificação boa, a mesma habilidade de escrever uma issue clara ou uma assinatura de função bem pensada.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Decompor um prompt nas cinco partes da anatomia básica: contexto, tarefa, restrições, formato de saída e exemplos.
2. Reescrever um prompt fraco identificando qual parte está faltando ou ambígua.
3. Aplicar padrões prontos de prompt para codar, debugar, documentar e aprender.
4. Pedir raciocínio passo a passo e iterar sobre a resposta em vez de recomeçar do zero.
5. Verificar a saída antes de usá-la, tratando resposta de LLM como código de um colega rápido que precisa de revisão.

## Por que isso importa

Dois desenvolvedores usam o mesmo modelo, no mesmo dia, para a mesma tarefa. Um recebe uma função pronta, no estilo do projeto, com casos de borda tratados. O outro recebe código genérico, com uma dependência que o projeto não usa, e conclui que "IA não presta para programar". Na maioria das vezes, a diferença não está no modelo: está no que cada um colocou na janela de contexto. O primeiro especificou stack, arquivo, restrições e formato; o segundo digitou "faz uma função aí" e deixou o modelo adivinhar — e adivinhar, para um previsor de tokens, significa devolver a continuação mais comum nos dados de treino, não a certa para o seu projeto.

Prompt é, portanto, uma interface de programação: você programa em linguagem natural, com a desvantagem de que o "compilador" não reclama de ambiguidade — ele preenche as lacunas em silêncio. Aprender o básico bem feito rende em tudo que vem depois no curso: na IA no editor (Aula 7), nos agentes (Aula 11) e, em profundidade, nos prompts avançados do Módulo 2.

## Conceitos

### O que um prompt é, em termos do mecanismo

Prompt é todo o texto que entra na janela de contexto antes da geração: suas instruções, o código colado, o histórico da conversa e eventuais exemplos. Pela Aula 2, você sabe que o modelo não "entende sua intenção" por trás do texto; ele condiciona a distribuição do próximo token ao texto que está lá. Cada decisão que você **não** escreve vira uma decisão que o modelo toma pela média estatística. A regra prática que organiza esta aula inteira é: **decida no prompt tudo o que você não quer que o modelo adivinhe** — sem despejar texto irrelevante, porque contexto também custa tokens e dilui o pedido.

### A anatomia de um prompt: cinco partes

Um prompt bem feito, para tarefas de desenvolvimento, costuma ter até cinco partes. Nem toda tarefa precisa das cinco, mas saber qual está faltando é o que separa "tentar de novo torcendo" de corrigir o pedido.

**1. Contexto.** O cenário: stack e versões que você usa, arquivo ou trecho envolvido, o que já existe e não deve ser refeito, para quem é a resposta. Contexto é o que tira a resposta do genérico. "Projeto Node.js, JavaScript puro, já existe `src/validadores.js` com funções puras" muda completamente o código gerado. Cole o trecho relevante, não o repositório inteiro: contexto enxuto e pertinente vence despejo, como você viu ao estudar a janela de contexto.

**2. Tarefa.** O pedido, com verbo de ação e objeto preciso: "implemente", "corrija", "explique", "documente", "compare". Uma tarefa principal por prompt. Quando o pedido vira "faz X e também Y e aproveita e Z", a resposta costuma fazer tudo pela metade. Se há várias etapas, numere-as — ou quebre em prompts separados, conferindo cada resultado antes do próximo.

**3. Restrições.** O que **não** fazer e os limites do aceitável: sem dependências novas, sem mudar a API pública, manter compatibilidade, tratar entrada vazia, não inventar função que não existe na biblioteca. Restrição explícita é o antídoto mais barato contra a resposta "quase certa": a maioria das frustrações com código gerado é uma restrição que estava só na sua cabeça.

**4. Formato de saída.** A forma da resposta: só o código, código mais explicação curta, tabela comparativa, JSON com tais campos, lista de passos, diff em vez do arquivo inteiro. Quem define o formato é você; sem isso, o modelo escolhe o formato mais comum — geralmente texto longo com código no meio, difícil de colar, revisar ou processar. Formato também é ferramenta de verificação: pedir uma tabela de casos de teste ao lado da função obriga a resposta a se expor à conferência.

**5. Exemplos (few-shot básico).** Um a três exemplos de entrada → saída mostrando o padrão esperado: o estilo de commit do seu time, o formato de log, o comportamento da função nos casos que importam. Mostrar costuma funcionar melhor que descrever, porque o modelo é, no fundo, uma máquina de continuar padrões. Sem nenhum exemplo, fala-se em *zero-shot*; com alguns, *few-shot*. Aqui ficamos no básico: poucos exemplos, escolhidos para cobrir o caso típico e um caso de borda. Exemplos ruins ou contraditórios ensinam o padrão errado com a mesma eficiência — escolha-os como escolheria testes.

Repare que nenhuma parte é "frase mágica". Papéis teatrais ("aja como um gênio...") sem contexto, tarefa e restrição não substituem especificação. Se um trecho do prompt não muda nenhuma decisão do modelo, ele é ruído ocupando tokens.

### Pedir passo a passo

Para tarefas com raciocínio — diagnosticar um bug, comparar abordagens, planejar uma refatoração — pedir que o modelo desenvolva o raciocínio em passos antes da conclusão tende a melhorar o resultado: cada token gerado entra no contexto e condiciona os seguintes, então "pensar em voz alta" dá ao modelo mais computação sequencial para chegar à resposta. Na prática: "antes de propor a correção, liste as hipóteses prováveis e o que observaria em cada uma; depois conclua". O custo é uma resposta mais longa e mais lenta; para tarefa mecânica (converter formato, gerar boilerplate), passo a passo é desperdício — peça direto. E atenção: raciocínio exibido convincente não é prova de correção; ele também é texto gerado. Serve para você auditar o caminho, não para dispensar a verificação.

### Iterar em vez de recomeçar

Raramente o primeiro prompt acerta tudo, e isso é normal: escrever prompt é um ciclo, não um tiro único. A resposta mostra o que o modelo entendeu; você corrige **a parte que faltou** — adiciona a restrição esquecida, cola o erro real, pede só o trecho alterado — e segue na mesma conversa, aproveitando o contexto já construído. Recomeçar do zero a cada tentativa joga fora esse contexto e repete os mesmos desvios. Iterar bem é dar retorno específico: "a função está certa, mas você usou uma dependência que não temos; reescreva só com a biblioteca padrão" vale mais que "não gostei, faz de novo". Se a conversa degrada — o modelo insiste num caminho errado ou o contexto enche de tentativas falhas — aí sim abra uma conversa nova, já incorporando ao prompt inicial tudo o que aprendeu nas tentativas.

```mermaid
flowchart LR
    A[Montar o prompt<br/>contexto · tarefa · restrições<br/>formato · exemplos] --> B[Resposta do modelo]
    B --> C{Verificar<br/>roda? testa?<br/>confere com a fonte?}
    C -->|não: faltou ou sobrou algo| D[Refinar uma parte<br/>do prompt ou da resposta]
    D --> B
    C -->|sim| E[Usar — e guardar<br/>o prompt que funcionou]
```

### Verificar a saída: nunca confiar cegamente

Pela Aula 2, alucinação não é defeito raro: é consequência do mecanismo. Código gerado pode chamar função inexistente, usar opção de configuração inventada ou tratar mal justamente o caso de borda que você não testou. A postura profissional é a mesma que você teria com um pull request de um colega muito rápido e muito confiante: revisar, rodar, testar. Concretamente: execute o código; rode os testes existentes e escreva os que faltam para o comportamento novo; confira nomes de API e opções na documentação oficial, não na memória do modelo; desconfie de números, datas e citações sem fonte. Pedir ao próprio modelo "revise sua resposta procurando erros" ajuda a pegar deslizes, mas não substitui execução nem fonte — quem alucinou pode alucinar a revisão também. O nível de verificação é proporcional ao risco: um script descartável pede pouco; código que vai para produção ou decisão que envolve dinheiro e segurança pede revisão completa.

### Quatro padrões prontos para o dia a dia

Os padrões abaixo são esqueletos para adaptar, não textos para copiar cegamente. Em cada um, repare onde estão contexto, tarefa, restrições, formato e exemplos.

**Codar.** Antes: `faz uma função de validar cpf`. Depois:

```text
Contexto: Node.js, JavaScript puro (ES modules), sem framework.
Já existe src/validadores.js com funções puras exportadas.
Tarefa: implemente validarCpf(cpf), retornando true só para CPFs
com dígitos verificadores válidos.
Restrições: sem dependências novas; aceite com ou sem pontuação;
rejeite sequências repetidas (111.111.111-11).
Formato: só o código da função e, abaixo, os casos de teste.
Exemplos: validarCpf("529.982.247-25") → true; ("123") → false.
```

**Debugar.** Antes: `meu código não funciona, arruma aí` (sem código, sem erro). Depois: cole o trecho mínimo que reproduz o problema, a mensagem de erro completa, o comportamento esperado e o observado, e peça hipóteses antes da correção:

```text
Contexto: [trecho mínimo]. Erro: TypeError: cannot read properties
of undefined (reading 'map'), na linha do retorno da lista.
Esperado: lista vazia quando não há itens. Observado: exceção.
Tarefa: liste as hipóteses prováveis em ordem, diga como confirmar
cada uma e só então proponha a menor correção possível.
Restrições: não reescreva o componente inteiro; não use optional
chaining para esconder o problema sem explicar a causa.
```

O detalhe que mais ajuda no debug é o que você já tentou e o que mudou recentemente — sem isso, o modelo sugere o óbvio que você já descartou.

**Documentar.** Antes: `documenta essa função`. Depois, defina público, formato e o que não inventar:

```text
Contexto: [função colada]. Quem lê é dev novo no time.
Tarefa: escreva o comentário JSDoc e um parágrafo de README.
Restrições: documente só o comportamento que está no código;
se algo estiver ambíguo, liste como pergunta em vez de inventar.
Formato: JSDoc primeiro, parágrafo depois, sem repetir o óbvio.
```

A restrição "não invente; pergunte" é essencial: sem ela, o modelo preenche lacunas de comportamento com plausibilidade — documentação errada com cara de certa.

**Aprender mais rápido.** Antes: `explica closures`. Depois, calibre nível, ancora no que você já sabe e peça verificação do seu entendimento:

```text
Contexto: programo JavaScript há 2 anos, mas nunca usei closures
de propósito. Tarefa: explique closures com um exemplo mínimo,
depois um exemplo de uso real (contador privado) e um erro comum.
Formato: explicação curta por etapa; ao final, faça-me 3 perguntas
para eu responder e você corrigir na próxima mensagem.
```

O truque aqui é fechar o ciclo: em vez de só receber texto, você responde e é corrigido — e pode pedir o mesmo conceito em outro nível ("agora como se eu já soubesse escopo léxico") conforme avança. O mesmo padrão serve para estudar uma biblioteca nova, desde que você confira a API na documentação oficial: explicação boa com método inventado é armadilha clássica.

## Exemplo prático comentado

O exemplo executável está em `exemplos/modulo-01/aula-06/construtor-prompts.mjs` (Node.js, sem dependências). Ele não chama nenhum modelo: implementa a anatomia da aula como código. A função `montarPrompt(partes)` recebe um objeto com `contexto`, `tarefa`, `restricoes`, `formato` e `exemplos` e devolve o texto final com seções rotuladas; `validarPrompt(partes)` roda um checklist de nove regras — contexto presente, tarefa com verbo de ação, uma tarefa principal, restrições, formato, exemplo, sem placeholders esquecidos, pedido de verificação e tamanho sob controle — e devolve nota e dicas acionáveis para cada item que falta.

Rodando o arquivo, o prompt fraco ("faz uma função de validar cpf aí e também um formulário") passa em apenas 2 dos 9 itens, nota 22/100; o prompt bem feito do padrão "codar" passa nos 9, nota 100/100. A leitura importante: a nota não mede beleza do texto, mede quantas decisões você tomou antes de pedir, em vez de deixar o modelo adivinhar. Checklist nenhum garante resposta certa — ele garante que o pedido está especificado; a verificação da saída continua sendo sua.

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-06/construtor-prompts.mjs` e confira as notas 22/100 e 100/100 e as dicas de cada item reprovado.
2. Edite o objeto `promptFraco` adicionando uma parte por vez (primeiro contexto, depois restrições...) e rode de novo: veja a nota subir item a item e o texto montado ganhar seções.
3. Pegue um prompt real que você usou esta semana, decomponha-o nas cinco partes num objeto novo e valide. Qual parte faltava?
4. Leve o prompt reescrito ao assistente que você usa e compare a resposta com a que você tinha obtido. Registre a diferença em uma frase.
5. Quebre o validador de propósito: deixe um `{{nome}}` esquecido no contexto e veja qual regra acusa.

## Armadilhas e erros comuns

- **Pedido vago, expectativa precisa.** "Melhora esse código" sem dizer o critério (performance? legibilidade? sem mudar comportamento?) devolve a melhoria média dos dados de treino, não a sua.
- **Despejar contexto.** Colar arquivos inteiros "por garantia" custa tokens, dilui o pedido e aumenta a chance de o modelo se apoiar no trecho errado. Cole o mínimo relevante e diga onde ele se encaixa.
- **Empilhar tarefas.** Cinco pedidos num prompt só produzem cinco respostas medianas. Uma tarefa principal; o resto vira iteração ou prompt seguinte.
- **Confiar porque "parece certo".** Fluência não é veracidade (Aula 2). Código que compila pode estar logicamente errado; API citada com confiança pode não existir. Rode, teste, confira na fonte.
- **Colar segredo no prompt.** Chaves, senhas, dados pessoais e código sigiloso enviados a um serviço externo saem do seu controle. Anonimize o trecho antes de colar; o prompt não precisa do valor real para a tarefa fazer sentido.
- **Recomeçar do zero a cada erro.** Você perde o contexto e repete o desvio. Corrija a parte que faltou na mesma conversa; conversa nova só quando ela degradou — levando o aprendizado para o prompt inicial.

## Boas práticas e trade-offs

Especifique o que muda a resposta e corte o resto: cada parte da anatomia tem custo em tokens e em seu tempo de escrita, então prompt de tarefa descartável pode ser curto, e prompt de tarefa que vai se repetir merece capricho — e ser guardado para reuso (no Módulo 2, isso vira template). Exemplos few-shot valem quando há um padrão seu a seguir; para tarefa padrão de mercado, contexto e restrições costumam bastar. Passo a passo vale para raciocínio e diagnóstico; para transformação mecânica, só encarece. Formato rígido (JSON, tabela) vale quando a saída será processada ou comparada; para exploração, formato livre rende mais. Em todos os casos, a verificação é inegociável e proporcional ao risco: quanto maior o impacto do erro, mais a resposta é tratada como rascunho até provar o contrário.

## Resumo da aula

Prompt é especificação em linguagem natural para um previsor de tokens: o que você não decide, o modelo adivinha pela média. A anatomia básica tem cinco partes — contexto, tarefa com verbo de ação, restrições, formato de saída e exemplos few-shot quando há padrão a mostrar. Para raciocínio, peça passo a passo; para o resto, peça direto. Trabalhe em ciclo: monte, receba, verifique executando e conferindo fontes, refine a parte que faltou e itere na mesma conversa. Os quatro padrões do dia a dia — codar, debugar, documentar e aprender — são a mesma anatomia com ênfases diferentes. Encadeamento de prompts e templates reutilizáveis ficam para o Módulo 2; aqui, o básico bem feito já muda o resultado.

**Depois desta aula, você deve saber fazer:** decompor e reescrever um prompt fraco nomeando a parte que falta; montar prompts de codar, debugar, documentar e aprender a partir dos padrões; e verificar qualquer saída antes de usá-la.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Prompt | Texto de entrada que condiciona a geração: instruções, contexto, exemplos e histórico. |
| Contexto (no prompt) | Cenário fornecido ao modelo: stack, trecho envolvido, o que já existe. |
| Restrições | Limites explícitos do aceitável: o que não fazer, o que preservar. |
| Formato de saída | Forma exigida da resposta: só código, tabela, JSON, lista de passos etc. |
| Zero-shot | Pedir sem nenhum exemplo de entrada → saída. |
| Few-shot | Mostrar poucos exemplos de entrada → saída para fixar o padrão esperado. |
| Passo a passo | Pedir o raciocínio desenvolvido em etapas antes da conclusão. |
| Iteração | Refinar prompt e resposta em ciclos, corrigindo a parte que faltou. |
| Verificação | Conferir a saída executando, testando e checando fontes oficiais. |

## Perguntas e respostas

**1. Prompt bom é questão de frase mágica ou de "engenharia" secreta?**
Não. É especificação: contexto, tarefa, restrições, formato e exemplos. O modelo preenche em silêncio o que você não decidiu; prompt bom é decidir antes o que importa.

**2. Preciso das cinco partes em todo prompt?**
Não. Tarefa simples e descartável pode viver de tarefa e formato. As cinco partes são um checklist de diagnóstico: quando a resposta vem errada, quase sempre uma delas faltou ou estava ambígua.

**3. Quando exemplos few-shot valem o esforço?**
Quando a saída segue um padrão seu — estilo, formato, comportamento em casos de borda — que é mais fácil mostrar que descrever. Um a três exemplos, cobrindo o caso típico e um de borda, costumam bastar no básico.

**4. Pedir passo a passo sempre melhora a resposta?**
Não. Ajuda em raciocínio e diagnóstico, porque o texto gerado condiciona os tokens seguintes. Em tarefa mecânica, só alonga e encarece. E raciocínio convincente não dispensa verificação.

**5. A resposta veio errada. Recomeço do zero?**
Em geral, não: corrija na mesma conversa a parte que faltou, com retorno específico. Conversa nova só quando o contexto degradou — e aí o prompt inicial já nasce com o que você aprendeu.

**6. Como verifico código gerado?**
Execute, rode os testes existentes, escreva testes para o comportamento novo e confira APIs na documentação oficial. Trate a saída como pull request de colega rápido e confiante: revisão proporcional ao risco.

**7. Colar mais contexto sempre ajuda?**
Não. Contexto irrelevante custa tokens, dilui o pedido e pode ancorar o modelo no trecho errado. Cole o mínimo relevante e diga onde ele se encaixa — e nunca cole segredos ou dados pessoais.

**8. O que fica para o Módulo 2?**
O avançado: encadear prompts em etapas, templates reutilizáveis com variáveis e consistência/custo em uso via API. Esta aula é o básico que esses temas pressupõem.

## Flashcards

| Frente | Verso |
|--------|-------|
| Quais são as cinco partes da anatomia do prompt? | Contexto, tarefa, restrições, formato de saída e exemplos. |
| O que acontece com o que você não especifica? | O modelo adivinha pela média dos dados de treino. |
| Zero-shot vs. few-shot? | Sem exemplos vs. com poucos exemplos de entrada → saída. |
| Quando pedir passo a passo? | Em raciocínio e diagnóstico; em tarefa mecânica, peça direto. |
| Resposta errada: recomeçar ou iterar? | Iterar corrigindo a parte que faltou; recomeçar só se o contexto degradou. |
| Como verificar código gerado? | Executar, testar e conferir APIs na documentação oficial. |
| Por que não despejar contexto? | Custa tokens, dilui o pedido e ancora no trecho errado. |
| O que nunca colar num prompt externo? | Segredos, senhas e dados pessoais — anonimize antes. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-06-exercicios.md` (gabarito em `exercicios/modulo-01/aula-06-gabarito.md`). Em resumo: reescrever prompts fracos nomeando a parte que falta, montar prompts dos quatro padrões para cenários dados, diagnosticar respostas problemáticas e validar seus prompts com o exemplo executável.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- [Guia de engenharia de prompts da OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering) — estratégias oficiais de escrita de instruções, exemplos e decomposição de tarefas.
- [Boas práticas de prompting na documentação da Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — clareza, exemplos e estruturação de prompts, na fonte do fornecedor.
- [Documentação do Gemini (Google)](https://ai.google.dev/gemini-api/docs) — padrões de instrução e exemplos na documentação oficial.

## Próxima aula

Na Aula 7 — IA no editor: acelerando o trabalho de dev — esses prompts saem da janela de conversa e entram no seu editor de código, com regras de projeto e fluxo de trabalho assistido. A anatomia que você aprendeu aqui continua valendo: o editor só muda onde o contexto é montado.
