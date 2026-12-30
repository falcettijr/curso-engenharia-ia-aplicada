# Módulo 1, Aula 7 — IA no editor: acelerando o trabalho de dev

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 7 — IA no editor: acelerando o trabalho de dev
**Duração estimada:** 35–50 minutos de leitura e estudo, mais a prática
**Pré-requisitos:** Aula 6 (Prompts que funcionam: o básico bem feito) e experiência programando em um editor de código; JavaScript básico para o exemplo
**Nível:** iniciante em IA aplicada, intermediário em programação

Na Aula 6 você aprendeu a pedir bem: dar contexto, delimitar a tarefa e especificar a resposta. Nesta aula esse prompt entra onde o trabalho acontece — o editor — completando trechos, respondendo sobre o projeto, editando vários arquivos e rodando comandos. O objetivo é usar IA no editor com critério: escolher o modo de interação, dar contexto sem vazar segredo, escrever regras que a IA segue e revisar e testar tudo o que ela gera. Ferramentas mudam rápido; critérios e fluxo de revisão, não.

## Objetivos de aprendizagem

Ao terminar esta aula, você deve ser capaz de:

1. Diferenciar os três modos de IA no editor — autocomplete, chat e agente — e escolher o modo certo para cada tarefa.
2. Explicar o que é o contexto do codebase, como a ferramenta o monta e por que contexto errado gera código errado com aparência de certo.
3. Comparar editores e assistentes de IA por critérios verificáveis, sem depender de propaganda, preço ou recurso da moda.
4. Escrever um arquivo de regras de projeto para IA que seja curto, específico e verificável.
5. Aplicar um fluxo de revisão e teste ao código gerado, tratando a saída da IA como código de um colega júnior muito rápido e muito confiante.
6. Explicar vibe coding: onde funciona, onde quebra e que dívida e riscos deixa.

## Por que isso importa

Programar envolve muito trabalho mecânico ao redor do intelectual: lembrar a assinatura de uma API, escrever código repetitivo, caçar onde uma função é usada, montar um teste parecido com os outros. Um LLM dentro do editor ataca exatamente essa camada: viu muito código, escreve rápido e não se cansa da enésima variação de um CRUD. O gargalo muda: digitar deixa de ser o limite; decidir, revisar e testar passam a ser.

O problema é que a fluência que acelera também engana. Código gerado costuma *parecer* certo — nomes plausíveis, estrutura limpa, comentários convincentes — mas o modelo não executou nada, não conhece suas regras de negócio além do que você contou e pode inventar uma função, ignorar um caso de borda ou reproduzir um padrão inseguro. Aceitar sem revisar não é ganhar velocidade: é trocar tempo de escrita por depuração futura, com juros. E se você colar no prompt uma chave de API ou dado de cliente, o vazamento já aconteceu: não há "desfazer" para informação enviada a um serviço externo.

Por isso esta aula não é um tour de ferramenta. Nomes, telas, planos e recursos mudam a cada poucos meses `[VERIFICAR: estado atual de cada ferramenta citada]`. O que permanece é o método: escolher o modo de interação, controlar o contexto, registrar as regras do projeto, revisar o diff, rodar os testes e saber quando *não* delegar.

## Conceitos

### Três modos de interação: autocomplete, chat e agente

Quase toda ferramenta de IA para programar oferece, com nomes variados, três modos de interação. A diferença entre eles é a decisão mais importante do dia a dia, porque cada modo delega uma quantidade diferente de autonomia — e exige uma quantidade diferente de revisão.

O **autocomplete** (sugestão inline ou *ghost text*) é o modo mais discreto: enquanto você digita, a IA sugere a continuação do trecho — o resto da linha, o corpo da função, o próximo item da lista — e você aceita com uma tecla ou ignora continuando a digitar. O contexto é local: o arquivo aberto, os trechos vizinhos e, dependendo da ferramenta, arquivos relacionados `[VERIFICAR]`. Brilha em código previsível a partir do entorno — repetir um padrão, preencher uma estrutura, o caso seguinte de um `switch`. O risco é pequeno, mas existe: aceitar no piloto automático um sinal trocado é um clássico.

O **chat no editor** é a conversa dentro do ambiente de desenvolvimento: você pede explicação de um trecho, uma refatoração ou cola um erro, e a IA responde e, em muitas ferramentas, propõe edições que você aplica ou descarta `[VERIFICAR]`. A diferença para um chat genérico é o contexto: a ferramenta pode incluir o arquivo aberto, a seleção e trechos do projeto — ou os que você indicar. É o modo do "me explica" e do "reescreve tratando o erro", com o controle ainda seu.

O **agente no editor** é o modo de maior autonomia: você descreve uma tarefa ("adiciona paginação nessa listagem, seguindo o padrão das outras telas") e a IA planeja, lê arquivos, edita vários deles, roda comandos e testes e itera sobre os erros, para você aprovar ou interromper. É o que mais acelera tarefas delimitadas em vários arquivos — e o que mais pode sair do trilho: editar o que não devia, enfraquecer um teste para "passar", resolver o sintoma em vez da causa. Agentes são aprofundados no Módulo 4; aqui vale o limite: maior autonomia, menor passo, revisão mais rigorosa.

Regra prática de escolha: sabe exatamente o que escrever e só falta digitar, autocomplete. Precisa entender, decidir ou transformar um trecho delimitado, chat. Tarefa mecânica, em vários arquivos, com critério claro de pronto (testes passando, padrão existente para imitar), agente — com o diff revisado arquivo a arquivo antes do commit.

```mermaid
flowchart LR
    A["Autocomplete<br/>sugere enquanto você digita"] --> B["Chat<br/>pergunta, explica, propõe edição"]
    B --> C["Agente<br/>planeja, edita, roda comandos"]
    A -.->|"autonomia e revisão necessárias crescem"| C
```

### O contexto do codebase: o que a IA sabe do seu projeto

Um LLM, sozinho, não sabe nada do seu projeto: ele conhece o que foi enviado na conversa. No editor, a ferramenta monta esse envio por você — e essa montagem é o **contexto do codebase**: os trechos do repositório (arquivos abertos, seleção, símbolos relacionados, busca interna, regras do projeto) que acompanham o pedido para o modelo responder "dentro" do projeto. Como cada ferramenta seleciona ou indexa esses trechos é detalhe que muda com o tempo `[VERIFICAR]`; o conceito é outro: **a qualidade da resposta é limitada pela qualidade do contexto**.

Daí os dois erros simétricos do começo. Contexto de menos: pedir "corrige esse bug" sem o erro, a função e quem a chama faz a IA preencher as lacunas com o padrão mais comum que conhece, que pode não ser o seu — inclusive inventando função que não existe. Contexto demais ou errado: despejar o projeto inteiro, ou deixar a ferramenta puxar um arquivo antigo e parecido, faz o modelo imitar o padrão errado com total confiança. Contexto também custa janela e pode afetar limites e preço `[VERIFICAR]`. E tudo o que entra nele sai da sua máquina para algum serviço, salvo configurações locais específicas `[VERIFICAR]`: segredo, dado pessoal ou código não autorizado não pode entrar.

Controlar contexto é decisivo: indique os arquivos relevantes, abra o arquivo certo antes de perguntar, cole o erro completo e desconfie de citação a algo que não existe no projeto. Se a IA inventou, corrija o contexto antes de repetir o pedido.

### Editores com IA: panorama e critérios de comparação

O mercado se organiza, de forma simplificada, em dois arquétipos. De um lado, o **editor generalista com assistente**: você mantém o editor que já usa — o exemplo mais comum é o VS Code — e adiciona um assistente como extensão ou recurso integrado `[VERIFICAR: recursos atuais]`. A vantagem é não trocar de ambiente; a desvantagem pode ser uma integração menos profunda. Do outro, o **editor orientado a IA**: produtos como Cursor e Windsurf colocam a conversa, a edição em vários arquivos e o contexto do projeto no centro da experiência `[VERIFICAR: posicionamento e recursos atuais]`. A vantagem tende a ser a fluidez desse fluxo; o custo é adotar um editor novo, com seu ecossistema e seu ritmo de mudança.

Repare no que esta aula *não* faz: não declara vencedor nem lista preços, planos, modelos ou recursos exclusivos. Isso muda rápido demais para um texto de curso. A pergunta certa é "qual atende aos critérios do meu trabalho, verificados hoje, na fonte oficial?":

- **Contexto e controle:** você indica arquivos, vê o que foi enviado e exclui pastas sensíveis? `[VERIFICAR]`
- **Privacidade e governança:** para onde o código vai, é retido, é usado para treino, há não retenção ou modelo local? A empresa permite? `[VERIFICAR]`
- **Modos e autonomia:** autocomplete, chat e agente no grau que você precisa, com aprovação antes de editar e rodar comandos? `[VERIFICAR]`
- **Integração:** terminal, testes, Git, depurador e a stack do seu projeto funcionam bem? `[VERIFICAR]`
- **Regras de projeto:** a ferramenta lê um arquivo de instruções do repositório e o respeita? `[VERIFICAR]`
- **Custo e limites:** preço e o que acontece quando o limite acaba, na página oficial no dia da decisão `[VERIFICAR]`.
- **Saída fácil (lock-in):** o que você perde ao trocar? Regras no repositório viajam; configuração proprietária, nem sempre.

Teste honesto vale mais que comparativo: mesma tarefa real e pequena nas candidatas, medindo tempo até o código revisado e testado — não até o primeiro gerado.

### Regras de projeto para IA: o arquivo de instruções

Se o contexto é o que a IA sabe *desta vez*, as **regras de projeto** são o que ela deve saber *sempre*: um arquivo de texto no repositório, lido pela ferramenta a cada interação, com o que um colega novo precisaria aprender — stack, estilo, como rodar testes, padrões de arquitetura, o que nunca fazer. Nome e formato exatos variam por ferramenta `[VERIFICAR]`; o conceito é um só, e o arquivo é em grande parte reaproveitável entre ferramentas. Este repositório do curso tem um arquivo assim governando como agentes produzem as aulas: mesmo mecanismo, aplicado a texto.

Regra boa tem três propriedades. É **específica**: "use `fetch` com `AbortController` e timeout de 5 s nas chamadas externas" orienta; "escreva código limpo" não, porque o modelo já acha que escreve código limpo. É **verificável**: dá para olhar o resultado e dizer se cumpriu. E é **curta**: é contexto permanente, consome janela em toda interação e, virando manual de cem páginas, dilui o essencial. Comece com uma página — contexto em três linhas, stack, comandos, convenções que mais geram retrabalho e proibições — e cresça só quando um erro se repetir: regra nova nasce de erro real, não de imaginação preventiva.

Dois cuidados: regra não é garantia — o modelo pode ignorá-la, e o crítico precisa também de lint, teste e revisão. E o arquivo, revisado em pull request, **nunca contém segredo**: tudo nele é, por desenho, enviado à ferramenta.

### O fluxo que funciona: pedir, revisar, testar

O fluxo profissional tem cinco passos. **Delimite**: uma tarefa por pedido, com critério de pronto. **Contextualize**: arquivos certos, erro completo, regras no lugar. **Gere em passo pequeno**: três edições revisáveis valem mais que uma gigante; se o diff não cabe na sua cabeça, está grande demais para aprovar. **Revise o diff inteiro**, linha a linha, como o pull request de um colega: o que mudou, o que mudou *sem você pedir*, que caso de borda ficou de fora, que dependência nova apareceu. **Teste**: suíte, lint e typecheck — e, se a IA escreveu os testes, leia as asserções, porque teste que não pode falhar não prova nada.

A IA acelera a escrita; decisões e verificação continuam suas, como um par experiente com um júnior velocíssimo. Sinal de alerta: se não consegue explicar o que o código aceito faz e por que está certo, você não revisou — só aprovou. Volte um passo e reduza a mudança.

### Vibe coding: onde funciona e onde quebra

**Vibe coding** é o nome popularizado para programar guiando a IA por descrições de alto nível e aceitando o resultado pelo comportamento aparente — "funcionou, segue" — sem ler o código gerado em detalhe. O fenômeno ficou visível com relatos de produtos pequenos, inclusive micro-SaaS, construídos rapidamente por pessoas sozinhas ou times mínimos `[VERIFICAR: relatos e números atuais — esta aula não os afirma]`. Como fenômeno, é instrutivo: o custo da primeira versão despencou. Como método profissional, tem fronteira clara.

Ele funciona onde o custo do erro é baixo e o feedback é imediato: protótipo descartável, script pessoal, página interna, exploração de biblioteca nova. Aí "funciona na minha frente" é critério suficiente, porque ninguém depende daquilo e jogar fora é barato. Ele quebra onde o erro custa caro ou aparece tarde: autenticação, pagamento, dados de clientes, regra de negócio com exceção, concorrência, segurança. O código que "parece funcionar" esconde exatamente os casos que importam — e, como ninguém leu, ninguém sabe onde estão as minas. O sintoma clássico é o projeto que anda rápido por semanas e depois trava: cada pedido quebra algo antigo e nem a IA nem o humano entendem o código acumulado. Isso é **dívida técnica**: velocidade emprestada do futuro, com juros em retrabalho.

Use a velocidade, não terceirize o entendimento: protótipo descartável pode ir no modo vibe; o que vai para produção passa pelo fluxo completo, tenha nascido como nasceu. E desconfie de relato que não conta a manutenção — a primeira versão é a parte barateada; manter e proteger continua sendo o trabalho.

## Exemplo prático comentado

O exemplo não é um programa gerado por IA, e sim a peça que torna a geração mais confiável: um arquivo de regras de projeto comentado, mais um validador em Node.js sem dependências que o lê, confere a estrutura e resume as regras. Ele mora em `exemplos/modulo-01/aula-07/`: `regras-ia-exemplo.md` (modelo comentado para adaptar), `validar-regras.mjs` (validador) e `README.md` (como rodar).

O arquivo segue a receita da aula: contexto em poucas linhas, stack, comandos, convenções específicas e proibições — incluindo nunca incluir segredo. Os comentários em HTML explicam o porquê de cada seção e são ignorados pelo validador. O trecho essencial mostra as três conferências que importam:

```js
// 1) Seções obrigatórias: sem elas, a IA não sabe testar nem o que evitar.
for (const secao of SECOES_OBRIGATORIAS) {
  if (!secoes.has(secao)) erros.push(`Seção obrigatória ausente: "## ${secao}"`);
}

// 2) Regra vaga não orienta: sinaliza termos que não são verificáveis.
if (/\b(código limpo|boas práticas|seja cuidadoso)\b/i.test(regra)) {
  avisos.push(`Regra vaga (não verificável): "${regra}"`);
}

// 3) Segredo nunca entra: padrão de chave/senha/token reprova o arquivo.
if (/(api[_-]?key|senha|password|token|secret)\s*[:=]\s*\S+/i.test(linha)) {
  erros.push(`Possível segredo na linha ${numero}: remova antes de usar.`);
}
```

O validador é propositalmente simples (regex e contagem, sem parser de Markdown): separa **erro** (estrutura quebrada, possível segredo — reprova, saída 1) de **aviso** (regra vaga ou longa) e resume as regras por seção.

Código completo: `exemplos/modulo-01/aula-07/` (como rodar está no README da pasta).

## Mão na massa

1. Rode o validador no exemplo: `node exemplos/modulo-01/aula-07/validar-regras.mjs`. Esperado: resumo por seção, nenhum erro, saída 0.
2. Copie `regras-ia-exemplo.md` para um projeto seu e reescreva cada seção com as convenções reais dele. Valide apontando para o seu arquivo: `node validar-regras.mjs caminho/do/arquivo.md`. Esperado: estrutura aprovada; avisos apontam regras a tornar específicas.
3. Quebre de propósito numa cópia: apague a seção de segurança, adicione "escreva código limpo" e uma linha falsa com cara de segredo (valor inventado, nunca real). Esperado: erro para seção ausente e possível segredo, aviso para a regra vaga, saída 1. Desfaça.
4. Instale o arquivo no seu editor, no nome/formato que a ferramenta espera `[VERIFICAR na documentação oficial]`, e peça em modo chat uma função seguindo uma convenção das regras. Esperado: a convenção respeitada sem você repeti-la — conferida no diff, não na promessa.
5. Repita tarefa parecida em modo agente, se houver, com critério de pronto e aprovação manual `[VERIFICAR]`. Revise o diff, rode os testes e anote o que as regras acertaram, o que foi ignorado e que regra nova o erro justifica. Esperado: no máximo uma ou duas regras novas, de erro real.

## Armadilhas e erros comuns

- **Colar segredo no prompt ou no contexto:** chave, senha, token, `.env` ou dado de cliente enviado à ferramenta não volta. Mostre a *forma* da configuração com valores falsos; se um segredo real já foi colado, trate como vazado: revogue e gere outro.
- **Aceitar o diff sem ler:** o código gerado parece certo, e é aí que mora o erro caro. Se não consegue explicar o que aceitou, reduza o passo até caber na sua leitura.
- **Tarefa grande demais de uma vez:** "refatora o módulo inteiro" mistura dez decisões numa aprovação só. Delimite, gere em passos pequenos, teste entre eles.
- **Contexto errado, resposta confiante:** arquivo antigo parecido ou erro resumido de memória faz a IA imitar o padrão errado. Corrija o contexto antes de repetir o pedido.
- **Confiar no teste que a própria IA escreveu:** asserção fraca passa sempre e não prova nada. Leia as asserções; no caso crítico, escreva você o teste.
- **Vibe coding em produção e ferramenta por demonstração:** protótipo descartável pode ir no "funcionou, segue"; autenticação, pagamento e dado de cliente, não. E adote ferramenta por critério verificado e tarefa real, não por recurso da moda.

## Boas práticas e trade-offs

Trate a saída da IA como código de um colega júnior muito rápido: útil, revisável e sem autoridade. Isso custa minutos de leitura por tarefa e economiza horas de depuração — troca boa quase sempre, exceto em código descartável de verdade. Invista no arquivo de regras como em documentação de onboarding: uma página bem escrita paga dividendos em toda interação, mas exige manutenção, porque regra desatualizada é seguida com confiança. Revise-a no mesmo pull request em que a stack ou as convenções mudarem.

Nos trade-offs de ferramenta não há resposta única. Editor generalista com assistente preserva seu ambiente, ao custo de integração possivelmente menos profunda; editor orientado a IA tende ao fluxo mais fluido, ao custo de trocar de ambiente `[VERIFICAR: estado atual de cada opção]`. Autonomia de agente acelera o mecânico, ao custo de revisão mais pesada — aprovação manual e passo pequeno são o que a torna utilizável. Contexto generoso ajuda até certo ponto e depois atrapalha, além de expor mais código; contexto enxuto e certo vence. E privacidade tem preço: configurações restritivas ou modelo local podem limitar recursos `[VERIFICAR]`, mas são a única opção quando a política da empresa ou a natureza do código exige — decisão anterior ao primeiro arquivo colado, não posterior.

## Resumo da aula

IA no editor aparece em três modos — autocomplete, chat e agente — com autonomia e revisão crescentes. A resposta é limitada pelo contexto do codebase: de menos faz inventar, errado faz imitar o padrão errado, e tudo nele sai da sua máquina. Editores generalistas com assistente e editores orientados a IA se comparam por critérios verificáveis na fonte oficial, nunca por demonstração. Regras de projeto funcionam quando específicas, verificáveis e curtas, sem segredo. O fluxo é delimitar, contextualizar, gerar em passo pequeno, revisar o diff e testar. Vibe coding serve para descartável; em produção vira dívida técnica e risco de segurança.

**Depois desta aula, você deve saber fazer:** escolher entre autocomplete, chat e agente para uma tarefa dada; montar e corrigir o contexto de um pedido; comparar duas ferramentas pelos critérios da aula, marcando o que precisa verificar; escrever e validar um arquivo de regras de projeto; revisar e testar código gerado antes de aceitar; e dizer, para um cenário concreto, se vibe coding é aceitável ou é dívida anunciada.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Autocomplete | Sugestão inline da IA enquanto você digita, aceita ou ignorada no ponto em que aparece. |
| Chat no editor | Conversa com a IA dentro do ambiente de desenvolvimento, com contexto do projeto e edições propostas para você aplicar. |
| Agente no editor | Modo em que a IA planeja e executa uma tarefa em vários passos — ler, editar, rodar comandos — sob sua supervisão. |
| Contexto do codebase | Trechos do repositório que a ferramenta envia ao modelo junto do pedido para ele responder dentro do projeto. |
| Regras de projeto | Arquivo de instruções no repositório, lido pela ferramenta em toda interação, com convenções, comandos e proibições do projeto. |
| Diff | Conjunto de alterações propostas ou feitas no código, mostrado linha a linha para revisão antes do commit. |
| Vibe coding | Programar guiando a IA por descrições de alto nível e aceitando o resultado pelo comportamento aparente, sem ler o código em detalhe. |
| Dívida técnica | Custo futuro de uma decisão ou código mal compreendido hoje, pago depois em retrabalho e depuração. |
| Lock-in | Dependência que torna caro trocar de ferramenta. |

## Perguntas e respostas

**1. Qual é a diferença prática entre autocomplete, chat e agente?**
Autonomia: o autocomplete sugere e você decide trecho a trecho; o chat propõe edições que você aplica; o agente executa a tarefa em vários passos. Maior autonomia, menor passo e revisão mais rigorosa.

**2. Por que a IA inventou uma função que não existe no projeto?**
O contexto provavelmente não mostrou a função real e o modelo preencheu a lacuna com o nome mais plausível. Indique os arquivos certos e confira no diff se o citado existe.

**3. VS Code com assistente, Cursor ou Windsurf: qual é o melhor?**
A aula não declara vencedor: recursos, planos e preços mudam rápido `[VERIFICAR]`. Compare pelos critérios, na fonte oficial, testando com tarefa real e medindo tempo até o código revisado e testado.

**4. O que faz uma regra de projeto ser boa?**
Ser específica, verificável e curta — e nascer de erro real repetido. "Toda função nova de regra de negócio tem teste" orienta; "código limpo" não.

**5. Regra no arquivo garante obediência?**
Não. O modelo pode ignorá-la, sobretudo em pedidos longos ou contraditórios. O crítico precisa também de lint, teste e revisão humana.

**6. Posso colar meu `.env` para a IA ajudar a configurar?**
Não. Segredo enviado a serviço externo é tratado como vazado. Mostre a forma com valores falsos; se já colou um real, revogue e gere outro.

**7. Vibe coding é proibido?**
Não: cabe onde o erro custa pouco e o feedback é imediato. Quebra em produção, autenticação, pagamento e dados de clientes, onde "parece funcionar" esconde os casos que importam.

**8. Como sei que revisei de verdade?**
Você explica com suas palavras o que o código faz, por que está certo e que borda ele trata — e os testes, com asserções lidas, passam. Sem isso, só aprovou.

## Flashcards

| Frente | Verso |
|--------|-------|
| Três modos de IA no editor, em ordem de autonomia? | Autocomplete, chat e agente. |
| O que limita a qualidade da resposta no editor? | A qualidade do contexto do codebase enviado ao modelo. |
| Três propriedades de uma regra de projeto boa? | Específica, verificável e curta. |
| O que nunca entra em prompt, contexto ou arquivo de regras? | Segredo: chave, senha, token e dado sensível. |
| Colei um segredo real na IA. E agora? | Trate como vazado: revogue e gere outro. |
| Fluxo profissional em cinco passos? | Delimitar, contextualizar, gerar em passo pequeno, revisar o diff, testar. |
| Sinal de que você não revisou o código aceito? | Não conseguir explicar o que ele faz e por que está certo. |
| Onde vibe coding funciona? | Protótipo descartável, script pessoal e exploração de baixo custo de erro. |
| Onde vibe coding quebra? | Produção, autenticação, pagamento e dados de clientes. |
| Como comparar editores com IA sem cair em propaganda? | Por critérios verificáveis, na fonte oficial, testando com tarefa real. |

## Exercícios

Exercícios: `exercicios/modulo-01/aula-07-exercicios.md` (gabarito separado). Em resumo: escolher o modo de interação, diagnosticar pelo contexto, comparar ferramentas por critério, validar regras, revisar diff gerado e julgar cenários de vibe coding.

## Leituras e fontes oficiais

Confira recursos, planos, preços e privacidade na documentação oficial, no dia da decisão. Links a confirmar na revisão `[VERIFICAR]`:

- VS Code — documentação oficial: <https://code.visualstudio.com/docs> `[VERIFICAR]`
- Cursor — documentação oficial: <https://docs.cursor.com> `[VERIFICAR]`
- Windsurf — documentação oficial: <https://docs.windsurf.com> `[VERIFICAR]`

Não consultadas nesta produção: itens `[VERIFICAR]` para a revisão, sem inventar recursos, preços ou versões.

## Próxima aula

Na **Aula 8 — MCP e automação no dia a dia: um panorama**, você vê como a IA se conecta a sistemas externos — arquivos, APIs, bancos de dados — por um protocolo comum, o MCP: depois do contexto do projeto, o acesso controlado ao mundo fora do editor. Aprofundamento no Módulo 3.
