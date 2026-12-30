# Exemplo — Aula 8: servidor de ferramentas de brinquedo (simulação)

Código de apoio da Aula 8 do Módulo 1 (MCP e automação no dia a dia: um
panorama). Sem dependências; basta Node.js instalado.

> ⚠️ **Isto é uma simulação didática, não MCP de verdade.** Não há protocolo,
> transporte, host, cliente MCP nem rede: é um único arquivo que imita, em
> miniatura, as ideias de registro de ferramentas, schema de argumentos,
> validação antes de executar e log de chamadas. Construir um servidor MCP
> real é o Módulo 3 do curso.

## Como rodar

```bash
node servidor-de-ferramentas-de-brinquedo.mjs
```

## O que ele mostra

1. **Descoberta**: três ferramentas registradas (`buscar_na_documentacao`,
   `sugerir_casos_de_teste` e `resumir_texto`), cada uma com nome, descrição
   escrita para quem decide usá-la e schema dos argumentos.
2. **Chamadas válidas**: busca num acervo fictício de documentação, sugestão
   de casos de teste e resumo por corte de palavras — cada uma registrada no
   log com `status=ok`.
3. **Chamadas recusadas**: campo obrigatório faltando, tipo errado com campo
   não previsto (`apagarTudo`) e ferramenta inexistente
   (`apagar_banco_de_dados`) — nenhuma executa, e todas deixam rastro no log
   com `status=recusada`.

A lição que fica: quem executa valida a entrada contra o schema e registra o
que fez (e o que tentaram fazer). Num servidor MCP real, essas mesmas ideias
ganham protocolo, transporte e permissões de verdade — assunto do Módulo 3.
