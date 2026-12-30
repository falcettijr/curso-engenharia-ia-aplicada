# Exemplo — Aula 10: framework de decisão (aberto, fechado ou local)

Código de apoio da Aula 10 do Módulo 1 (Modelo aberto ou fechado?
Open-source vs. proprietário). Sem dependências; basta Node.js instalado.

## Como rodar

```bash
node decisao-modelo.mjs
```

## O que ele mostra

Uma calculadora de decisão com três arranjos — **API proprietária
(fechado)**, **pesos abertos hospedados** (GPU própria ou nuvem sob seu
controle) e **pesos abertos locais** (no dispositivo ou servidor local) —
avaliados em seis critérios (qualidade, custo previsível, latência,
privacidade, controle e facilidade), com notas de 1 a 5.

Cinco cenários (startup validando produto, clínica com prontuários,
produto de alto volume, assistente offline e empresa regulada) aplicam
**pesos diferentes** aos mesmos critérios e, quando cabível, **vetos**:
restrições duras que eliminam uma opção antes da pontuação, porque média
ponderada não compensa proibição legal ou falta de internet. A saída
recomenda um arranjo por cenário e justifica onde ele ganha e perde da
segunda colocada, sinalizando margem estreita como empate técnico.

## Aviso importante

As notas são **ilustrativas e genéricas** — tendências típicas de cada
arranjo, não medições de nenhum modelo real, e nenhum preço é citado.
Num projeto de verdade, substitua cada nota por evidência sua: avaliação
de qualidade com os seus dados, custo total calculado na data
[VERIFICAR preços e limites vigentes], latência medida no seu hardware
ou rede, e a licença do modelo lida por completo. O que se aprende aqui
é o método: critério explícito, peso por cenário, veto antes da soma e
justificativa auditável.
