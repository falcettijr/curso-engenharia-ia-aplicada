# Exemplo — Aula 11: agente de brinquedo (loop, ferramentas e guardrail)

Código de apoio da Aula 11 do Módulo 1 (Agentes em ação: um panorama da
automação avançada). Sem dependências e sem chamar nenhum LLM; basta
Node.js instalado.

## Como rodar

```bash
node agente-de-brinquedo.mjs
```

## O que ele mostra

Um agente simulado corrige um bug ("desconto não é aplicado") em etapas,
seguindo o loop **percepção → raciocínio → ação → feedback**:

1. **Ferramentas simuladas** — `rodarTestes`, `buscarTexto`, `lerArquivo`
   e `aplicarPatch` são funções comuns sobre um projeto em memória. O
   agente só enxerga o que elas devolvem.
2. **Decisão em etapas** — a função `decidirProximaAcao` escolhe a próxima
   ferramenta a partir do estado acumulado (o que já tentou, o que o
   feedback disse). Num agente real, esse papel é do LLM; aqui são regras
   escritas à mão, para o esqueleto ficar visível.
3. **Guardrail** — escrita só é permitida numa lista de arquivos
   aprovados; ação fora da lista é bloqueada antes de executar.
4. **Limite de passos** — o programa roda duas vezes: na primeira, o
   agente conclui em 5 ações; na segunda, com limite de 3 passos, o loop
   é interrompido e o controle volta para quem chamou. É o freio contra
   o agente que roda para sempre (*runaway loop*).
5. **Log de decisões** — cada passo imprime decisão, ação e feedback.
   Sem esse registro, depurar um agente vira adivinhação.

É um modelo de brinquedo: não há modelo de linguagem, rede nem arquivos
reais. O aprofundamento — padrões de raciocínio, function calling,
memória e autonomia com limites — é o Módulo 4 do curso.
