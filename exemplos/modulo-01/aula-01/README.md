# Exemplo — Aula 1: De onde veio a IA: história e contexto (linha do tempo)

Programa em JavaScript (Node.js), sem nenhuma dependência, que imprime no
terminal os principais marcos da história da IA a partir de dados
estruturados, filtra por era e calcula os maiores intervalos entre marcos
(útil para visualizar os "invernos da IA" discutidos na aula).

## Como rodar

Pré-requisito: Node.js instalado (qualquer versão recente com suporte a
módulos `.mjs`).

```bash
# Na pasta deste exemplo:
node linha-do-tempo.mjs

# Filtrar por uma era:
node linha-do-tempo.mjs --era "Deep Learning"

# Mostrar só marcos a partir de um ano:
node linha-do-tempo.mjs --desde 2000
```

Eras disponíveis: Fundamentos, IA simbólica, Sistemas especialistas,
ML estatístico, Deep Learning, Transformers, Era dos LLMs, Agentes.

## O que observar

- Os marcos são um array de objetos (`ano`, `era`, `titulo`, `resumo`):
  dado separado da apresentação.
- `filtrarPorEra` e `intervalos` são funções puras sobre esse array —
  o mesmo padrão que você usará depois para manipular respostas de APIs
  de IA.
- Os maiores intervalos entre marcos ajudam a discutir por que o progresso
  da IA foi em ciclos, não em linha reta.
