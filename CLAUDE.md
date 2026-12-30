# CLAUDE.md — regras permanentes do curso de Engenharia de IA Aplicada

Este arquivo vale para qualquer agente de IA (Claude ou outro) trabalhando
neste repositório. Leia também o [ementa.md](ementa.md) antes de produzir
conteúdo: ele diz quais aulas existem, o status de cada uma e onde cada
conceito é ensinado.

## O que é este projeto

Curso online em pt-BR, em formato de repositório, a partir da ementa de uma
pós-graduação em Engenharia de IA Aplicada (12 módulos, 104 aulas
previstas). Estado atual: **piloto** — fundação pronta e as 3 primeiras
aulas do Módulo 1. Não prometa nem pressuponha aulas que ainda não existem;
o status real está no `ementa.md`.

## Regras permanentes

1. **Idioma e tom.** Português do Brasil em tudo (texto, títulos, commits).
   Tom de professor experiente falando com desenvolvedores: direto,
   concreto, sem marketing e sem enrolação.
2. **Aula completa, não resumo.** Cada aula segue o template em
   `templates/template-aula.md`, com todas as seções obrigatórias: texto
   corrido explicativo (não só bullets), exemplo prático, mão na massa,
   armadilhas, boas práticas/trade-offs, resumo, glossário, perguntas e
   respostas (5–10), flashcards, exercícios e fontes oficiais com data de
   consulta. Meta: 2.500–4.500 palavras de conteúdo útil por aula.
3. **Linguagem dos exemplos.** JavaScript/TypeScript é a linguagem
   principal, salvo quando o tema pedir outra (registre o porquê na aula).
   Código de exemplo deve ser executável e ficar em `exemplos/`, com a
   aula referenciando o arquivo.
4. **Conteúdo original, títulos próprios.** Escreva a partir dos tópicos da
   ementa; não copie texto, slides nem exercícios de terceiros (incluindo
   o material do curso original da pós). Os títulos de módulos e aulas são
   reescritos com palavras aproximadas/equivalentes — nunca os títulos
   exatos da ementa original — mantendo o sentido e os termos técnicos
   consagrados (LLM, MCP, RAG, fine-tuning etc.). Os títulos vigentes estão
   no `ementa.md`; aula nova ou renomeada segue a mesma regra. Cite
   documentação oficial com link e data de consulta.
5. **Um conceito, um lugar.** Cada conceito é ensinado **uma vez** em
   profundidade, no módulo indicado na seção "Sobreposições decididas" do
   `ementa.md` (ex.: MCP no Módulo 3, agentes no Módulo 4, RAG introdutório
   no Módulo 1 e aprofundado nos Módulos 2 e 8). Nas outras aulas, apenas
   referencie com link interno — nunca repita a explicação.
6. **Uma fonte de verdade por aula.** O Markdown em `docs/` é a aula.
   Slides (`slides/`, Marp, 12–20 por aula) e o consolidado NotebookLM
   (`notebooklm/modulo-XX.md`) são **derivados** dela, nunca escritos como
   versões divergentes à mão. Se a aula mudar, atualize os derivados.
7. **Não invente.** APIs, preços, limites, versões, nomes de planos e
   capacidades de ferramentas mudam rápido. Sem certeza, marque
   `[VERIFICAR]` no texto e liste os itens no resumo da sessão. Nomes de
   ferramentas vindos da ementa original são tópicos, não garantia de que
   a ferramenta ainda existe ou funciona igual — confira na fonte oficial
   ao escrever a aula.
8. **Status sempre atualizado.** Ao concluir/revisar uma aula, atualize o
   status no `ementa.md` (pendente → concluída → revisada) e, se for aula
   nova no site, a navegação do `mkdocs.yml` e a página do módulo.
9. **Decisões registradas.** Juntar tópicos pequenos, dividir tópicos
   grandes ou desviar da ementa original: registre a decisão e a
   justificativa curta no `ementa.md`. Decisão provisória tomada sem o
   Sergio: marque `[DECISÃO PROVISÓRIA]` e proponha no resumo da sessão —
   não improvise em silêncio.
10. **Compatibilidade com NotebookLM.** Aulas e consolidados devem ser
    autocontidos: título e contexto explícitos no início (módulo, aula,
    pré-requisitos), texto corrido, glossário, perguntas e respostas e
    flashcards — podcast e flashcards nascem do texto, não de bullets. No
    consolidado, remova navegação/links internos e substitua por contexto
    escrito (ver `templates/template-notebooklm.md`).
11. **Commits pequenos e descritivos**, um por aula ou por módulo, em
    pt-BR, dizendo o que entrou (ex.: `Módulo 1: aula 4 — primeira IA do
    zero em JS`).
12. **Trabalho por fases.** Nada de produzir o curso inteiro de uma vez:
    piloto → revisão do Sergio → um módulo por vez, na ordem do
    `ementa.md`, com resumo ao fim de cada módulo (aulas, tamanhos,
    decisões provisórias, itens `[VERIFICAR]`, pendências).

## Estrutura e convenções de nomes

```text
docs/modulo-XX/index.md                 # página do módulo
docs/modulo-XX/aula-NN-<slug>.md        # aula (fonte de verdade)
slides/modulo-XX/aula-NN-<slug>.md      # deck Marp da mesma aula
exemplos/modulo-XX/aula-NN/             # código executável da aula
exercicios/modulo-XX/aula-NN-<slug>.md  # enunciados
exercicios/modulo-XX/aula-NN-<slug>-gabarito.md
notebooklm/modulo-XX.md                 # consolidado do módulo
```

- `XX` e `NN` com dois dígitos; `<slug>` em minúsculas, sem acento, com
  hífens, derivado do título da aula no `ementa.md`.
- Diagramas em Mermaid dentro da aula (o site renderiza via
  `pymdownx.superfences`); nos slides, diagrama simples ou imagem gerada a
  partir dele.
- Links internos entre aulas: caminho relativo para o `.md` da aula-alvo.

## Antes de dizer que terminou

- [ ] Aula segue o template, com todas as seções obrigatórias.
- [ ] Nenhum conceito já ensinado foi reexplicado (só referenciado).
- [ ] Código de exemplo roda como está escrito (ou a limitação está dita).
- [ ] Slides correspondem ao texto atual da aula.
- [ ] Status no `ementa.md`, navegação do `mkdocs.yml` e página do módulo
      atualizados.
- [ ] Itens `[VERIFICAR]` e `[DECISÃO PROVISÓRIA]` listados no resumo.
