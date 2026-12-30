# Módulo 1 — Base de IA e LLMs para quem programa

O módulo de entrada do curso. A ideia é simples: antes de ligar um LLM ao
seu produto, entender o que ele é, de onde veio, o que ele faz bem, onde
ele quebra — e já sair usando IA no trabalho de dev com algum critério.
Nada de matemática pesada: o nível de fundo é o que um desenvolvedor
precisa para usar, depurar e tomar decisão.

!!! success "Status do módulo: completo"
    As **11 aulas estão prontas**, com slides, exercícios com gabarito,
    exemplos executáveis e consolidado para o NotebookLM. O restante do
    curso será produzido um módulo por vez, após o estudo deste.

## Objetivos do módulo

Ao final do Módulo 1, você deve ser capaz de:

- Situar a IA atual numa linha do tempo e explicar, sem misticismo, como
  chegamos a ML, deep learning e LLMs.
- Explicar como um LLM funciona por dentro no nível que importa para quem
  programa: tokens, embeddings, attention e transformers.
- Distinguir IA, machine learning e deep learning, e dizer onde cada um
  entra num produto.
- Criar e treinar uma rede neural pequena em JavaScript, entendendo o
  ciclo dados → treino → validação → inferência.
- Escrever prompts básicos que geram respostas úteis para codar, depurar
  e documentar.
- Reconhecer o que são MCP, RAG e agentes (panorama) — a profundidade vem
  nos Módulos 3, 2/8 e 4, respectivamente.
- Comparar modelo aberto vs. proprietário e rodar um modelo localmente.

## Pré-requisitos

- Programar com autonomia; ler JavaScript/TypeScript sem dificuldade.
- Noções de web (HTTP, JSON, front e back) — o módulo usa exemplos na web.
- Nenhum pré-requisito de matemática de ML: tensores e redes neurais são
  apresentados do zero, no recorte prático.

## Trilha das aulas

| Aula | Título | Status |
|-----:|--------|--------|
| 1.1 | [De onde veio a IA: história e contexto](aula-01-historia-e-contexto-da-ia.md) | ✅ Concluída |
| 1.2 | [LLMs por dentro: transformers, embeddings e attention](aula-02-introducao-a-llms.md) | ✅ Concluída |
| 1.3 | [Machine Learning na web: tensores e redes neurais](aula-03-fundamentos-de-web-machine-learning.md) | ✅ Concluída |
| 1.4 | [Sua primeira IA do zero, em JavaScript](aula-04-primeira-ia-do-zero.md) | ✅ Concluída |
| 1.5 | [ML na web em projetos reais](aula-05-ml-na-web-projetos-reais.md) | ✅ Concluída |
| 1.6 | [Prompts que funcionam: o básico bem feito](aula-06-prompts-que-funcionam.md) | ✅ Concluída |
| 1.7 | [IA no editor: acelerando o trabalho de dev](aula-07-ia-no-editor.md) | ✅ Concluída |
| 1.8 | [MCP e automação no dia a dia: um panorama](aula-08-mcp-e-automacao-panorama.md) | ✅ Concluída |
| 1.9 | [Busca por significado: RAG, embeddings e o primeiro projeto](aula-09-rag-busca-por-significado.md) | ✅ Concluída |
| 1.10 | [Modelo aberto ou fechado? Open-source vs. proprietário](aula-10-modelo-aberto-ou-fechado.md) | ✅ Concluída |
| 1.11 | [Agentes em ação: um panorama da automação avançada](aula-11-agentes-em-acao-panorama.md) | ✅ Concluída |

## Como estudar este módulo

Roteiro detalhado, aula por aula, em [Roteiro de estudo](roteiro-de-estudo.md).

1. Leia a aula aqui no site, na ordem — cada uma pressupõe as anteriores.
2. Revise pelos slides em `slides/modulo-01/` (resumo visual, não
   substitui o texto).
3. Faça os exercícios em `exercicios/modulo-01/` antes de abrir o
   gabarito; rode o código de `exemplos/modulo-01/` quando houver.
4. Para revisão ativa, importe o consolidado do módulo (`notebooklm/modulo-01.md`) no NotebookLM e
   gere podcast, flashcards e quiz — passo a passo em
   `notebooklm/README.md` (raiz do repositório).

## Conexão com o restante do curso

Este módulo planta, em panorama, os três fios que o curso inteiro puxa:
**prompts** (básico aqui, avançado no Módulo 2), **RAG** (primeiro projeto
aqui, aprofundado nos Módulos 2 e 8) e **agentes/MCP** (panorama aqui,
profundidade nos Módulos 4 e 3). Quem termina o Módulo 1 sabe o vocabulário
e o mapa; os módulos seguintes transformam cada fio em habilidade de
construção, até o capstone do Módulo 11 juntar tudo num Micro-SaaS.
