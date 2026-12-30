# Exercícios interativos — Módulo 1, Aula 9: Busca por significado (RAG, embeddings e o primeiro projeto)

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-09">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Desenhe os dois pipelines (conceitual)

Uma clínica quer um assistente que responde dúvidas de pacientes a
partir de 200 documentos internos (convênios, preparo de exames,
horários), atualizados toda semana.

1. Desenhe, em texto ou diagrama, o pipeline de indexação e o de
   consulta, nomeando o que entra e sai de cada etapa.
2. Em qual pipeline entra o filtro "paciente só vê documentos
   públicos; equipe vê também os internos"? Por quê?
3. Um documento de preparo de exame mudou. O que precisa acontecer
   para o assistente responder com a versão nova? O que acontece se
   ninguém fizer isso?

<div class="exercicio-form" data-exercicio="aula-09-ex1">
  <label class="exercicio-rotulo" for="aula-09-ex1-resposta">Sua resposta</label>
  <textarea id="aula-09-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-09-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-09-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-09-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. **Indexação:** documentos → extração e limpeza do texto →
       metadados (fonte, título, data, público/interno) → chunking →
       embedding de cada chunk → gravação de chunk + vetor + metadados no
       banco vetorial. **Consulta:** pergunta → embedding pelo mesmo
       modelo → busca top-k com filtro de permissão → montagem do
       contexto com trechos identificados → LLM responde só a partir dos
       trechos, citando fontes → resposta com citações ou "não encontrei".
    2. Na **consulta**, como filtro da busca (usando o metadado de
       permissão gravado na indexação). Filtrar depois de montar o
       contexto é tarde: o trecho interno já teria entrado no prompt.
       A indexação guarda a permissão; a consulta a aplica.
    3. O documento precisa ser reindexado: chunks antigos removidos,
       texto novo fatiado, embeddings gerados e gravados. Sem isso, o
       assistente continua respondendo com a versão velha — com citação
       e aparência de correção, que é o pior tipo de erro.

## Exercício 2 — Chunking com trade-off (aplicação)

Considere um manual de 80 páginas de uma impressora, com capítulos,
tabelas de códigos de erro e procedimentos passo a passo.

1. Proponha uma estratégia de chunking e justifique em relação a
   duas alternativas (por exemplo: página inteira e frases isoladas).
2. Um procedimento tem 12 passos e a exceção do passo 9 está numa
   nota no fim do capítulo. Que risco isso cria para a resposta?
   Como seu chunking mitiga?
3. Como você saberia, medindo, se os chunks estão grandes ou
   pequenos demais?

<div class="exercicio-form" data-exercicio="aula-09-ex2">
  <label class="exercicio-rotulo" for="aula-09-ex2-resposta">Sua resposta</label>
  <textarea id="aula-09-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-09-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-09-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-09-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Uma boa resposta: chunk por seção/subseção do manual (respeitando
       títulos), com teto de tamanho e overlap pequeno; tabelas de
       códigos de erro como chunks próprios, mantendo o cabeçalho da
       tabela junto das linhas. Página inteira mistura assuntos e
       desperdiça janela; frase isolada perde o contexto ("aperte o
       botão" — de qual procedimento?). O critério é assunto coeso por
       chunk, não tamanho uniforme a qualquer custo.
    2. O risco é a resposta trazer os 12 passos sem a exceção, porque o
       chunk do procedimento não contém a nota — alucinação por omissão
       com citação verdadeira. Mitigações: incluir a nota no mesmo chunk
       (chunking por estrutura, não por tamanho cego), overlap generoso
       ou metadado ligando nota e procedimento. A avaliação com
       perguntas sobre a exceção revela o problema.
    3. Medindo com perguntas de teste: se o chunk certo entra no top-k
       mas a resposta vem incompleta ou misturada, chunk grande ou mal
       cortado; se a resposta perde contexto e referência, chunk
       pequeno. Compare estratégias rodando a mesma lista de perguntas e
       contando acertos de recuperação e de resposta.

## Exercício 3 — Estenda o RAG de brinquedo (prático, com código)

Use `exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs`.

1. Rode o arquivo e registre os scores das quatro perguntas de teste.
2. Adicione um quinto documento fictício (tema livre, 3 parágrafos) e
   uma pergunta cuja resposta esteja nele. O chunk certo entrou no
   top-k? Em que posição?
3. Escreva uma paráfrase da sua pergunta sem nenhuma palavra em comum
   com o documento e rode pela linha de comando. O que aconteceu?
   Explique usando a diferença entre busca lexical e semântica.
4. Monte sua lista de perguntas de teste: 3 com resposta em trecho
   conhecido, 2 paráfrases e 2 fora do acervo. Rode todas e anote
   acertos de recuperação (chunk certo no top-k) separados dos
   acertos de resposta.

<div class="exercicio-form" data-exercicio="aula-09-ex3">
  <label class="exercicio-rotulo" for="aula-09-ex3-resposta">Sua resposta</label>
  <textarea id="aula-09-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-09-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-09-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-09-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Saída de referência: 12 chunks, vocabulário de 146 termos;
       reembolso recupera `politica-reembolso#1` (0,493), senha recupera
       `conta-e-senha#1` (0,463), capital da França fica abaixo do limiar
       ("não encontrei") e "dinheiro de volta" recupera
       `politica-reembolso#2` (0,254) pela palavra "volta".
    2. Resposta varia com o documento criado; o esperado é o chunk certo
       no topo quando a pergunta compartilha termos com ele. Se não
       entrar, investigue palavras em comum e stopwords antes de culpar
       o cosseno.
    3. O esperado é falhar ou acertar por acidente: TF-IDF é busca
       lexical e só casa palavras iguais (após remover acentos e
       stopwords). Paráfrase sem termos em comum tem vetor quase
       ortogonal ao do chunk certo. É exatamente o que um modelo de
       embeddings corrige, ao posicionar textos por significado.
    4. O gabarito é o método: acerto de recuperação = chunk esperado no
       top-k; acerto de resposta = texto devolvido responde à pergunta
       com a fonte certa. Pergunta fora do acervo só acerta se responder
       "não encontrei". Contar os dois separadamente diz onde consertar.

## Exercício 4 — Diagnóstico de erros (aplicação)

Para cada cenário, diga se o erro é de recuperação ou de geração (ou
de desenho) e proponha a correção:

a) Perguntam o prazo de troca e o sistema responde o prazo de
   entrega, citando o documento de entrega.
b) O chunk com a política certa está no prompt, mas a resposta cita
   um prazo que não aparece em nenhum trecho.
c) Perguntam sobre um assunto que a empresa não documentou e o
   sistema responde com o trecho menos irrelevante, sem avisar.
d) Um cliente externo recebe um trecho do manual interno de custos.
e) Depois de trocar o modelo de embeddings só para as perguntas
   novas, a busca passou a trazer trechos sem relação.

<div class="exercicio-form" data-exercicio="aula-09-ex4">
  <label class="exercicio-rotulo" for="aula-09-ex4-resposta">Sua resposta</label>
  <textarea id="aula-09-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-09-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-09-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-09-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) **Recuperação** (ou ambiguidade de acervo): o chunk entregue era
       o de entrega. Investigar chunking/embeddings e se existe chunk
       de troca bem delimitado; perguntas de teste sobre troca medem a
       correção.
    b) **Geração**: o material certo estava no prompt e mesmo assim saiu
       número inventado — alucinação com fonte errada. Reforçar a
       instrução de usar só os trechos, baixar a temperatura e avaliar
       afirmação contra fonte citada.
    c) **Desenho**: falta limiar de similaridade e/ou instrução de "não
       encontrei". Sem saída honesta, o sistema sempre responde algo.
    d) **Desenho/segurança**: filtro de permissão ausente ou aplicado
       tarde demais. Permissão é metadado do chunk e filtro da busca,
       antes de montar o contexto.
    e) **Desenho**: vetores de modelos diferentes não são comparáveis.
       Trocar o modelo de embeddings exige reindexar o acervo inteiro
       com o modelo novo.

## Exercício 5 — Projeto: primeiro RAG com JS e Postgres (arquitetura)

Desenhe, em uma página, o primeiro RAG de um produto seu ou fictício
com JavaScript e Postgres (pgvector em visão geral, sem sintaxe
detalhada):

1. Que documentos entram, de onde vêm e com que metadados?
2. Qual estratégia de chunking, qual k e qual limiar inicial — e como
   você vai medir se estão bons?
3. Escreva o esqueleto do prompt de consulta, incluindo citação e
   "não encontrei".
4. Como documentos atualizados entram no índice?
5. Liste duas decisões que, se mudarem depois, obrigam reindexação
   ou mudam o comportamento inteiro — e como você as registraria.

<div class="exercicio-form" data-exercicio="aula-09-ex5">
  <label class="exercicio-rotulo" for="aula-09-ex5-resposta">Sua resposta</label>
  <textarea id="aula-09-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-09-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-09-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-09-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Não há resposta única; avalie se o desenho contém: documentos com
    origem e metadados incluindo permissão e data; chunking justificado
    pelo tipo de documento; k pequeno e limiar inicial declarados como
    hipóteses a medir com perguntas de teste (não como verdades); prompt
    com "só os trechos", citação por fonte e "não encontrei"; caminho de
    atualização (reindexar documento alterado, removendo chunks antigos);
    e registro das decisões críticas — modelo de embeddings (troca exige
    reindexação), chunking, k e limiar — em algum lugar versionado junto
    do código. Desenho que promete precisão sem lista de perguntas de
    teste está incompleto, por mais bonito que seja o diagrama.
