# NotebookLM — como usar este curso no Google NotebookLM

Esta pasta guarda os **consolidados por módulo**: um único arquivo Markdown
autocontido com as aulas concluídas de cada módulo, feito para ser
importado como fonte no [Google NotebookLM](https://notebooklm.google.com)
e gerar podcast (Audio Overview), flashcards, quiz, mapa mental e guia de
estudo.

> **Status:** Módulo 1 completo (11 aulas) — importe `modulo-01.md`.
> `modulo-01-piloto.md` (só as 3 primeiras aulas) ficou como registro do piloto.
> Os demais módulos entram aqui
> conforme forem concluídos. Não importe o repositório inteiro de uma vez:
> o caminho confiável é **um consolidado por notebook** (ou por módulo).

## Passo a passo para importar

1. Abra o NotebookLM e crie um notebook novo (ex.: "IA Aplicada — Módulo 1").
2. Em **Adicionar fonte** (ou "Add source"), escolha enviar arquivo
   ("Upload") e selecione o consolidado do módulo desta pasta
   (ex.: `modulo-01.md`; `modulo-XX.md` nos módulos
   completos).
3. Aguarde a fonte ser processada e confira se o resumo automático bate
   com o escopo do módulo (se ele "inventar" temas, provavelmente a fonte
   errada entrou).
4. Gere o material que quiser no painel do notebook (Audio Overview,
   flashcards, quiz, mapa mental, guia de estudo) e use os prompts prontos
   abaixo para direcionar a geração.
5. Para o módulo seguinte, crie **outro notebook** com o consolidado dele.
   Misturar módulos num notebook só mistura o escopo das perguntas.

Se preferir, também dá para colar o texto do consolidado como fonte de
texto ("Copied text"), mas o upload do arquivo é o caminho mais fiel.

## Limites: confirme na interface

Os limites do NotebookLM (número de fontes por notebook, tamanho máximo
por fonte, recursos disponíveis por plano/idioma) **mudam com o tempo** e
não estão cravados aqui de propósito. Antes de consolidar um módulo grande
— e principalmente antes de tentar o curso inteiro num arquivo só —
confira os limites atuais na própria interface do NotebookLM. Se um
consolidado não couber, divida o módulo em duas fontes (ex.:
`modulo-XX-parte-1.md` e `modulo-XX-parte-2.md`) mantendo o contexto no
início de cada parte.

## Prompts prontos

Cole no chat do notebook (ou no campo de personalização da geração, quando
houver) depois de importar o consolidado:

### Podcast (Audio Overview)

```text
Gere um Audio Overview como uma conversa entre dois professores
experientes ensinando desenvolvedores. Cubra os conceitos centrais do
módulo, os exemplos práticos e as armadilhas mais comuns. Evite ler
listas; explique com analogias e situações reais de trabalho.
```

### Flashcards

```text
Crie flashcards apenas dos conceitos, definições, diferenças entre
abordagens e decisões práticas do módulo. Pergunta curta e direta,
resposta de no máximo duas frases. Não crie cards de detalhes triviais
nem de nomes de ferramentas sem contexto.
```

### Quiz

```text
Crie um quiz de múltipla escolha focado em aplicação prática: situações
reais de desenvolvimento em que eu preciso escolher a abordagem certa.
Inclua a explicação de por que cada alternativa está certa ou errada.
```

### Guia de estudo

```text
Monte um guia de estudo do módulo com os objetivos, os conceitos em
ordem de importância, o que eu devo saber fazer ao final e um plano de
revisão de 7 dias.
```

### Mapa mental

```text
Monte um mapa mental do módulo com os conceitos centrais no centro e,
para cada um: definição em uma frase, um exemplo prático e a armadilha
mais comum. Conecte conceitos que dependem um do outro.
```

## Como os consolidados são gerados (para quem produz o curso)

- Fonte de verdade é a aula em `docs/`; o consolidado é derivado dela,
  seguindo `templates/template-notebooklm.md`.
- Manter texto corrido, glossário, perguntas e respostas e flashcards;
  remover navegação e links internos, substituindo por contexto escrito.
- Um arquivo por módulo (`modulo-XX.md`); enquanto o módulo estiver
  incompleto, sufixo `-piloto` e aviso de recorte parcial no início.
- Aula alterada → consolidado atualizado na mesma entrega.
