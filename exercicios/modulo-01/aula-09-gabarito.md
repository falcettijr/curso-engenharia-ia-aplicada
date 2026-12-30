# Gabarito — Módulo 1, Aula 9: Busca por significado (RAG, embeddings e o primeiro projeto)

## Exercício 1 — Desenhe os dois pipelines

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

## Exercício 2 — Chunking com trade-off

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

## Exercício 3 — Estenda o RAG de brinquedo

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

## Exercício 4 — Diagnóstico de erros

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

## Exercício 5 — Projeto: primeiro RAG com JS e Postgres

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
