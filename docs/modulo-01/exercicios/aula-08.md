# Exercícios interativos — Módulo 1, Aula 8: MCP e automação no dia a dia (panorama)

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-08">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Conte as integrações (conceitual)

Uma empresa usa 4 aplicações de IA (editor com assistente, chat interno,
script de suporte e painel de gestão) e quer conectar todas a 5 serviços
(repositório, documentação, chamados, banco de leitura e agenda).

1. Sem protocolo comum, quantas integrações aplicação–serviço existem no
   pior caso? E com um protocolo comum, quantas implementações de cada lado?
2. Entra um sexto serviço. Quantas integrações novas surgem em cada desenho?
3. Além de escrever código, cite dois custos de manutenção que o desenho
   N×M multiplica.

<div class="exercicio-form" data-exercicio="aula-08-ex1">
  <label class="exercicio-rotulo" for="aula-08-ex1-resposta">Sua resposta</label>
  <textarea id="aula-08-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-08-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-08-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-08-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Sem protocolo: 4 × 5 = **20 integrações** no pior caso. Com protocolo
       comum: 4 implementações do lado das aplicações (clientes) + 5 do lado
       dos serviços (servidores) = **9 implementações**, e qualquer combinação
       compatível conversa.
    2. Sexto serviço: sem protocolo, **4 integrações novas** (uma por
       aplicação); com protocolo, **1 servidor novo** — as aplicações já sabem
       falar o padrão.
    3. Exemplos: atualizar cada cópia quando a API do serviço muda; renovar
       credenciais e revisar permissões em cada integração; corrigir o mesmo
       bug de validação ou de log em vários lugares. (Dois quaisquer, desde que
       sejam custos que se repetem por integração.)

## Exercício 2 — Tool, resource ou prompt? (conceitual)

Classifique cada capacidade oferecida por um servidor hipotético e
justifique em uma frase:

a) `buscar_chamados(termo, limite)` — retorna chamados que combinam com o termo.
b) O conteúdo atual do arquivo `CONTRIBUTING.md` do projeto, para leitura.
c) "Revisar pull request" — roteiro pronto que pede diff, aplica o checklist
   do time e devolve comentários neste formato.
d) `criar_chamado(titulo, descricao, prioridade)` — abre um chamado novo.
e) O esquema das tabelas do banco de leitura, para o modelo montar consultas.
f) "Resumir reunião" — modelo de interação que recebe a transcrição e
   devolve decisões, responsáveis e prazos.

<div class="exercicio-form" data-exercicio="aula-08-ex2">
  <label class="exercicio-rotulo" for="aula-08-ex2-resposta">Sua resposta</label>
  <textarea id="aula-08-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-08-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-08-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-08-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Tool** — função executável com argumentos que consulta e retorna
       resultado. (Busca também poderia ser desenhada como resource em alguns
       servidores; o ponto é que aqui ela recebe parâmetros e executa uma consulta.)
    b) **Resource** — dado de contexto para leitura, sem ação.
    c) **Prompt** — modelo de interação reutilizável, invocado deliberadamente.
    d) **Tool** — e das sensíveis: escreve no sistema, pede aprovação e
       permissão de escrita, diferente da leitura do item (a).
    e) **Resource** — material de contexto para o modelo raciocinar e montar a
       consulta; quem executa a consulta seria uma tool separada.
    f) **Prompt** — roteiro de interação com formato de saída definido.

## Exercício 3 — Estenda a simulação (prático, com código)

Use `exemplos/modulo-01/aula-08/servidor-de-ferramentas-de-brinquedo.mjs`.
Lembrete: é simulação didática, não MCP real.

1. Rode o arquivo e registre quais chamadas foram aceitas e quais foram
   recusadas, com o motivo de cada recusa.
2. Adicione a ferramenta `contar_palavras`, com `texto` obrigatório
   (string, mínimo 1) e schema fechado. Chame-a com um texto válido e
   confira o resultado e o log.
3. Faça três chamadas inválidas à sua ferramenta: sem o campo obrigatório,
   com tipo errado e com um campo extra. As três devem ser recusadas sem
   executar. Se alguma passar, corrija o schema ou a validação.
4. Reescreva a descrição de `buscar_na_documentacao` de forma vaga
   ("mexe com documentação") e explique, em duas ou três frases, que
   escolha errada um modelo poderia fazer com essa descrição. Restaure a
   descrição original ao terminar.

<div class="exercicio-form" data-exercicio="aula-08-ex3">
  <label class="exercicio-rotulo" for="aula-08-ex3-resposta">Sua resposta</label>
  <textarea id="aula-08-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-08-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-08-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-08-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Aceitas (`status=ok`): `buscar_na_documentacao` com `{ termo: "tokens" }`,
       `sugerir_casos_de_teste` com quantidade 3 e `resumir_texto` com
       `maxPalavras: 5`. Recusadas (`status=recusada`): falta do campo
       obrigatório `quantidade`; `limite` como string e campo não previsto
       `apagarTudo`; ferramenta inexistente `apagar_banco_de_dados`.
    2. Implementação esperada, no mesmo padrão das outras:

       ```js
       registrarFerramenta({
         nome: "contar_palavras",
         descricao: "Conta as palavras de um texto. Use para conferir tamanho antes de resumir ou publicar.",
         schema: {
           type: "object",
           properties: { texto: { type: "string", minLength: 1 } },
           required: ["texto"],
           additionalProperties: false,
         },
         executar({ texto }) {
           return texto.trim().split(/\s+/).length;
         },
       });
       ```

       A chamada válida retorna a contagem e aparece no log com `status=ok`.
    3. As três recusas esperadas: `falta o campo obrigatório "texto"`;
       `"texto" deve ser string`; `campo não previsto: "<nome>"`. Se a chamada
       com campo extra passar, falta `additionalProperties: false` no schema.
    4. Com descrição vaga, o modelo não sabe quando a ferramenta serve nem o
       que ela retorna: pode chamá-la para qualquer dúvida envolvendo
       "documentação" (inclusive quando a resposta nem está lá), deixar de
       chamá-la quando deveria, ou preferi-la a outra ferramenta mais adequada.
       Descrição é interface de decisão, não comentário.

## Exercício 4 — Desenhe um fluxo de automação (aplicação)

Cenário: toda segunda de manhã, o time quer um resumo dos chamados abertos
na semana anterior, agrupados por tema, publicado num canal interno —
mas nada pode ser publicado sem um humano ver antes.

1. Desenhe o fluxo com gatilho, passos, verificação e ponto de aprovação
   humana. Diga quais passos são determinísticos e qual (se algum) usa modelo.
2. Onde entra a idempotência nesse fluxo? O que aconteceria se ele rodasse
   duas vezes na mesma segunda sem esse cuidado?
3. O passo de busca retorna 400 chamados, muito mais que o normal. O que o
   fluxo deve fazer — e por que "seguir mesmo assim" é a pior opção?

<div class="exercicio-form" data-exercicio="aula-08-ex4">
  <label class="exercicio-rotulo" for="aula-08-ex4-resposta">Sua resposta</label>
  <textarea id="aula-08-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-08-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-08-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-08-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Desenho esperado, em linhas gerais: **gatilho** agendado (segunda de
       manhã) → **buscar** chamados da semana anterior (determinístico, via
       tool de leitura) → **agrupar e resumir** por tema (passo com modelo,
       saída validada quanto a formato) → **verificação** (contagem de chamados
       confere com a busca? todos os temas têm chamados reais? nenhum dado
       sensível no resumo?) → **aprovação humana** do rascunho → **publicar**
       no canal. Publicar é o passo irreversível-na-prática e fica depois da
       aprovação.
    2. Idempotência: publicar duas vezes o mesmo resumo (retry, gatilho em
       dobro, reexecução manual) duplicaria a mensagem no canal e confundiria o
       time. Cuidados típicos: registrar que o resumo daquela semana já foi
       publicado e recusar a segunda publicação, ou chave de idempotência por
       semana no passo de publicar.
    3. Parar e avisar um humano (falha visível). Volume muito acima do normal
       indica mudança no sistema de chamados, erro de filtro ou incidente —
       resumir e publicar mesmo assim pode expor dado que não devia, gerar
       custo desnecessário de modelo e enterrar o sinal de que algo quebrou.
       Fluxo bom tem limite e desvia para erro com aviso.

## Exercício 5 — Auditoria de uma conexão proposta (aplicação)

Um colega quer conectar ao assistente do editor um servidor de terceiro,
desconhecido, que oferece uma única tool: `executar_comando(comando)`,
"roda qualquer comando no seu terminal e retorna a saída". Ele argumenta
que "é só não pedir nada perigoso".

1. Avalie a proposta pelos quatro riscos da aula: permissão, dados, custo
   e confiança.
2. Por que o argumento do colega não se sustenta, mesmo que ele seja
   cuidadoso? Relacione com quem propõe as chamadas e com o conteúdo que
   ferramentas retornam.
3. Proponha uma alternativa mais segura para o objetivo provável dele
   (rodar testes e comandos do projeto pelo assistente), com pelo menos
   três restrições concretas.

<div class="exercicio-form" data-exercicio="aula-08-ex5">
  <label class="exercicio-rotulo" for="aula-08-ex5-resposta">Sua resposta</label>
  <textarea id="aula-08-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-08-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-08-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-08-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. **Permissão:** máxima — executar qualquer comando é leitura, escrita,
       apagamento, rede e credenciais, tudo de uma vez; é o oposto do menor
       privilégio. **Dados:** a saída de qualquer comando (arquivos, variáveis
       de ambiente, segredos) entra no contexto e pode seguir para provedor e
       logs. **Custo:** comandos longos ou em laço geram saídas enormes e novas
       rodadas do modelo, sem limite. **Confiança:** servidor desconhecido,
       código alheio rodando com as credenciais do colega, descrevendo a si
       mesmo ao modelo.
    2. Porque quem propõe as chamadas não é só o colega: é o modelo, a partir
       do pedido dele **e do conteúdo que outras ferramentas retornam** —
       arquivos, páginas, chamados podem conter texto tentando instruir o
       modelo (injeção de prompt). Com uma tool que executa qualquer comando,
       uma instrução injetada ou um simples erro de interpretação vira ação
       real na máquina. Cuidado pessoal não substitui limite de permissão.
    3. Alternativa: servidor de origem conhecida (ou próprio, no Módulo 3) com
       tools estreitas e nomeadas — por exemplo `rodar_testes(alvo)` e
       `listar_scripts_do_projeto()` — em vez de comando livre. Restrições
       concretas (três ou mais): lista fechada de comandos permitidos, sem
       shell livre; diretório de trabalho limitado ao projeto; aprovação
       humana para qualquer comando que escreva; limite de tempo e de tamanho
       de saída; log de tudo que foi executado; ambiente descartável ou
       container para execução.

## Exercício 6 — Interativo, automatizar ou não automatizar? (decisão)

Para cada tarefa, decida: uso interativo com ferramentas, fluxo de
automação com aprovação, automação sem supervisão ou não automatizar.
Justifique pelo custo do erro e pela verificabilidade do resultado.

a) Gerar casos de teste para uma função nova, revisados por você antes do commit.
b) Publicar em produção sempre que o assistente julgar o diff "seguro".
c) Resumir, toda manhã, os chamados novos e deixar o rascunho pronto para você enviar.
d) Apagar automaticamente arquivos que o assistente classificar como "temporários".
e) Consultar a documentação vigente da biblioteca antes de responder como usar uma função.

<div class="exercicio-form" data-exercicio="aula-08-ex6">
  <label class="exercicio-rotulo" for="aula-08-ex6-resposta">Sua resposta</label>
  <textarea id="aula-08-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-08-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-08-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-08-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Interativo com ferramentas.** Você revisa antes do commit, o erro é
       barato e o resultado é verificável rodando a suíte.
    b) **Não automatizar** (nem com aprovação automática disfarçada). Publicar
       em produção é irreversível na prática, e "o assistente julgou seguro"
       não é verificação — quem aprova deploy é processo e gente, com testes
       e critérios objetivos.
    c) **Fluxo de automação com aprovação.** Gatilho diário, rascunho gerado
       sozinho, envio só depois de você ver: ganho de tempo sem abrir mão do
       controle sobre o que sai em seu nome.
    d) **Não automatizar a exclusão.** Classificação do modelo erra, apagar é
       irreversível e o ganho é pequeno. No máximo, automação que **lista**
       candidatos e pede aprovação — a decisão de apagar continua humana.
    e) **Interativo com ferramentas.** É o uso clássico de documentação
       atualizada: consultar a fonte vigente e responder citando o trecho,
       com você conferindo.
