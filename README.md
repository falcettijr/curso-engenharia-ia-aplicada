# Engenharia de IA Aplicada — curso online

Curso online em português do Brasil, em formato de repositório, para
desenvolvedores que querem sair do "uso o chat de IA" para "construo
sistemas com IA": LLMs, APIs generativas, MCP, agentes, RAG, arquitetura,
fine-tuning, segurança e um projeto integrador (Micro-SaaS), fechando com
carreira e entrevistas.

O roteiro vem da ementa de uma pós-graduação em Engenharia de IA Aplicada
(12 módulos), reorganizada em aulas completas e com os títulos de módulos
e aulas reescritos com palavras próprias — texto corrido, exemplos em
JavaScript/TypeScript, exercícios, glossário e flashcards — e não em
resumos de tópicos. O conteúdo das aulas é original, escrito a partir dos
tópicos da ementa.

**Site do curso:** https://falcettijr.github.io/curso-engenharia-ia-aplicada/

## Status honesto: Módulo 1 completo

Produção um módulo por vez, com estudo e revisão entre eles. O que existe hoje:

- ✅ A fundação: estrutura, templates, site (MkDocs Material), workflow de
  publicação e instruções do NotebookLM.
- ✅ **Módulo 1 completo: 11 aulas**, com slides, exercícios com gabarito, exemplos executáveis e consolidado para o NotebookLM.
- ⏳ Todo o resto está **planejado, não escrito**: são 104 aulas previstas
  no total (ver [ementa.md](ementa.md)), das quais 93 estão pendentes.

Não trate a trilha abaixo como curso pronto. Ela é o mapa do que será
produzido, módulo a módulo, com revisão entre um módulo e outro. O status
aula a aula fica em [ementa.md](ementa.md) e é a fonte da verdade sobre o
que já existe.

## Para quem é

- Desenvolvedores (o foco prático é JavaScript/TypeScript) que já programam
  e querem aplicar IA em produtos reais.
- Quem quer entender LLMs, agentes, MCP e RAG por dentro o suficiente para
  tomar decisões de arquitetura — não só chamar uma API.
- Quem estuda melhor com texto + slides + revisão ativa (flashcards, quiz
  e podcast gerados no NotebookLM a partir das aulas).

Pré-requisito geral: programar com autonomia em alguma linguagem moderna e
ler JavaScript/TypeScript sem dificuldade. Não é um curso de matemática de
ML nem de treino de modelos do zero em escala; quando um conceito de fundo
importa (transformers, embeddings, tensores), ele é explicado no nível que
um dev precisa para usar e depurar.

## Trilha dos 12 módulos

| # | Módulo | Aulas previstas | Status |
|---|--------|----------------:|--------|
| 1 | Base de IA e LLMs para quem programa | 11 | ✅ Completo (11 aulas) |
| 2 | APIs generativas e engenharia de prompts | 9 | ⏳ Planejado |
| 3 | MCP na prática: Model Context Protocol | 9 | ⏳ Planejado |
| 4 | Construindo agentes autônomos | 10 | ⏳ Planejado |
| 5 | IA aplicada a UX e interfaces | 7 | ⏳ Planejado |
| 6 | IA no dia a dia de DevOps | 12 | ⏳ Planejado |
| 7 | IA para gerir projetos | 10 | ⏳ Planejado |
| 8 | Arquitetando sistemas com IA | 7 | ⏳ Planejado |
| 9 | Dados e ajuste fino de modelos (fine-tuning) | 6 | ⏳ Planejado |
| 10 | Segurança, governança e responsabilidade em IA | 9 | ⏳ Planejado |
| 11 | Capstone: construindo um Micro-SaaS com IA | 5 | ⏳ Planejado |
| 12 | Carreira e entrevistas em IA aplicada | 9 | ⏳ Planejado |
| | **Total** | **104** | **11 concluídas** |

A lista completa de aulas, com status individual e as decisões de
reorganização (tópicos juntados/divididos e onde cada conceito repetido na
ementa original é ensinado de verdade), está em [ementa.md](ementa.md).

## Como estudar

Cada aula tem **uma única fonte de verdade**: o Markdown completo em
`docs/`. Slides, site e pacote NotebookLM são derivados dela.

1. **Leia a aula** no site publicado (GitHub Pages) ou direto no GitHub,
   em `docs/modulo-XX/`. Comece por
   [docs/modulo-01/index.md](docs/modulo-01/index.md).
2. **Revise pelos slides** em `slides/modulo-XX/` (Marp, 12–20 slides por
   aula): eles resumem, não substituem o texto.
3. **Faça os exercícios** em `exercicios/` antes de abrir o gabarito, e
   rode o código de `exemplos/` quando a aula tiver código.
4. **Revisão ativa no NotebookLM**: importe o consolidado do módulo em
   `notebooklm/` e gere podcast (Audio Overview), flashcards, quiz e guia
   de estudo. Passo a passo e prompts prontos em
   [notebooklm/README.md](notebooklm/README.md).

Ritmo sugerido: uma aula por sessão de estudo (leitura + exercícios),
revisando os flashcards da aula anterior antes de começar a próxima.

## Como rodar localmente

### Site (MkDocs Material)

Pré-requisito: Python 3 com `pip`.

```bash
pip install -r requirements.txt
mkdocs serve        # site local com recarregamento automático
mkdocs build        # gera a pasta site/ (não versionada)
```

A navegação e as extensões ficam em [mkdocs.yml](mkdocs.yml). A publicação
no GitHub Pages é feita pelo workflow
[.github/workflows/pages.yml](.github/workflows/pages.yml) a cada push na
branch principal — observada a nota sobre repositório privado e plano do
GitHub registrada no próprio workflow.

### Slides (Marp)

Os slides são Markdown com frontmatter Marp. Com Node.js instalado:

```bash
npx @marp-team/marp-cli slides/modulo-01/aula-01-historia-e-contexto-da-ia.md --pdf
npx @marp-team/marp-cli slides/modulo-01/aula-01-historia-e-contexto-da-ia.md --html
```

(Os nomes de arquivo acima são o padrão `aula-NN-<slug>.md`; confira os
arquivos existentes em `slides/modulo-01/`.) Também dá para abrir o
Markdown numa extensão Marp do editor e exportar por lá.

## Estrutura do repositório

```text
.
├── README.md                  # esta página
├── CLAUDE.md                  # regras permanentes do projeto (para agentes de IA)
├── AGENTS.md                  # ponteiro curto para o CLAUDE.md
├── ementa.md                  # ementa reorganizada: aulas, status, sobreposições
├── mkdocs.yml                 # configuração do site
├── requirements.txt           # dependências do site (mkdocs-material)
├── docs/                      # fonte de verdade das aulas + site
│   ├── index.md
│   └── modulo-01/
│       ├── index.md
│       └── aula-NN-<slug>.md
├── slides/                    # decks Marp, um por aula
│   └── modulo-01/
├── exemplos/                  # código executável das aulas
│   └── modulo-01/
├── exercicios/                # enunciados e gabaritos separados
│   └── modulo-01/
├── notebooklm/                # consolidados por módulo p/ Google NotebookLM
│   └── README.md
├── templates/                 # templates de aula, slides, módulo e NotebookLM
└── .github/workflows/         # publicação do site no GitHub Pages
```

## Regras do projeto

Quem for escrever ou revisar aulas (humano ou agente de IA) deve ler
[CLAUDE.md](CLAUDE.md) antes: idioma, padrão de aula, regra de não repetir
conceito, proibição de inventar APIs/preços/versões e atualização do
status em [ementa.md](ementa.md).

## Licença e uso

Conteúdo de **uso pessoal e de estudo** por enquanto. A licença ainda está
**a decidir** — não reutilize nem redistribua o conteúdo até isso ser
definido aqui. A ementa original é apenas o roteiro; o texto das aulas é
original e não reproduz material de terceiros.
