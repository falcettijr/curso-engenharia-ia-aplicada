# Módulo 1 — Aula 10: Modelo aberto ou fechado? Open-source vs. proprietário

**Módulo:** 1 — Base de IA e LLMs para quem programa
**Aula:** 10 — Modelo aberto ou fechado? Open-source vs. proprietário
**Duração estimada:** 35–50 minutos de leitura e estudo, mais o exemplo prático
**Pré-requisitos:** Aula 2 (LLMs por dentro — transformers, embeddings e attention), em especial a visão geral de modelos proprietários e de pesos abertos apresentada no fim dela; JavaScript básico para o exemplo
**Nível:** iniciante em IA, intermediário em programação

Na Aula 2 você viu, em poucos parágrafos, que existem modelos proprietários acessados como serviço e modelos de pesos abertos executáveis na sua infraestrutura. Aqui essa visão geral vira decisão de engenharia: dado um produto, um orçamento, um tipo de dado e um time, qual arranjo escolher — e como defender a escolha com critérios, não com torcida. Nomes, versões, preços e limites mudam rápido; o que fica é o método. Onde um fato muda rápido, você verá [VERIFICAR]: confira na fonte oficial na data da decisão.

## Objetivos de aprendizagem

Ao final desta aula, você será capaz de:

1. Distinguir pesos abertos de open source completo, nomeando o que pode faltar (dados de treino, código, licença permissiva).
2. Comparar fechado, aberto hospedado e local em qualidade, custo total, latência, privacidade, controle e operação.
3. Explicar conceitualmente o que são roteadores e agregadores de modelos, e o que eles resolvem e o que eles custam.
4. Explicar o que significa rodar um modelo localmente: hardware, memória, quantização, privacidade e custo.
5. Aplicar um framework de decisão com critérios ponderados e vetos a cenários concretos, justificando a recomendação.
6. Desenhar estratégia híbrida por tarefa, sem lock-in desnecessário.

## Por que isso importa

Toda aplicação com LLM começa com uma escolha econômica e jurídica: de quem é o modelo, onde ele roda e para onde vão os dados. Escolher mal cobra caro: dado sensível enviado para fora sem base legal, GPU comprada antes de validar o produto, fatura por token inviabilizando tarefa simples de alto volume, ou lock-in descoberto justamente na hora de trocar de fornecedor. E um time que acopla todo o código aos detalhes de um único fornecedor descobre o preço do lock-in justamente quando quer trocar.


## Conceitos

### Primeiro, separar três arranjos, não dois

A discussão costuma ser apresentada como uma briga de dois lados, mas na prática você decide entre pelo menos três arranjos de execução. No **modelo fechado via API**, os pesos ficam com o fornecedor; você envia texto pela rede e recebe texto, pagando pelo uso. Nos **pesos abertos hospedados**, você baixa os parâmetros do modelo e os executa numa infraestrutura sob seu controle — um servidor com GPU alugado em nuvem, uma máquina da empresa, um ambiente privado — e a sua aplicação chama esse serviço interno. No **modelo local**, os pesos rodam no próprio dispositivo ou servidor onde a aplicação vive: o notebook do desenvolvedor, o celular do usuário, um servidor na rede interna sem saída para a internet.


```mermaid
flowchart TD
    A[Decisão] --> B[Quem tem os pesos?]
    A --> C[Onde roda?]
    A --> D[Para onde vão os dados?]
    B --> B1[Fornecedor: fechado]
    B --> B2[Você baixa: pesos abertos]
    C --> C1[API externa]
    C --> C2[Sua nuvem ou servidor]
    C --> C3[Dispositivo local]
    D --> D1[Sai da sua fronteira]
    D --> D2[Fica na sua fronteira]
```

### Pesos abertos não é sinônimo de open source completo

Aqui mora a distinção conceitual mais importante da aula. Um software é open source, na definição clássica da Open Source Initiative, quando sua licença garante liberdades como usar, estudar, modificar e redistribuir, com acesso ao código-fonte. Transportando para modelos de IA, um modelo plenamente aberto teria de abrir várias camadas: os **pesos** (os parâmetros treinados), o **código** de treino e de inferência, os **dados** de treino (ou ao menos sua descrição detalhada e procedência) e uma **licença** que permita uso, modificação e redistribuição sem restrições incompatíveis com essas liberdades.

Na prática, a maioria dos modelos chamados de "abertos" abre só a primeira camada: os pesos podem ser baixados e executados, mas os dados de treino não são públicos, o código de treino pode não ser, e a licença pode impor condições — limite de uso comercial, proibição de certos usos, obrigação de atribuição, restrição a derivados, ou exigência de licença separada acima de certa escala [VERIFICAR a licença de cada modelo antes de qualquer uso comercial]. Isso não torna esses modelos ruins; torna o rótulo impreciso. O termo tecnicamente honesto é **pesos abertos** (open weights), e a pergunta de engenharia é sempre: o que exatamente foi aberto, sob quais termos? A licença importa porque pode vetar o seu uso comercial, travar derivados e mudar entre versões: leia-a, registre versão e termos como registra uma dependência, e envolva jurídico quando ela não for permissiva clássica.


### O lado fechado: o que você ganha e o que você entrega

No arranjo fechado via API, você compra um serviço pronto. As vantagens típicas são reais: acesso, em geral, aos modelos de fronteira mais capazes do momento [VERIFICAR na data da decisão, pois a liderança muda]; zero operação de GPU, fila, atualização e escala; início em minutos, pagando só pelo uso; e um fornecedor responsável por disponibilidade, segurança da infraestrutura e evolução do modelo. Para validar um produto e para times pequenos, esse arranjo costuma ser o ponto de partida certo. Em troca, os dados saem da sua fronteira sob os termos do fornecedor sobre retenção e uso para treino [VERIFICAR], a versão pode mudar ou ser descontinuada [VERIFICAR], não há offline nem inspeção de pesos, e o custo variável por token pesa quando o volume cresce numa tarefa simples.


### O lado aberto hospedado: controle com conta de operação

Hospedar pesos abertos inverte a troca. Você ganha controle: escolhe a versão exata e a congela, decide onde os dados ficam, pode ajustar o modelo aos seus dados, audita o comportamento com os mesmos pesos que rodam em produção e troca de hardware ou de nuvem sem pedir permissão. Em volume alto e estável, o custo por requisição tende a cair, porque você paga pela máquina, não por token — desde que a máquina esteja bem utilizada, ponto ao qual voltaremos.


### Rodar localmente: hardware, quantização, privacidade e custo

Rodar localmente é levar o arranjo hospedado ao extremo da proximidade: o modelo executa no dispositivo do usuário ou num servidor da rede interna. Os ganhos são os mais fortes em privacidade e independência: o dado não sai da máquina, não há custo por requisição, funciona offline e a latência não depende de rede. É o arranjo natural para dados íntimos, campo sem conectividade e protótipos sem gastar API. Mas "roda local" é relação entre modelo, quantização, contexto e hardware — e distribuir pesos grandes e suportar hardware heterogêneo também custa.

O limite é físico. Um modelo precisa caber na memória disponível — memória da GPU ou RAM do sistema — e gerar tokens rápido o bastante para a experiência não travar. De forma conceitual, o espaço ocupado pelos pesos cresce com o número de parâmetros e com a precisão numérica de cada parâmetro: guardar cada peso com menos bits ocupa menos memória. É aí que entra a **quantização**: representar os pesos com precisão reduzida (por exemplo, de 16 bits para 8 ou 4 bits por peso) para caber em hardware menor e, muitas vezes, gerar mais rápido. O custo é alguma perda de qualidade, que varia por modelo, método e tarefa — e que só a sua avaliação mede [VERIFICAR métodos e formatos suportados pela ferramenta de execução escolhida]. Além dos pesos, a memória também guarda o cache da atenção do contexto em andamento, então contexto longo consome memória extra: janela grande em hardware pequeno é uma conta que precisa fechar.


### Roteadores e agregadores: uma porta para muitos modelos

Entre você e os modelos pode existir um intermediário. Um **agregador** (ou gateway de modelos) oferece uma única API, uma única conta e um único faturamento para acessar modelos de vários fornecedores, abertos e fechados. Um **roteador** vai um passo além: decide, por regra ou por heurística, qual modelo atende cada requisição — a tarefa simples vai para o modelo barato e rápido, a difícil para o modelo capaz; se um fornecedor cai ou limita, outro assume.

Isso resolve integração única, comparação e troca com pouco atrito, resiliência e otimização de custo. Mas intermediário também é dependência: dados passam por mais uma parte, a margem entra no preço [VERIFICAR cobrança] e o roteamento automático pode trocar o modelo sem você notar. Separe sua aplicação dos fornecedores por camada fina sua, registrando modelo, versão, custo e latência por chamada. Nomes e condições mudam rápido [VERIFICAR]; o conceito fica.

### Custo total: API, GPU própria e local na mesma conta

Comparar preço por token com preço de GPU é comparar maçã com pomar. O custo que importa é o **custo total por tarefa bem-sucedida**, incluindo tudo o que cada arranjo exige. Na API, entram tokens de entrada e saída, chamadas repetidas por erro ou por qualidade insuficiente, e o custo de engenharia de prompts e validações. No hospedado, entram aluguel ou compra de GPU, energia, ociosidade (máquina ligada esperando requisição também custa), engenharia de plataforma, monitoramento e o custo de oportunidade do time. No local, entram hardware do usuário ou da empresa, distribuição e suporte, e o custo invisível de qualidade menor gerando retrabalho humano.


### Latência, qualidade e lock-in: os critérios que a fatura não mostra

Latência não é um número só: há o tempo até o primeiro token e o tempo total da resposta, e ambos dependem de rede, fila do fornecedor, tamanho do contexto, tamanho da resposta e hardware. Modelo local elimina rede, mas pode gerar devagar em hardware fraco; API de fronteira pode gerar rápido, mas soma rede e fila; hospedado perto da aplicação, com hardware folgado, pode ser o mais rápido dos três. Meça no seu cenário — latência de benchmark alheio não decide produto. **Lock-in** é o custo de sair: cresce com prompts e formatos específicos de um fornecedor e cai com camada fina de abstração, saída validada por esquema, eval portável e registro de modelo e versão por chamada. Ele também existe no mundo aberto, via licença restritiva ou stack específico.

Qualidade, idem: ranking público mede tarefas de outros. A sua é a taxa de acerto na sua tarefa, dados, idioma e formato — modelo menor bem ajustado pode vencer o de fronteira numa tarefa estreita e perder de lavada numa aberta. Monte eval honesta, rode os candidatos, só então discuta preço.


### Privacidade e compliance: onde o dado vai, quem vê, por quanto tempo

Privacidade não se resume a "mandar ou não mandar para a API". A análise completa pergunta: quais dados entram no prompt (dado pessoal? dado sensível? segredo comercial?), para onde trafegam, quem pode acessá-los, por quanto tempo ficam retidos, se são usados para treinar modelos, quais subprocessadores participam e qual é a base legal do tratamento — no Brasil, a LGPD é o marco a considerar, com apoio jurídico para o caso concreto. Um arranjo fechado com contrato adequado, retenção zero e região de processamento definida pode ser conforme; um modelo local mal protegido no dispositivo do usuário pode vazar pelo endpoint. E o inverso também é verdade: há dados que simplesmente não devem sair da fronteira da organização, e aí o arranjo externo está vetado antes de qualquer pontuação.


### Estratégia híbrida e roteamento por tarefa

Na prática, produtos maduros raramente escolhem um arranjo único para tudo. Eles roteiam por tarefa: classificação, extração e resumo curto vão para modelo pequeno, aberto ou local, barato e rápido; raciocínio difícil, código complexo e casos raros de alto valor vão para o modelo de fronteira via API; dados sensíveis ficam dentro da fronteira, dados públicos podem sair. Um classificador ou regra simples decide a rota, e uma avaliação contínua confere se a rota barata continua acertando o suficiente; quando a confiança cai, escala-se para o modelo maior.


### Framework de decisão: vetos primeiro, pesos depois, medição sempre

Juntando tudo, o método desta aula tem quatro passos. Primeiro, liste as **restrições duras (vetos)**: dado que não pode sair, offline obrigatório, licença incompatível, qualidade mínima, latência máxima, auditoria exigida. Opção vetada sai da mesa; nenhuma média ponderada compensa proibição. Segundo, defina **critérios e pesos** do cenário: qualidade na tarefa, custo total previsível, latência, privacidade, controle e facilidade de operação, com peso maior para o que realmente importa naquele contexto. Terceiro, pontue cada opção restante com **evidência sua** — avaliação própria, preço consultado na data, latência medida, licença lida — e não com reputação. Quarto, olhe a **margem**: diferença pequena é empate técnico, e empate se resolve com protótipo medido, não com planilha mais bonita.

| Critério | API proprietária (fechado) | Pesos abertos hospedados | Pesos abertos locais |
|---|---|---|---|
| Qualidade de fronteira | Tendência: mais alta [VERIFICAR] | Depende do modelo e do hardware | Limitada pelo hardware |
| Custo | Variável por token; ótimo p/ começar | Fixo de infra; vence em volume estável | Sem custo por requisição; hardware é o custo |
| Latência | Rede + fila + geração | Controlável, perto da aplicação | Sem rede; geração pode ser lenta |
| Privacidade | Dado sai; depende de contrato | Dado na sua fronteira | Dado não sai da máquina |
| Controle e versão | Do fornecedor | Seu: congela, audita, ajusta | Seu, no dispositivo |
| Facilidade de operação | Máxima | Mínima: plataforma é sua | Média: distribuição e suporte |
| Offline | Não | Só dentro da sua rede | Sim |
| Lock-in típico | Fornecedor e formatos | Licença e stack de execução | Licença e hardware dos usuários |

A tabela resume tendências: confirme cada célula no seu cenário [VERIFICAR o que muda rápido].

## Exemplo prático comentado

O exemplo executável está em `exemplos/modulo-01/aula-10/decisao-modelo.mjs` (Node.js, sem dependências). Ele implementa o framework acima: três arranjos pontuados de 1 a 5 em seis critérios, cinco cenários com pesos diferentes e vetos explícitos. As notas são ilustrativas e genéricas — tendências típicas, não medições de modelo algum — e nenhum preço é citado. O trecho central é a pontuação ponderada com veto antes da soma:

```js
function pontuar(opcao, pesos) {
  let soma = 0, pesoTotal = 0;
  const contribuicoes = [];
  for (const criterio of CRITERIOS) {
    const peso = pesos[criterio] ?? 0;
    const pontos = OPCOES[opcao][criterio] * peso;
    soma += pontos;
    pesoTotal += peso;
    contribuicoes.push({ criterio, peso, nota: OPCOES[opcao][criterio], pontos });
  }
  return { total: pesoTotal ? soma / pesoTotal : 0, contribuicoes };
}
```

Rodando o arquivo, a startup recomenda API (4,12/5); a clínica veta a API e empata tecnicamente entre hospedado (4,00) e local (3,84); alto volume e empresa regulada recomendam hospedado (3,85 e 4,16); offline só aceita local. Mesmas notas, pesos diferentes, recomendações diferentes: é a lição. No projeto real, substitua cada nota por evidência sua.

Código completo: `exemplos/modulo-01/aula-10/` (como rodar está no README da pasta).

## Mão na massa

1. Rode `node exemplos/modulo-01/aula-10/decisao-modelo.mjs` e confira as cinco recomendações.
2. Adicione um cenário seu (o produto que você quer construir) com pesos honestos e pelo menos um veto se ele existir. Rode e leia onde a recomendação ganha e perde.
3. Mude um peso de cada vez (ex.: privacidade da startup de 1 para 5) e veja quando a recomendação vira — análise de sensibilidade.
4. Pegue um modelo de pesos abertos qualquer e leia a licença dele até o fim, listando: uso comercial permitido? Limites? Atribuição? Derivados? [VERIFICAR a versão atual dos termos]. Compare com uma licença permissiva clássica.
5. Monte uma avaliação mínima da sua tarefa: 20 casos reais com resposta esperada. É ela que pontua "qualidade".

## Armadilhas e erros comuns

- **Chamar pesos abertos de "open source" sem ler a licença:** ela pode restringir justamente o seu uso [VERIFICAR antes de uso comercial].
- **Comparar preço por token com preço de GPU:** o certo é custo total por tarefa bem-sucedida.
- **Hospedar antes de validar:** volume baixo ou instável transforma infra própria em custo fixo queimando caixa.
- **Achar que local é grátis e privado por definição:** hardware, distribuição, suporte e segurança custam; qualidade baixa gera retrabalho.
- **Usar roteador sem registrar o modelo:** sem saber quem respondeu, não há auditoria nem reprodução.
- **Decidir qualidade por ranking público:** sem eval própria, a nota de qualidade é ficção.

## Boas práticas e trade-offs

Comece pelo arranjo mais simples que respeita os vetos — em geral a API — e trate migração para aberto ou local como otimização guiada por medição, não identidade. Mantenha camada fina sua entre aplicação e modelo, com registro de modelo, versão, custo e latência por chamada; congele versões e licenças como dependências; monte a eval antes de discutir fornecedor e rode-a a cada troca. Com roteador ou agregador, leia termos de dados e cobrança [VERIFICAR]. Revisite a decisão periodicamente: preços, modelos e licenças mudam [VERIFICAR].

## Resumo da aula

Aberto ou fechado não é torcida, é decisão de engenharia com três arranjos práticos: API proprietária, pesos abertos hospedados e modelo local. Pesos abertos não significam open source completo: dados, código e licença podem estar fechados ou restritos, e a licença pode vetar o seu uso. O fechado entrega qualidade de fronteira e zero operação, cobrando em privacidade, controle e custo variável; o hospedado entrega controle e custo marginal baixo em volume, cobrando operação de plataforma; o local entrega privacidade, offline e custo zero por requisição, limitado por hardware, quantização e qualidade. Roteadores e agregadores unificam acesso e otimizam custo, ao preço de mais um intermediário para auditar. A decisão madura aplica vetos primeiro, pesos por cenário depois, notas vindas de medição própria — e, quando as tarefas variam, roteia cada uma para o arranjo certo numa estratégia híbrida.

**Depois desta aula, você deve saber fazer:** distinguir pesos abertos de open source completo e ler uma licença com olhar de produto; comparar os três arranjos em custo total, latência, privacidade, controle e operação; explicar quantização e limites de hardware do modelo local; e aplicar o framework de vetos e critérios ponderados a um cenário real, justificando a recomendação e reconhecendo empate técnico.

## Glossário

| Termo | Definição curta |
|-------|-----------------|
| Pesos (parâmetros) | Os números treinados do modelo; baixá-los permite executar o modelo fora do fornecedor. |
| Pesos abertos | Modelo cujos pesos podem ser baixados e executados por terceiros, sob a licença dele. |
| Open source completo | Abertura de código, dados e pesos sob licença que garante usar, estudar, modificar e redistribuir. |
| Modelo fechado/proprietário | Modelo acessado como serviço; pesos e detalhes internos ficam com o fornecedor. |
| Licença do modelo | Termos que dizem o que você pode fazer com pesos e derivados; pode restringir uso comercial. |
| Inferência local | Executar o modelo no dispositivo ou servidor onde a aplicação vive, sem chamada externa. |
| Quantização | Representar pesos com menos bits para caber em menos memória, com possível perda de qualidade. |
| Agregador/gateway | Intermediário que oferece uma API única para modelos de vários fornecedores. |
| Roteador de modelos | Camada que escolhe qual modelo atende cada requisição, por regra, custo ou dificuldade. |
| Lock-in | Custo e atrito de trocar de fornecedor, modelo ou stack depois de adotado. |
| Custo total por tarefa | Todos os custos do arranjo divididos pelas tarefas concluídas com sucesso. |
| Veto (restrição dura) | Requisito que elimina uma opção antes de qualquer pontuação ponderada. |
| Avaliação (eval) | Conjunto de casos reais da tarefa com resultado esperado, usado para medir qualidade. |

## Perguntas e respostas

**1. Pesos abertos e open source são a mesma coisa?**
Não. Pesos abertos significa que os parâmetros podem ser baixados e executados. Open source completo exigiria também código e dados abertos sob licença permissiva. Na prática, muitos modelos abrem só os pesos, com licença própria e restritiva em algum grau [VERIFICAR por modelo].

**2. Modelo aberto é gratuito?**
Os pesos podem não custar nada para baixar, mas executar custa: hardware, energia, operação, engenharia e suporte. Em volume baixo, a API paga pode sair mais barata que a máquina própria ociosa.

**3. Quando a API proprietária costuma vencer?**
Na validação, em qualidade de fronteira, volume baixo ou imprevisível e time pequeno — se os dados puderem sair sob contrato adequado.

**4. O que a quantização faz e qual é o preço dela?**
Ela guarda cada peso com menos bits, ocupando menos memória e muitas vezes gerando mais rápido, o que viabiliza rodar localmente. O preço é alguma perda de qualidade, variável por modelo e tarefa, que só a sua avaliação mede.

**5. Para que serve um roteador ou agregador de modelos?**
Integração única, troca fácil, resiliência e rota por custo/dificuldade — ao preço de mais um intermediário e da obrigação de registrar qual modelo respondeu.

**6. Privacidade é garantida usando modelo aberto?**
Não pelo rótulo, e sim pela implantação: onde os dados trafegam, ficam e quem acessa. Pesos abertos hospedados na sua fronteira ou locais tendem a proteger mais, mas endpoint mal protegido vaza em qualquer arranjo.

**7. Como comparo custo de API com custo de GPU própria?**
Pelo custo total por tarefa bem-sucedida, no seu volume real. API vence começando; infra própria, com volume alto e máquina bem utilizada [VERIFICAR preços].

**8. O que é estratégia híbrida?**
Rotear cada tarefa para o arranjo certo: simples e volumosa para aberto/local, difícil para fronteira, sensível dentro da fronteira. Paga-se complexidade.

## Flashcards

| Frente | Verso |
|--------|-------|
| Pesos abertos = open source? | Não: pode faltar código, dados e licença permissiva. |
| O que a licença do modelo pode fazer? | Restringir uso comercial, derivados e escala; pode vetar o produto. |
| Três arranjos práticos? | API proprietária, pesos abertos hospedados, modelo local. |
| Vantagem típica do fechado? | Qualidade de fronteira e zero operação, pagando por uso. |
| Vantagem típica do hospedado? | Controle, versão congelada e custo marginal baixo em volume. |
| Vantagem típica do local? | Privacidade, offline e custo zero por requisição. |
| O que é quantização? | Pesos com menos bits: menos memória, possível perda de qualidade. |
| Agregador/roteador resolve o quê? | Integração única, troca fácil, resiliência e rota por custo/dificuldade. |
| Custo certo para comparar? | Custo total por tarefa bem-sucedida, não preço por token. |
| Primeiro passo do framework? | Vetos: restrições duras eliminam opções antes da pontuação. |
| Margem pequena na pontuação significa? | Empate técnico: decida com protótipo medido. |
| Estratégia híbrida é o quê? | Rotear cada tarefa para o arranjo certo, medindo qualidade por rota. |

## Exercícios

Exercícios desta aula: `exercicios/modulo-01/aula-10-exercicios.md`
(gabarito em arquivo separado, na mesma pasta).

## Leituras e fontes oficiais

Consultadas em 30/12/2026:

- [Open Source Initiative — The Open Source Definition](https://opensource.org/osd) — critérios clássicos do que é open source, base da distinção para pesos abertos.
- [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) — exemplo de licença permissiva clássica, para comparar com licenças próprias de modelos.
- [MIT License (OSI)](https://opensource.org/license/mit) — outra licença permissiva de referência.
- [Frantar et al., "GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers" (2022)](https://arxiv.org/abs/2210.17323) — quantização de pesos pós-treino, fundamento conceitual da seção de modelo local.
- [Kwon et al., "Efficient Memory Management for Large Language Model Serving with PagedAttention" (2023)](https://arxiv.org/abs/2309.06180) — por que servir LLM é um problema de memória (cache de atenção) e não só de cálculo.
- Documentação e termos oficiais do fornecedor ou modelo que você for adotar — preços, limites, retenção de dados, depreciação de versões e licença mudam rápido [VERIFICAR na data da decisão].

## Próxima aula

Na próxima aula, seguimos da escolha do modelo para o uso em produto. Guarde o framework — vetos, pesos, medição própria e registro —: ele volta em toda escolha de fornecedor e infraestrutura do curso.
