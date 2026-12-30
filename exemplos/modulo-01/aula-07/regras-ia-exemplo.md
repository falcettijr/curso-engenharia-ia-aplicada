# Regras do projeto para IA — exemplo comentado

<!--
  COMO USAR ESTE ARQUIVO (Aula 7)
  - Copie para o seu projeto e reescreva cada seção com as convenções
    reais dele. O nome/formato que a sua ferramenta espera varia
    [VERIFICAR na documentação oficial da ferramenta].
  - Estes comentários explicam o porquê de cada seção para você, humano.
    Apague-os na sua versão: comentário é ruído no contexto da IA.
  - Regra boa é específica, verificável e curta. Regra nova nasce de um
    erro real que se repetiu, não de prevenção imaginária.
  - NUNCA coloque segredo aqui: este arquivo é, por desenho, enviado à
    ferramenta de IA em toda interação.
-->

## Contexto do projeto

<!-- Três linhas no máximo: o que é, para quem, o que não é. É o que
     impede a IA de propor arquitetura de outro tipo de produto. -->

- API HTTP de uma loja pequena: catálogo, pedidos e pagamento via provedor externo.
- Monorepo simples, um serviço só; não proponha microsserviços nem filas sem pedir.
- Código e comentários em pt-BR; nomes de variáveis e funções em inglês.

## Stack e comandos

<!-- Versões só quando mudam a resposta (ex.: sintaxe ou API nova).
     Comandos exatos: é assim que a IA sabe testar o que gerou. -->

- Node.js com módulos ES (`.mjs`); sem framework web, só a biblioteca padrão.
- Testes: `node --test` na raiz do projeto; toda mudança roda a suíte inteira.
- Lint e formatação: rode o comando configurado no `package.json` antes de concluir.

## Convenções de código

<!-- Específico e verificável: dá para olhar o diff e dizer se cumpriu.
     Evite "código limpo", "boas práticas" e afins: não orientam nada. -->

- Toda função nova de regra de negócio tem teste cobrindo o caso feliz e um caso de erro.
- Chamadas externas usam `fetch` com `AbortController` e timeout de 5 segundos.
- Erros de validação retornam objeto `{ erro: "mensagem" }`; nunca lance string.
- Nenhum `console.log` em código commitado; use o logger de `src/logger.mjs`.
- Não adicione dependência nova sem justificar no resumo da mudança.

## Segurança

<!-- A seção que mais importa. Segredo colado em prompt, contexto ou
     neste arquivo deve ser tratado como vazado: revogar e gerar outro. -->

- Nunca inclua chave de API, senha, token ou conteúdo de `.env` em código, prompt ou neste arquivo.
- Segredos vêm de variáveis de ambiente, lidas só em `src/config.mjs`.
- Toda entrada externa é validada antes do uso; nunca monte SQL ou comando com concatenação de entrada.
- Dado pessoal de cliente não vai para log, teste nem exemplo.

## Fluxo de trabalho

<!-- Como você quer que a IA trabalhe: tamanho do passo e critério de
     pronto. É o que torna o modo agente revisável. -->

- Uma tarefa por vez, em passos pequenos; mostre o plano antes de editar vários arquivos.
- Critério de pronto: testes existentes e novos passando, lint limpo, diff revisável.
- Não altere teste existente para fazê-lo passar sem explicar por que o teste estava errado.
- Ao terminar, resuma o que mudou, o que não mudou e o que ficou de fora.

## Proibições

<!-- Lista curta e absoluta. Se tudo é proibido, nada é. -->

- Não edite arquivos em `dados/` nem migrações já aplicadas.
- Não desative regra de lint nem asserção de teste para "fazer passar".
- Não invente função, endpoint ou campo: se não existe no projeto, diga que não existe.
