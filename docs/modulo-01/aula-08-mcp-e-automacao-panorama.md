# Módulo 1 — Aula 8: MCP e automação no dia a dia — um panorama

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 8 — MCP e automação no dia a dia: um panorama
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático
**Pré-requisitos:** Aulas 1 a 7 deste módulo (em especial o que é um LLM, prompts básicos e IA no editor) e noções de APIs e JSON
**Nível:** iniciante em IA aplicada, intermediário em programação

Esta é uma aula de panorama: aqui você aprende a **reconhecer, usar e avaliar** o MCP (Model Context Protocol) e a automação com IA no trabalho de dev — não a construir um servidor MCP. A construção, com protocolo, transporte, segurança e testes, é o Módulo 3 inteiro.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Explicar o problema das integrações customizadas entre aplicações de IA e serviços externos.
2. Descrever, em visão geral, os papéis de host, cliente MCP e servidor MCP.
3. Diferenciar tools, resources e prompts em nível conceitual, com um exemplo de cada.
4. Relacionar MCP e function calling sem confundir os dois.
5. Identificar usos práticos no dia a dia: gerar testes, consultar documentação atualizada e navegar/extrair dados de sites.
6. Desenhar, em nível conceitual, um fluxo de automação com gatilho, passos, verificação e aprovação humana.
7. Avaliar riscos de permissão, dados, custo e confiança antes de conectar uma ferramenta a um assistente.

## Por que isso importa

Um LLM sozinho gera texto a partir do contexto que recebe. Ele não lê o seu repositório, não consulta a documentação atual da biblioteca que você usa nem roda a suíte de testes — a menos que a aplicação ao redor faça isso e entregue o resultado no contexto, ou execute ações em nome dele. É essa fronteira entre "modelo que conversa" e "sistema que age no seu ambiente" que esta aula atravessa.

É aqui que o ganho aparece — e também o risco. Conectado às ferramentas certas, o assistente deixa de responder de memória e passa a responder a partir de fontes e ações reais. Conectado com permissão demais a ferramentas não auditadas, pode vazar dados, apagar coisas ou gastar dinheiro em chamadas repetidas. Entender o desenho antes de conectar é a diferença entre automação útil e automação que você desliga na primeira semana.

## Conceitos

### O problema: cada integração era um projeto à parte

Imagine três aplicações de IA — um editor com assistente, um chat interno e um script seu — e quatro serviços que elas precisariam acessar: repositório, documentação interna, sistema de chamados e um banco de leitura. Sem padrão comum, cada par aplicação–serviço pede integração própria: autenticação, formato de chamada, tratamento de erro e manutenção próprios. São até doze integrações, e cada serviço ou aplicação nova multiplica o trabalho. É o clássico problema N×M: o esforço cresce com o produto, não com a soma.

E o custo maior é manter: a API muda, a credencial expira, e cada cópia da cola precisa de atualização — com qualidade variando, pois uma valida entrada e outra age em silêncio. A saída conhecida é um protocolo comum: cada aplicação implementa um lado uma vez, cada serviço o outro uma vez, e qualquer combinação compatível conversa (N+M). Foi assim com HTTP e drivers de banco. O MCP é essa aposta para conectar aplicações baseadas em LLM ao mundo externo.

### O que é o MCP, em uma frase e em um desenho

O **MCP (Model Context Protocol)** é um protocolo aberto que padroniza como uma aplicação de IA descobre e usa capacidades externas — ferramentas executáveis, dados de contexto e modelos de interação — oferecidas por programas chamados servidores MCP. O servidor anuncia o que oferece, a aplicação apresenta isso ao modelo, e as chamadas acontecem por mensagens estruturadas, com argumentos descritos por schema. Mensagens, transporte e ciclo de vida são o Módulo 3; aqui basta o desenho.

Três papéis o organizam. O **host** é a aplicação que você usa: editor com assistente, chat, sua própria aplicação. Dentro dele vive o **cliente MCP**, que mantém a conexão com um servidor. Do outro lado, o **servidor MCP** encapsula um serviço ou fonte de dados — API, banco, arquivos, site — e expõe suas capacidades pelo protocolo. Um host conecta vários servidores, e o mesmo servidor atende hosts diferentes: é a economia do N+M.

```mermaid
flowchart LR
    U[Você] --> H[Host: editor, chat ou sua aplicação]
    H --> M[Modelo de linguagem]
    H --> C1[Cliente MCP]
    H --> C2[Cliente MCP]
    C1 <-->|protocolo MCP| S1[Servidor MCP:<br/>documentação]
    C2 <-->|protocolo MCP| S2[Servidor MCP:<br/>repositório e testes]
    S1 --> A1[(API ou base<br/>de documentação)]
    S2 --> A2[(Repositório, CI,<br/>sistema de chamados)]
```

Duas coisas no desenho: o modelo não fala com o serviço diretamente — propõe chamadas, e quem executa é a aplicação e o servidor, mediação onde entram validação, permissão e log. E o servidor é a fronteira de confiança: guarda as credenciais do serviço e decide o que expõe. Servidor bem desenhado expõe pouco e com precisão; o preguiçoso expõe "execute qualquer comando" e transfere o risco para você.

### Tools, resources e prompts: três tipos de capacidade

Um servidor MCP pode oferecer três tipos de capacidade. **Tools** são funções executáveis: recebem argumentos estruturados, fazem algo — consultar, criar, atualizar, rodar um teste — e devolvem um resultado. Cada tool é anunciada com nome, descrição e schema, porque é da descrição que o modelo decide se e como chamá-la; descrição vaga gera chamada errada.

**Resources** são dados de contexto para leitura: conteúdo de arquivo, registro, documento, esquema de tabela. A diferença é de intenção: resource é material para ler e raciocinar, não ação — "me mostre o contrato" (resource) versus "registre esta alteração" (tool). **Prompts** são modelos de interação reutilizáveis que o servidor oferece, como "revise este diff seguindo nosso checklist", invocados deliberadamente em vez de reescritos toda vez.

Para guardar: tools agem, resources informam, prompts orientam. Nem todo servidor oferece os três; no dia a dia, tools e resources concentram o valor.

### Como uma chamada acontece, passo a passo

Você pede ao host: "gere testes para esta função consultando nossa documentação de padrões". O host apresenta ao modelo as capacidades anunciadas pelos servidores conectados, e o modelo, em vez de responder direto, propõe uma chamada — nome da tool e argumentos, seguindo o schema. A aplicação pode pedir sua aprovação (sobretudo se a ação escreve, apaga ou custa), o cliente envia a chamada, o servidor valida os argumentos, executa contra o serviço real e devolve o resultado, que entra no contexto para o modelo continuar ou responder ancorado no retorno.

Os pontos de controle são: descrição e schema limitam o que pode ser pedido; aprovação humana barra o que não deve acontecer; validação no servidor recusa argumento malformado; log registra o que foi feito. Quando uma automação dá errado, quase sempre um deles estava ausente ou frouxo.

### E o function calling, onde entra?

Function calling (ou tool use) é o mecanismo pelo qual um modelo, dentro da API de um provedor específico, propõe chamadas a funções que a sua aplicação declarou naquela conversa; o MCP, por sua vez, padroniza como essas capacidades são oferecidas por servidores reutilizáveis, conectáveis a hosts diferentes. Em resumo: function calling descreve como o modelo pede uma ação dentro de uma integração; MCP descreve como ferramentas e dados são expostos de forma portável entre aplicações — os dois se combinam, não competem, e a decisão prática entre eles é tratada no Módulo 3.

### Usos no dia a dia de quem programa

Três usos valem como repertório. **Gerar testes com contexto real**: conectado ao repositório, o assistente lê a função, os testes vizinhos e as convenções do projeto antes de propor casos — caminho feliz, inválido, borda — em vez de inventar uma API plausível. O ganho é um rascunho que já respeita o seu código; o ciclo só fecha quando você revisa, roda a suíte e o resultado volta para a conversa.

**Consultar documentação atualizada**: o conhecimento do modelo tem data de corte e mistura versões; uma tool de busca sobre a documentação vigente troca memória por fonte, e a resposta pode citar o trecho consultado. Não elimina erro — a busca pode trazer o trecho errado —, mas muda a natureza dele: de invenção silenciosa para divergência verificável.

**Navegar e extrair de sites**: abrir páginas, ler tabelas e extrair dados para comparar, coletar ou resumir. Aqui o cuidado dobra: site é conteúdo de terceiros, muda sem aviso, pode bloquear automação e conter texto malicioso tentando instruir o modelo (injeção de prompt). Extrair para ler é um uso; agir logado em seu nome é outro, bem mais sensível. Disponibilidade e limites variam por cliente e serviço [VERIFICAR na documentação do cliente que você usa].

### Orquestração: de chamada avulsa a fluxo de automação

Automação é o passo seguinte: um **fluxo** que roda com pouca supervisão. Todo fluxo bem desenhado tem as mesmas peças: **gatilho** (horário, evento, abertura de pull request), **passos** (buscar, transformar, decidir, agir), **verificação** do resultado e **aprovação humana** antes de ação irreversível ou cara. Ferramentas de automação e orquestração montam essas peças conectando serviços e etapas com modelo no meio; nomes, planos e capacidades mudam rápido e devem ser conferidos na fonte oficial [VERIFICAR].

Dois conceitos decidem a confiabilidade. **Idempotência**: rodar o mesmo passo duas vezes (retry, gatilho em dobro) não pode duplicar o efeito — o mesmo chamado criado duas vezes é falha de desenho, não azar. **Falha visível**: passo que falha para o fluxo ou desvia para erro com aviso, nunca finge sucesso. E etapa com modelo pede validação de formato e checagem depois, porque a saída varia. Automação boa é chata: previsível, registrada e fácil de desligar.

### Riscos: permissão, dados, custo e confiança

Conectar ferramentas é dar a um sistema probabilístico acesso a sistemas reais; quatro riscos merecem nome. **Permissão**: cada tool amplia o que pode ser feito em seu nome — vale o menor privilégio, leitura quando basta, aprovação para escrever ou apagar. **Dados**: o que a tool retorna entra no contexto e pode seguir para provedor, logs e resposta; segredo e dado pessoal pedem decisão explícita sobre o que trafega. **Custo**: chamada de ferramenta dispara novas rodadas do modelo e às vezes cobrança do serviço; fluxo mal limitado repete chamadas em laço e vira fatura — limite de passos, tempo e gasto é parte do desenho [VERIFICAR limites e preços no serviço conectado].

O quarto é **confiar na ferramenta**: servidor de terceiro é código alheio com suas credenciais, descrevendo a si mesmo ao modelo — e o conteúdo que ele retorna também é texto que pode tentar instruir o modelo. Trate os dois como entrada não confiável: origem conhecida, revisão do que é exposto, aprovação no que importa. Segurança em profundidade é o Módulo 10 e MCP seguro é aula do Módulo 3; aqui fica o reflexo: conectar é decisão de segurança, não só de conveniência.

## Exemplo prático comentado

O exemplo é uma **simulação didática**: não há protocolo MCP, transporte, host nem rede. É um arquivo Node sem dependências que imita três ideias de um servidor real — registro de ferramentas com nome, descrição e schema; chamada validada antes de executar; log do aceito e do recusado. Repare na descrição escrita para quem decide usar a ferramenta (no cenário real, o modelo) e no schema fechado, com `additionalProperties: false` recusando campo não previsto.

```js
registrarFerramenta({
  nome: "buscar_na_documentacao",
  descricao: "Busca trechos da documentação interna por termo. Use antes de responder sobre regras do sistema.",
  schema: {
    type: "object",
    properties: {
      termo: { type: "string", minLength: 2 },
      limite: { type: "integer", minimum: 1, maximum: 5 },
    },
    required: ["termo"],
    additionalProperties: false,
  },
  executar({ termo, limite = 3 }) {
    const busca = termo.toLowerCase();
    return DOCUMENTACAO_FICTICIA
      .filter((doc) => `${doc.titulo} ${doc.trecho}`.toLowerCase().includes(busca))
      .slice(0, limite);
  },
});
```

Ao rodar, ele lista as três ferramentas (descoberta), executa três chamadas válidas e recusa três problemáticas: campo obrigatório faltando, tipo errado com um campo inventado `apagarTudo` e uma ferramenta inexistente `apagar_banco_de_dados`. Nenhuma recusada executa; todas deixam rastro com `status=recusada`. Validar antes e registrar sempre é o comportamento a procurar, em versão adulta, em qualquer servidor que você conectar.

Código completo: `exemplos/modulo-01/aula-08/` (como rodar está no README da pasta).

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-08/servidor-de-ferramentas-de-brinquedo.mjs` e confira a saída: três ferramentas descobertas, três chamadas com `status=ok` e três com `status=recusada`, cada uma com o motivo. Se algum resultado diferir, pare e entenda por quê antes de seguir.
2. Adicione uma quarta ferramenta ao registro — por exemplo, `contar_palavras`, recebendo `texto` obrigatório — com descrição e schema fechados. Resultado esperado: ela aparece na descoberta e uma chamada válida retorna a contagem, logada.
3. Tente quebrar a sua ferramenta: chame sem o campo obrigatório, com tipo errado e com um campo extra. Resultado esperado: as três chamadas são recusadas com mensagens claras e nenhuma executa.
4. Reescreva a descrição de uma ferramenta de forma vaga ("faz coisas com texto") e reflita: se um modelo tivesse só essa descrição para decidir, quando ele chamaria a ferramenta errada? Depois restaure a descrição precisa.
5. No papel, desenhe um fluxo de automação do seu trabalho com gatilho, três passos, uma verificação e um ponto de aprovação humana. Marque onde cada risco da aula — permissão, dados, custo, confiança — aparece no desenho.

## Armadilhas e erros comuns

- **Conectar tudo de uma vez:** quanto mais ferramentas e permissões, maior a superfície de erro e de abuso. Comece com leitura, poucas tools e um caso de uso; amplie com evidência.
- **Achar que tool é garantia de verdade:** a ferramenta retorna dados, mas o modelo pode escolher a tool errada, passar argumento errado ou interpretar mal o retorno. Fonte consultada reduz invenção; não dispensa conferência.
- **Descrição de tool mal escrita:** é a partir dela que o modelo decide. Descrição vaga ou que promete demais gera chamada errada e resultado confuso — trate descrição como interface, não como comentário.
- **Confundir simulação com protocolo:** o exemplo desta aula imita ideias; um servidor MCP real tem mensagens, transporte, ciclo de vida e segurança próprios. Não leve o brinquedo para produção achando que é MCP.
- **Automatizar sem freio:** fluxo sem limite de passos, sem verificação e sem aprovação em ação irreversível transforma um erro pequeno em estrago repetido — e caro.
- **Tratar retorno de ferramenta como instrução confiável:** página, documento ou chamado podem conter texto tentando comandar o modelo. Conteúdo retornado é dado, não ordem.

## Boas práticas e trade-offs

O critério é proporcionalidade: conexão, permissão e autonomia acompanham o valor da tarefa e o custo do erro. Tools de leitura sobre documentação e repositório já entregam a maior parte do ganho com risco baixo. Escrita pede aprovação humana ou ambiente descartável com log completo. Autonomia sem supervisão só com verificação automática forte, limites de custo e botão de desligar testado.

Trade-offs: servidor de terceiro economiza tempo, mas é código alheio com suas credenciais — velocidade em troca de auditoria. Servidor próprio dá controle, mas vira produto para manter (construir bem é o Módulo 3). Muitas ferramentas dão alcance, mas aumentam custo de contexto, escolha errada e superfície de permissão; poucas e bem descritas vencem. Modelo no meio do fluxo dá flexibilidade ao preço de saída variável: decisão exata pede código determinístico, com o modelo nas bordas.

## Resumo da aula

O MCP existe para trocar o problema N×M das integrações customizadas por um padrão comum: hosts conectam, via clientes, a servidores que expõem capacidades sobre APIs, dados e serviços. Essas capacidades são de três tipos — tools que agem, resources que informam e prompts que orientam — anunciadas com descrição e schema para o modelo decidir e a aplicação controlar. No dia a dia, isso aparece gerando testes com contexto do repositório, consultando documentação atualizada em vez de memória e navegando ou extraindo dados de sites com cuidado redobrado. Automação orquestra essas peças em fluxos com gatilho, passos, verificação e aprovação humana, desenhados para idempotência e falha visível. E tudo isso só vale com os riscos nomeados: menor permissão, dados sob decisão explícita, custo limitado e confiança tratada como algo a verificar, não a presumir.

**Depois desta aula, você deve saber fazer:** explicar o problema N×M e como um protocolo o ataca; desenhar host, cliente, servidor e serviços e dizer quem executa o quê; diferenciar tools, resources e prompts com exemplos; situar function calling sem confundi-lo com MCP; propor um fluxo de automação com verificação e aprovação; e avaliar uma conexão nova pelos quatro riscos antes de ativá-la.

## Glossário

- **MCP (Model Context Protocol):** protocolo aberto que padroniza como aplicações de IA descobrem e usam ferramentas, dados e modelos de interação oferecidos por servidores.
- **Host:** a aplicação que você usa (editor, chat, sua aplicação) e que conecta servidores MCP.
- **Cliente MCP:** componente dentro do host que mantém a conexão com um servidor e fala o protocolo.
- **Servidor MCP:** programa que encapsula um serviço ou fonte de dados e expõe suas capacidades pelo protocolo.
- **Tool:** função executável oferecida por um servidor, com nome, descrição e schema de argumentos.
- **Resource:** dado de contexto disponibilizado para leitura, como arquivo, registro ou documento.
- **Prompt (no MCP):** modelo de interação reutilizável oferecido pelo servidor, invocado deliberadamente.
- **Schema:** descrição estruturada dos argumentos aceitos por uma tool, usada para validar chamadas.
- **Function calling:** mecanismo pelo qual o modelo propõe chamadas a funções declaradas pela aplicação, dentro da API de um provedor.
- **Orquestração:** coordenação de passos, ferramentas e verificações num fluxo de automação.
- **Idempotência:** propriedade de um passo cujo efeito não se duplica quando ele roda mais de uma vez.
- **Menor privilégio:** conceder só as permissões necessárias para a tarefa, nada além.
- **Injeção de prompt:** texto malicioso em conteúdo lido pelo modelo tentando fazê-lo seguir instruções de terceiros.

## Perguntas e respostas

**1. O MCP é um modelo de IA ou um serviço que eu assino?**
Nenhum dos dois: é um protocolo, um padrão de comunicação entre aplicações de IA e servidores que expõem ferramentas e dados. Quem oferece o modelo continua sendo o provedor; quem oferece a capacidade é o servidor; o MCP padroniza a conversa entre host e servidor.

**2. Quem executa a ação quando o assistente "usa uma ferramenta"?**
A aplicação e o servidor. O modelo propõe a chamada a partir das capacidades anunciadas; o host pode pedir sua aprovação; o cliente envia a chamada; o servidor valida os argumentos e executa contra o serviço real. O modelo, sozinho, não toca em nada.

**3. Qual é a diferença prática entre tool e resource?**
Tool age: recebe argumentos e faz algo, como buscar, criar ou rodar um teste. Resource informa: é dado disponibilizado para leitura e raciocínio, como o conteúdo de um arquivo ou o esquema de uma tabela. Se a intenção é executar, é tool; se é ler para decidir, é resource.

**4. MCP substitui function calling?**
Não; eles atuam em camadas diferentes e se combinam. Function calling é como o modelo propõe uma chamada dentro da integração com um provedor; MCP é como ferramentas e dados são expostos de forma portável por servidores conectáveis a vários hosts. A decisão entre abordagens é aprofundada no Módulo 3.

**5. Consultar documentação por ferramenta elimina a alucinação?**
Reduz e muda a natureza do erro, mas não elimina. A busca pode retornar o trecho errado e o modelo pode interpretá-lo mal. A vantagem é que a resposta passa a ter fonte conferível, em vez de depender só da memória de treino.

**6. Por que descrição de tool importa tanto?**
Porque é a partir dela — junto do schema — que o modelo decide se chama, qual chama e com quais argumentos. Descrição vaga gera escolha errada; descrição precisa, dizendo o que faz e quando usar, é parte da interface da ferramenta.

**7. Qual é o risco de conectar um servidor de terceiro?**
É código de terceiro operando com suas credenciais e descrevendo a si mesmo ao modelo. Permissão ampla, origem desconhecida e retorno contendo instruções maliciosas são os pontos de atenção; origem conhecida, menor privilégio e aprovação em ações de escrita são as defesas básicas.

**8. O exemplo desta aula é um servidor MCP?**
Não, e isso é deliberado: é uma simulação em um arquivo só, sem protocolo nem transporte, que imita registro, schema, validação e log. Construir servidor MCP de verdade é o Módulo 3 inteiro.

## Flashcards

1. **P:** Que problema o MCP ataca? **R:** O N×M das integrações customizadas entre aplicações de IA e serviços.
2. **P:** O que é o host? **R:** A aplicação que você usa e que conecta servidores MCP.
3. **P:** E o cliente MCP? **R:** O componente dentro do host que fala o protocolo com um servidor.
4. **P:** E o servidor MCP? **R:** O programa que encapsula um serviço e expõe suas capacidades pelo protocolo.
5. **P:** Tools, resources e prompts fazem o quê? **R:** Tools agem, resources informam, prompts orientam.
6. **P:** Quem executa a ação de uma tool? **R:** O servidor, após validação; o modelo só propõe a chamada.
7. **P:** Para que serve o schema de uma tool? **R:** Descrever e validar os argumentos aceitos antes de executar.
8. **P:** MCP e function calling competem? **R:** Não; atuam em camadas diferentes e se combinam.
9. **P:** Documentação via ferramenta elimina alucinação? **R:** Não; troca invenção por erro verificável com fonte.
10. **P:** Peças de um fluxo de automação? **R:** Gatilho, passos, verificação e aprovação humana.
11. **P:** O que é idempotência num fluxo? **R:** Rodar o passo de novo não duplica o efeito.
12. **P:** Os quatro riscos ao conectar ferramentas? **R:** Permissão, dados, custo e confiança na ferramenta.
13. **P:** Retorno de ferramenta é instrução confiável? **R:** Não; é dado de terceiros e pode conter injeção de prompt.

## Exercícios

Os exercícios completos, com gabarito separado, estão em `exercicios/modulo-01/aula-08-exercicios.md`. Em resumo: (1) contar integrações no desenho N×M e no desenho com protocolo; (2) classificar capacidades em tool, resource ou prompt; (3) estender a simulação com uma ferramenta nova e chamadas recusadas; (4) desenhar um fluxo de automação com verificação e aprovação; (5) auditar riscos de uma conexão proposta; (6) decidir entre uso interativo, automação e não automatizar em cenários dados.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- Documentação oficial do Model Context Protocol — conceitos, arquitetura e especificação: https://modelcontextprotocol.io/ [VERIFICAR a revisão vigente da especificação antes de citar versão]
- Repositório e especificação do projeto são referenciados a partir da documentação oficial acima; prefira sempre a fonte oficial a resumos de terceiros, pois o protocolo evolui [VERIFICAR].

## Próxima aula

Na Aula 9, o fio muda de "conectar ferramentas" para "conectar conhecimento": busca por significado, com RAG e embeddings, num primeiro projeto. Guarde o desenho desta aula — host, cliente, servidor, capacidades e riscos — porque o Módulo 3 vai abri-lo peça por peça, e quase tudo que você construir daqui em diante vai conectar o modelo a alguma coisa.
