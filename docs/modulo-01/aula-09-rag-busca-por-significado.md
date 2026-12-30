# Módulo 1 — Aula 9: Busca por significado: RAG, embeddings e o primeiro projeto

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 9 de 11 — Busca por significado: RAG, embeddings e o primeiro projeto
**Duração estimada:** 40–55 minutos de leitura e estudo, mais o projeto prático
**Pré-requisitos:** [Aula 2 — LLMs por dentro](aula-02-introducao-a-llms.md) (embeddings, similaridade de cosseno, janela de contexto e alucinação) e JavaScript básico. SQL básico ajuda na parte de Postgres, mas não é obrigatório.
**Nível:** iniciante em IA aplicada, intermediário em programação

Nesta aula, você monta a primeira arquitetura completa de aplicação com IA: um sistema que responde a partir dos **seus** documentos, citando as fontes, em vez de responder só com o que o modelo memorizou no treino. É uma introdução com projeto: o aprofundamento fica para o Módulo 2 (orquestração) e o Módulo 8 (padrões arquiteturais).

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Explicar por que um LLM sozinho não basta para responder sobre dados próprios, recentes ou verificáveis.
2. Descrever os dois pipelines do RAG — indexação e consulta — e o papel de cada etapa.
3. Explicar chunking e justificar tamanho de chunk como decisão com trade-off.
4. Usar embeddings e similaridade de cosseno para busca por significado, retomando a Aula 2.
5. Dizer o que um banco vetorial faz e quando Postgres com pgvector é uma escolha razoável.
6. Montar um contexto com trechos recuperados (top-k), pedir resposta com fontes e tratar o caso "não encontrei".
7. Avaliar um RAG simples com perguntas de teste e reconhecer as armadilhas mais comuns.

## Por que isso importa

Imagine o suporte de uma loja: "em quantos dias posso pedir reembolso?" A resposta está na política da empresa, que muda com o tempo e não estava no treino de nenhum modelo. Mandando só a pergunta ao LLM, ele responde com o padrão do que lojas costumam dizer — fluente, confiante e possivelmente errado para a sua loja: a alucinação da Aula 2 sobre um fato que você tinha num documento.

As alternativas ingênuas falham: colar todos os documentos no prompt estoura a janela de contexto e encarece cada chamada; busca por palavra-chave (o `LIKE '%reembolso%'`) quebra quando o cliente pergunta "quero meu dinheiro de volta", sem palavra em comum com "política de reembolso".

O RAG resolve isso com uma ideia simples: **antes de gerar, buscar**. O sistema recupera os trechos relevantes e os entrega ao LLM como contexto, com instrução de responder a partir deles e citar as fontes. É provavelmente a arquitetura de IA aplicada mais usada em produtos reais — suporte, busca interna, assistentes sobre documentação — e, no fundo, engenharia de software comum: indexação, busca, montagem de prompt e avaliação. O modelo é só a última etapa.

## Conceitos

### Por que o LLM sozinho não basta

Da Aula 2, guarde três fatos. Primeiro: o conhecimento do modelo vem do pré-treino, com data de corte — ele não sabe o que aconteceu depois, nem conhece os documentos internos da sua empresa. Segundo: ele gera continuações plausíveis, não fatos verificados; sem fonte no contexto, um número específico ("30 dias") é uma aposta estatística. Terceiro: a janela de contexto é finita e paga por token, então "mandar tudo" não escala.

Junte os três e a conclusão é arquitetural: para perguntas sobre um acervo seu, o LLM deve ser o **redator**, não a **fonte**. A fonte é o seu banco de documentos; o trabalho do sistema é encontrar os trechos certos e colocá-los na frente do modelo na hora da pergunta. Isso é o RAG.

### O que é RAG

RAG é a sigla de *retrieval-augmented generation*, geração aumentada por recuperação. O nome diz tudo: a geração de texto do LLM é **aumentada** com trechos **recuperados** de uma base externa no momento da consulta. A técnica foi descrita num artigo de 2020 (Lewis et al., nas fontes ao final) e virou o padrão prático para "conversar com os próprios documentos".

Um RAG tem dois pipelines bem diferentes, e confundir os dois é fonte de metade dos bugs. O pipeline de **indexação** roda antes, quando os documentos entram ou mudam: ele prepara o acervo para ser buscado. O pipeline de **consulta** roda a cada pergunta: ele busca, monta o contexto e gera a resposta. Indexação é trabalho de bastidor (pode ser lento, roda em lote); consulta é caminho do usuário (precisa ser rápida).

### Pipeline de indexação: chunking, embedding, armazenamento

**Coleta e limpeza.** Os documentos chegam de arquivos, páginas, registros ou PDFs. Antes de qualquer IA, há trabalho comum de dados: extrair o texto, remover cabeçalhos e menus repetidos e guardar metadados (fonte, título, data, permissão). É o metadado que permite citar a fonte e filtrar por permissão: ninguém pode receber trecho de documento que não poderia abrir.

**Chunking.** Um documento inteiro é grande demais para ser a unidade de busca: você quer o parágrafo da política, não o manual inteiro. Chunking é fatiar em trechos (chunks) menores, cada um com um assunto coeso — por parágrafo, por seção, ou por tamanho fixo com sobreposição (overlap) entre vizinhos, para a frase cortada na fronteira não perder o sentido. O tamanho é um trade-off: pequeno demais perde contexto ("ele vale por 30 dias" — ele quem?); grande demais mistura assuntos e desperdiça janela. Não há número mágico: há medir com perguntas de teste.

**Embedding de cada chunk.** Aqui entra a Aula 2, com uma diferença: lá o embedding era de tokens dentro do LLM; aqui um modelo de embeddings dedicado recebe o texto inteiro (chunk ou pergunta) e devolve um único vetor do significado dele. Pergunta e chunk precisam do **mesmo** modelo, senão os vetores vivem em espaços diferentes e a comparação não significa nada. Trocar de modelo depois exige reindexar tudo.

**Armazenamento.** Cada chunk é guardado junto com seu vetor e seus metadados, num lugar que saiba responder "quais vetores estão mais próximos deste?". Esse lugar é o banco vetorial, tema da próxima seção.

```mermaid
flowchart LR
    A[Documentos<br/>arquivos, páginas, registros] --> B[Limpeza + metadados<br/>fonte, título, permissão]
    B --> C[Chunking<br/>fatiar em trechos coesos]
    C --> D[Embedding de cada chunk<br/>texto vira vetor]
    D --> E[(Banco vetorial<br/>chunk + vetor + metadados)]
```

### Embeddings no uso: busca por similaridade

Na Aula 2, a similaridade de cosseno media o quanto dois vetores apontam para a mesma direção: perto de 1, significados próximos; perto de 0, sem relação. Na busca, fazemos exatamente isso em escala: o vetor da pergunta é comparado com os vetores dos chunks, e os mais próximos são os candidatos a responder. É por isso que "quero meu dinheiro de volta" pode encontrar "política de reembolso" sem nenhuma palavra em comum — os vetores capturam significado, não grafia. Essa é a diferença entre busca **lexical** (palavras iguais, como `LIKE` ou TF-IDF) e busca **semântica** (significado próximo, via embeddings). As duas têm valor, e combiná-las é tema do RAG avançado; nesta aula, o foco é a semântica.

Dois cuidados com os scores. Similaridade não é probabilidade de estar certo: score alto diz "mesmo assunto", não "responde à pergunta" nem "é verdadeiro". E sempre haverá um chunk "mais próximo", mesmo para pergunta fora do acervo ("qual é a capital da França?" num suporte de loja). Por isso sistemas sérios usam um limiar mínimo e, abaixo dele, respondem que não encontraram.

### Bancos vetoriais e o Postgres com pgvector

Um banco vetorial guarda vetores e busca os vizinhos mais próximos de um vetor de consulta. Comparar com todos os chunks, um a um (busca exata, como no exemplo desta aula), funciona até certo tamanho. Com milhões de chunks, entram índices aproximados (ANN), que trocam um pouco de precisão por muita velocidade. Para o primeiro projeto, basta saber que o índice existe e é um trade-off.

Há bancos dedicados e extensões para bancos que você já usa. Para quem já tem Postgres — comum em produtos JS/TS —, a extensão **pgvector** adiciona coluna de vetor e operadores de distância, guardando chunks, vetores e metadados na mesma tabela, com filtro por metadado na mesma consulta. A vantagem é operacional: um banco só para operar. O SQL abaixo é **ilustrativo** — tipo, operadores e índices variam por versão e devem ser conferidos na documentação oficial [VERIFICAR sintaxe e limites na versão instalada]:

```sql
-- EXEMPLO ILUSTRATIVO (conferir na documentação do pgvector)
create table chunks (
  id        bigserial primary key,
  fonte     text not null,        -- metadado para citação e filtro
  titulo    text,
  texto     text not null,        -- o chunk em si
  embedding vector(1536)          -- dimensão depende do modelo de embeddings
);

-- busca dos 5 chunks mais próximos do vetor da pergunta
select fonte, texto
from chunks
order by embedding <=> $1        -- operador de distância (exemplo)
limit 5;
```

Repare: não é só o vetor. Sem texto e fonte ao lado, você acharia vizinhos sem saber o que dizer nem citar. E a dimensão é propriedade do modelo de embeddings: trocar de modelo pode mudá-la e obriga a reindexar.

### Pipeline de consulta: da pergunta à resposta com fontes

Cada pergunta percorre quatro passos. **Um:** a pergunta vira vetor, pelo mesmo modelo da indexação. **Dois:** a busca devolve os **top-k** chunks mais próximos (k de 3 a 5 é um ponto de partida comum), filtrados por metadado — por exemplo, só o que aquele usuário pode ver. **Três:** os trechos são montados no prompt, identificados pela fonte, com instrução de responder só a partir deles, citar e admitir quando não responderem. **Quatro:** o LLM gera a resposta, apresentada com citações — idealmente clicáveis.

```mermaid
flowchart LR
    A[Pergunta do usuário] --> B[Embedding da pergunta<br/>mesmo modelo da indexação]
    B --> C[Busca por similaridade<br/>top-k chunks + filtros]
    C --> D[Montar contexto<br/>trechos identificados por fonte]
    D --> E[LLM gera resposta<br/>só a partir dos trechos]
    E --> F[Resposta com fontes citadas<br/>ou 'não encontrei']
```

O passo três merece atenção porque é onde a engenharia mora. Um esqueleto de prompt de consulta, em português claro, costuma ter esta forma:

```text
Responda à pergunta usando SOMENTE os trechos abaixo.
Cite a fonte de cada afirmação no formato [fonte].
Se os trechos não responderem à pergunta, diga que não encontrou
essa informação nos documentos. Não invente prazos, valores ou regras.

Trechos:
[politica-reembolso] O cliente pode pedir reembolso em até 30 dias...
[entrega-e-frete] O prazo de entrega padrão é de 3 a 7 dias úteis...

Pergunta: em quantos dias posso pedir reembolso?
```

Isso não elimina a alucinação, mas torna a afirmação conferível e dá ao modelo uma saída honesta em vez de forçá-lo a inventar.

### Avaliação simples: perguntas de teste

RAG sem avaliação é chute com interface bonita. A avaliação mínima é um conjunto de 10 a 30 perguntas de teste com respostas esperadas, rodado a cada mudança de chunking, modelo ou prompt, cobrindo três grupos: resposta num trecho conhecido (anote qual chunk deveria vir no top-k), paráfrases sem palavras em comum (o teste da busca semântica) e perguntas fora do acervo (a resposta certa é "não encontrei").

Meça as duas metades separadamente. Na **recuperação**: o chunk certo apareceu no top-k? Na **geração**: a resposta usa só os trechos, cita a fonte certa e admite quando não sabe? Se o chunk certo nem chega ao prompt, nenhum ajuste de prompt salva; se chega e a resposta erra, o problema é contexto ou instrução. Métricas formais vêm adiante no curso; aqui, a lista de perguntas já cumpre o papel.

### O primeiro projeto: JS + Postgres, em arquitetura

O projeto desta aula — conceitual, para implementar com as ferramentas do Módulo 2 — tem esta forma: um script de indexação em Node lê os documentos (comece com Markdown de uma pasta), fatia em chunks, chama o modelo de embeddings e grava texto, vetor e metadados no Postgres com pgvector. Um endpoint de consulta gera o embedding da pergunta, busca o top-k com filtro de permissão, monta o prompt, chama o LLM e devolve resposta e fontes. Um arquivo de perguntas de teste registra acertos de recuperação e de resposta.

Registre as decisões: chunking, modelo de embeddings e dimensão, k, limiar, instrução de citação e como documentos atualizados entram (reindexar o documento inteiro ao mudar é o caminho simples para começar). Nada disso exige framework de orquestração: são funções suas chamando APIs e SQL.

## Exemplo prático comentado

O exemplo está em `exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs` (Node, sem dependências e sem LLM): pipeline inteiro em miniatura sobre quatro documentos fictícios de uma loja — chunking por parágrafo, vetores **TF-IDF** no lugar de embeddings, busca por cosseno e resposta extrativa com trechos citados. TF-IDF é busca lexical (cada dimensão é uma palavra, pesada por raridade) e mostra a mecânica sem esconder nada atrás de uma API. Trocar TF-IDF por um modelo de embeddings é o que vira busca por significado; trocar a montagem extrativa por um LLM é o que vira resposta redigida.

Rodando o arquivo, a indexação produz 12 chunks e um vocabulário de 146 termos. A pergunta "Em quantos dias posso pedir reembolso da compra?" recupera `politica-reembolso#1` com score 0,493 — o trecho dos 30 dias, correto. "Esqueci minha senha, como recupero o acesso à conta?" recupera `conta-e-senha#1` com 0,463. "Qual é a capital da França?" fica abaixo do limiar e a resposta é "não encontrei essa informação nos documentos indexados" — o comportamento honesto que queremos. E o experimento mais instrutivo: "Quero meu dinheiro de volta, como faço?" recupera `politica-reembolso#2` com 0,254 apenas porque a palavra "volta" aparece em "o valor volta para o mesmo meio de pagamento" — um acerto por acidente lexical, com o chunk errado para a pergunta (ele não diz o prazo nem como pedir). É a limitação do TF-IDF aparecendo em números: sem embeddings de verdade, paráfrase é loteria.

Código completo: `exemplos/modulo-01/aula-09/` (como rodar está no README da pasta).

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs` e confira os scores citados acima. Resultado esperado: 12 chunks, vocabulário de 146 termos e as quatro perguntas respondidas como descrito.
2. Faça suas próprias perguntas pela linha de comando, por exemplo `node exemplos/modulo-01/aula-09/rag-de-brinquedo.mjs "O frete é gratuito acima de qual valor?"`. Resultado esperado: `entrega-e-frete#2` no topo, com score em torno de 0,580.
3. Teste paráfrases sem palavras em comum com os documentos ("como devolvo um item que não serviu?") e observe a busca lexical falhar ou acertar por acidente. Anote cada caso: é a sua primeira lista de perguntas de teste.
4. Mude o `LIMIAR` no código para um valor alto (0,6) e rode de novo: perguntas legítimas passam a responder "não encontrei". Depois baixe para 0: até a capital da França ganha um trecho "relevante". Você acabou de sentir o trade-off do limiar.
5. Adicione um quinto documento fictício (por exemplo, troca de tamanho) e uma pergunta sobre ele. Confira se o chunk certo entra no top-k sem quebrar as perguntas anteriores.

## Armadilhas e erros comuns

- **Chunk ruim:** fatias que cortam a frase no meio, misturam dois assuntos ou separam a regra da exceção ("vale por 30 dias" num chunk, "exceto produtos digitais" em outro). A busca até acerta o assunto, mas o trecho entregue ao LLM está incompleto — e a resposta sai incompleta com citação e tudo. Chunking se avalia com perguntas de teste, não no olhômetro.
- **Contexto demais:** aumentar o k "para garantir" despeja trechos fracos no prompt, encarece a chamada, dilui a atenção e dá ao modelo material para misturar assuntos. Top-k pequeno com bons chunks vence top-k grande com ruído.
- **Alucinação com fonte errada:** a resposta cita um documento real, mas a afirmação não está nele — veio de outro trecho ou da memória do modelo. Citação não é prova; é um convite à conferência. Por isso a avaliação precisa checar se a afirmação está na fonte citada.
- **Sem saída para "não sei":** se o prompt não autoriza admitir ausência de informação, e a busca sempre devolve o chunk menos irrelevante, o sistema responde qualquer pergunta com o acervo errado. Limiar de similaridade e instrução de "não encontrei" são parte do desenho, não enfeite.
- **Vazar documento por permissão:** buscar no acervo inteiro e só depois pensar em quem pode ver o quê expõe trecho interno para quem não deveria. Filtro de permissão entra na busca, junto dos metadados — antes de montar o contexto.
- **Trocar o modelo de embeddings sem reindexar:** vetores de modelos diferentes não são comparáveis. Misturar vetores antigos e novos na mesma tabela produz busca silenciosamente errada.

## Boas práticas e trade-offs

Comece pelo desenho mais simples que responde com fontes e meça com perguntas de teste antes de sofisticar: busca híbrida, reranking e reescrita de pergunta são temas dos Módulos 2 e 8 e só se justificam com um erro medido que corrijam. Guarde metadados desde o primeiro dia — custam pouco na indexação e são caríssimos de reconstruir. Prefira o banco que você já opera até a escala provar o contrário. E registre as decisões (modelo, chunk, k, limiar): mudar qualquer uma muda o sistema inteiro, e sem registro não há como comparar versões.

## Resumo da aula

Um LLM sozinho responde com a memória difusa do pré-treino: sem os seus documentos, sem dados recentes e sem fonte conferível. O RAG inverte os papéis — o acervo é a fonte, o LLM é o redator. Na indexação, documentos são limpos, fatiados em chunks coesos, convertidos em vetores por um modelo de embeddings e guardados com metadados num banco vetorial (Postgres com pgvector é o caminho pragmático para quem já usa Postgres). Na consulta, a pergunta vira vetor pelo mesmo modelo, a busca por similaridade devolve o top-k de trechos, e o prompt pede resposta só a partir deles, com fontes citadas e permissão para dizer "não encontrei". Avaliação com perguntas de teste, separando erro de recuperação de erro de geração, é o que transforma a demonstração em sistema.

**Depois desta aula, você deve saber fazer:** desenhar os dois pipelines de um RAG e justificar cada etapa; escolher chunking, k e limiar como decisões medidas, não chutes; montar um prompt de consulta com trechos identificados e instrução de citação; e diagnosticar se um erro nasceu na recuperação ou na geração.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| RAG | Geração aumentada por recuperação: buscar trechos relevantes e entregá-los ao LLM como contexto antes de gerar a resposta. |
| Chunk / chunking | Trecho de documento / o ato de fatiar documentos em trechos coesos, unidade de busca e de citação. |
| Modelo de embeddings | Modelo que converte um texto inteiro num vetor de significado; pergunta e chunk usam o mesmo modelo. |
| Busca semântica | Busca por proximidade de significado entre vetores, em vez de palavras iguais. |
| Busca lexical | Busca por casamento de palavras (ex.: `LIKE`, TF-IDF); quebra em paráfrases sem termos em comum. |
| Banco vetorial | Armazenamento que guarda vetores e busca os vizinhos mais próximos de um vetor de consulta. |
| pgvector | Extensão do Postgres que adiciona coluna de vetor e operadores de distância ao banco relacional. |
| Top-k | Os k chunks mais similares à pergunta, entregues como contexto ao LLM. |
| Limiar de similaridade | Score mínimo para um trecho ser considerado relevante; abaixo dele, a resposta é "não encontrei". |
| ANN | Busca aproximada de vizinhos: troca um pouco de precisão por velocidade em acervos grandes. |
| Metadados | Dados sobre o chunk (fonte, título, data, permissão) usados para citar e filtrar. |

## Perguntas e respostas

**1. Por que não colar todos os documentos no prompt e dispensar a busca?**
Porque a janela de contexto é finita e paga por token: acervo grande não cabe, e mesmo cabendo, contexto gigante encarece, demora e dilui a atenção do modelo. A busca entrega só os trechos relevantes para aquela pergunta.

**2. Qual é a diferença entre busca lexical e busca semântica?**
A lexical casa palavras iguais ("reembolso" encontra "reembolso") e falha em paráfrases ("dinheiro de volta"). A semântica compara vetores de significado, então encontra trechos sobre o mesmo assunto mesmo sem palavras em comum.

**3. Por que pergunta e chunk precisam do mesmo modelo de embeddings?**
Porque cada modelo define seu próprio espaço vetorial. Vetores de modelos diferentes não são comparáveis: a distância entre eles não significa nada. Trocar de modelo exige reindexar o acervo.

**4. O chunk mais similar sempre responde à pergunta?**
Não. Similaridade mede mesmo assunto, não resposta nem verdade. Sempre existe um chunk "mais próximo", mesmo para pergunta fora do acervo — daí o limiar e a resposta "não encontrei".

**5. Chunk menor é sempre melhor, por ser mais preciso?**
Não. Pequeno demais perde contexto e separa regra de exceção; grande demais mistura assuntos e desperdiça janela. O tamanho certo se descobre com perguntas de teste sobre o seu acervo.

**6. Citar a fonte elimina a alucinação?**
Não. O modelo pode afirmar algo que não está na fonte citada. A citação torna a afirmação conferível — e a avaliação precisa conferir justamente isso.

**7. Preciso de um banco vetorial dedicado para começar?**
Em geral, não. Se você já opera Postgres, pgvector guarda chunks, vetores e metadados num sistema só, com filtro por metadado na mesma consulta. Banco dedicado se justifica por escala ou necessidade medida.

**8. A resposta saiu errada. Por onde começo a investigar?**
Separe as metades: o chunk certo estava no top-k entregue ao LLM? Se não, o erro é de recuperação (chunking, embedding, busca). Se estava, o erro é de geração (montagem de contexto ou instrução).

## Flashcards

| Frente | Verso |
|--------|-------|
| O que significa RAG? | Geração aumentada por recuperação: buscar trechos e gerar a resposta a partir deles. |
| Quais são os dois pipelines do RAG? | Indexação (preparar o acervo) e consulta (buscar, montar contexto, gerar). |
| Para que serve o chunking? | Fatiar documentos em trechos coesos, unidade de busca, contexto e citação. |
| Busca lexical vs. semântica? | Palavras iguais vs. significado próximo via vetores. |
| Por que o mesmo modelo de embeddings? | Vetores de modelos diferentes vivem em espaços incomparáveis. |
| O que é top-k? | Os k chunks mais similares à pergunta, entregues ao LLM. |
| Para que serve o limiar de similaridade? | Abaixo dele, responder "não encontrei" em vez de forçar um trecho irrelevante. |
| Citação garante verdade? | Não; torna a afirmação conferível. A fonte citada pode não conter a afirmação. |
| Erro de recuperação ou de geração: como separar? | Chunk certo fora do top-k = recuperação; dentro e resposta errada = geração. |
| Vantagem do pgvector para quem já usa Postgres? | Vetores, texto e metadados num banco só, com filtro na mesma consulta. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-09-exercicios.md`
(gabarito em arquivo separado, na mesma pasta). Em resumo: (1) desenhar
os pipelines para um acervo dado; (2) decidir chunking com trade-offs;
(3) estender o RAG de brinquedo e montar perguntas de teste; (4)
diagnosticar erros de recuperação e de geração; (5) projetar o primeiro
RAG com JS e Postgres em arquitetura.

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (2020) — o artigo que nomeou e descreveu o RAG: https://arxiv.org/abs/2005.11401
- Documentação do pgvector — instalação, tipos, operadores e índices da extensão: https://github.com/pgvector/pgvector
- Documentação de embeddings da OpenAI — como modelos de embeddings são usados para busca: https://platform.openai.com/docs/guides/embeddings
- [Aula 2 — LLMs por dentro](aula-02-introducao-a-llms.md) — embeddings e similaridade de cosseno, base desta aula.

## Próxima aula

Na Aula 10, "Modelo aberto ou fechado? Open-source vs. proprietário", a decisão sai da arquitetura e vai para a escolha do modelo que roda nela — incluindo rodar modelos localmente. O RAG que você desenhou aqui volta no Módulo 2, orquestrado com APIs de verdade, e no Módulo 8, como padrão arquitetural.
