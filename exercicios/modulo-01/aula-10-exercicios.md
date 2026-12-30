# Exercícios — Módulo 1, Aula 10: Modelo aberto ou fechado? (open-source vs. proprietário)

Pré-requisitos: Aula 2, Aula 10 e JavaScript básico. O gabarito está em
`aula-10-gabarito.md` — tente antes de consultar. Nenhum exercício pede
preço, versão ou especificação de modelo real: onde isso importaria,
responda com o critério e marque o que você verificaria [VERIFICAR].

## Exercício 1 — Pesos abertos ou open source? (conceitual)

Um modelo anuncia "open source" e permite baixar os pesos. Ao ler os
termos, você descobre: dados de treino não publicados, código de treino
não publicado e licença que proíbe uso comercial acima de certa escala
sem acordo separado.

1. Esse modelo é open source completo? Justifique camada por camada.
2. Qual é o termo tecnicamente honesto para ele?
3. Sua empresa pretende usá-lo num produto pago que pode crescer.
   O que você faz antes de adotar, e o que registra?

## Exercício 2 — Vetos antes da pontuação (decisão)

Para cada cenário, liste os vetos (restrições duras) e diga quais dos
três arranjos — API proprietária, pesos abertos hospedados, pesos
abertos locais — sobrevivem a eles:

a) App de campo para técnicos em áreas sem internet, que resume
   anotações no próprio aparelho.
b) Assistente interno de um hospital que resume prontuários; por
   política interna e base legal, o dado não sai da rede do hospital.
c) Startup de duas pessoas validando um gerador de descrições de
   produto, sem dados sensíveis, precisando lançar em duas semanas.
d) Banco que precisa auditar exatamente qual modelo e versão gerou
   cada resposta a clientes, e reproduzir o comportamento depois.

## Exercício 3 — Custo total, não preço por token (análise)

Uma equipe compara "preço por token da API" com "aluguel mensal da GPU"
e conclui que hospedar é mais barato. Liste pelo menos cinco custos ou
fatores que essa comparação ignora, dizendo de que lado cada um pesa.
Depois, descreva em que condições de volume e utilização cada curva
(API vs. infraestrutura própria) tende a vencer, e quais quatro
medidas você coletaria antes de decidir [VERIFICAR preços na data].

## Exercício 4 — Rode e modifique o framework (prático, com código)

Use `exemplos/modulo-01/aula-10/decisao-modelo.mjs`.

1. Rode o arquivo e registre a recomendação de cada um dos cinco
   cenários e onde a vencedora ganha e perde.
2. Adicione um sexto cenário: "escola que quer um tutor de matemática
   no laboratório, sem internet, com computadores modestos". Defina
   pesos e vetos coerentes e justifique a recomendação obtida.
3. No cenário da startup, aumente o peso de privacidade passo a passo
   até a recomendação mudar. A partir de que peso isso acontece?
   O que essa análise de sensibilidade diz sobre a robustez da decisão?
4. Explique por que as notas do exemplo não podem ser usadas num
   projeto real e o que substituiria cada uma das seis notas.

## Exercício 5 — Modelo local e quantização (conceitual + decisão)

Um desenvolvedor quer rodar localmente, no notebook dos usuários, um
assistente que classifica e-mails e resume textos curtos.

1. Explique o que a quantização faz, o que ela viabiliza e qual é o
   preço dela. Como ele mede esse preço?
2. Além dos pesos, o que mais consome memória durante a geração, e
   como isso limita o tamanho do contexto em hardware modesto?
3. Cite três custos do arranjo local que não aparecem como "preço por
   requisição" e como ele os mitigaria.
4. Em que situação você recomendaria abandonar o local e ir para API
   ou hospedado, mesmo com a privacidade menor?

## Exercício 6 — Desenhe a estratégia híbrida (aplicação)

Uma plataforma de suporte tem três tarefas: (i) classificar tickets em
categorias fixas, em volume altíssimo; (ii) resumir o histórico do
cliente, que contém dados pessoais; (iii) redigir respostas para casos
complexos e raros, em que erro custa caro.

1. Atribua um arranjo a cada tarefa e justifique com critérios da aula.
2. Como o sistema decide a rota de cada requisição, e o que acontece
   quando a rota barata não tem confiança suficiente?
3. O que você registra por chamada para manter auditoria e permitir
   trocar de modelo depois sem reescrever a aplicação?
4. Se a empresa adotar um agregador/roteador de terceiros, quais termos
   você lê antes [VERIFICAR] e qual risco novo entra no desenho?
