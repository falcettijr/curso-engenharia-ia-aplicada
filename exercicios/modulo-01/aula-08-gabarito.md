# Gabarito — Módulo 1, Aula 8: MCP e automação no dia a dia (panorama)

## Exercício 1 — Conte as integrações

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

## Exercício 2 — Tool, resource ou prompt?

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

## Exercício 3 — Estenda a simulação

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

## Exercício 4 — Desenhe um fluxo de automação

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

## Exercício 5 — Auditoria de uma conexão proposta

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

## Exercício 6 — Interativo, automatizar ou não automatizar?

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
