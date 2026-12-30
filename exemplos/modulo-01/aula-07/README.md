# Exemplo da Aula 7 — Regras de projeto para IA, validadas

Módulo 1, Aula 7 — IA no editor: acelerando o trabalho de dev.

Um arquivo de regras de projeto para IA, comentado seção a seção, e um
validador em Node.js sem dependências que lê esse arquivo, confere a
estrutura e resume as regras. É a peça que torna o código gerado pela IA
mais consistente — e o validador é o lembrete de que regra boa se confere,
não se promete.

## Arquivos

| Arquivo | O que é |
|---------|---------|
| `regras-ia-exemplo.md` | Modelo comentado de regras de projeto: contexto, stack e comandos, convenções, segurança, fluxo de trabalho e proibições. |
| `validar-regras.mjs` | Validador sem dependências: estrutura, regras vagas/longas, placeholders e padrões de segredo. |

## Como rodar

Requer apenas Node.js instalado:

```bash
node validar-regras.mjs
```

Sem argumento, valida o `regras-ia-exemplo.md` desta pasta. Para validar
o arquivo de regras do seu projeto:

```bash
node validar-regras.mjs caminho/do/seu-arquivo-de-regras.md
```

## O que observar

- O **resumo por seção**: quantas regras em cada uma — é assim que você
  enxerga o arquivo como a IA o recebe, como contexto permanente.
- **Erro reprova** (código de saída 1): seção obrigatória ausente,
  possível segredo no formato nome=valor, arquivo sem título ou sem regras.
- **Aviso não reprova**: regra vaga ("código limpo", "boas práticas"),
  regra longa demais, seção com menos de 2 regras, placeholder esquecido.
- Comentários HTML são ignorados: no exemplo eles explicam o porquê de
  cada seção para você; na sua versão, apague-os — são ruído no contexto.

## Conceitos ligados ao código

| Conceito da aula | Onde aparece |
|---|---|
| Regras específicas, verificáveis e curtas | Seções de `regras-ia-exemplo.md`; avisos de regra vaga/longa no validador |
| Nunca colar segredo | Seção "Segurança" do exemplo; padrão de segredo que reprova no validador |
| Contexto permanente tem custo | Resumo por seção e total de regras impressos pelo validador |
| Regra não é garantia | O validador confere o arquivo; lint, teste e revisão conferem o código gerado |

## Experimentos sugeridos

1. Apague a seção "Segurança" de uma cópia e rode o validador: ele reprova.
2. Adicione a regra "escreva código limpo e siga boas práticas": aviso de
   regra vaga. Reescreva-a de forma verificável e veja o aviso sumir.
3. Adicione uma linha falsa com cara de segredo (valor inventado, nunca um
   real): o validador reprova. É esse o comportamento que você quer antes
   de o arquivo ir para o repositório — e para a ferramenta de IA.
4. Adapte o modelo a um projeto seu, valide e instale no nome/formato que
   a sua ferramenta espera `[VERIFICAR na documentação oficial]`.
