# Exemplo — Aula 6: construtor e validador de prompts

Código de apoio da Aula 6 do Módulo 1 (Prompts que funcionam: o básico bem
feito). Sem dependências; basta Node.js instalado.

## Como rodar

```bash
node construtor-prompts.mjs
```

## O que ele mostra

1. **Montar**: `montarPrompt(partes)` recebe um objeto com `contexto`,
   `tarefa`, `restricoes`, `formato` e `exemplos` e devolve o texto final
   do prompt, com seções rotuladas (listas viram bullets).
2. **Validar**: `validarPrompt(partes)` roda um checklist de nove regras
   da anatomia do prompt — contexto presente, tarefa com verbo de ação,
   uma tarefa principal, restrições explícitas, formato definido, exemplo
   few-shot, sem placeholders esquecidos, pedido de verificação e tamanho
   sob controle — e devolve nota (0–100) e uma dica acionável para cada
   item reprovado.
3. **Antes/depois**: o mesmo pedido ("validar CPF") em versão fraca
   (2/9 itens, nota 22/100) e bem feita (9/9, nota 100/100).

A nota mede especificação — quantas decisões você tomou antes de pedir, em
vez de deixar o modelo adivinhar. Ela não garante resposta certa: verificar
a saída (executar, testar, conferir fontes) continua sendo sua parte do
ciclo, como a aula explica.
