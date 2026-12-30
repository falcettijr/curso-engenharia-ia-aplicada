# Exercícios interativos — Módulo 1, Aula 10: Modelo aberto ou fechado? (open-source vs. proprietário)

Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas **neste navegador** (não vão para o GitHub). Tente antes de abrir o gabarito; depois compare e marque como foi.

<div class="exercicios-painel" data-exercicios-pagina="modulo-01-aula-10">
  <span class="exercicios-progresso"></span>
  <span class="exercicios-acoes">
    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>
    <button type="button" class="exercicios-limpar">Limpar respostas</button>
  </span>
</div>

## Exercício 1 — Pesos abertos ou open source? (conceitual)

Um modelo anuncia "open source" e permite baixar os pesos. Ao ler os
termos, você descobre: dados de treino não publicados, código de treino
não publicado e licença que proíbe uso comercial acima de certa escala
sem acordo separado.

1. Esse modelo é open source completo? Justifique camada por camada.
2. Qual é o termo tecnicamente honesto para ele?
3. Sua empresa pretende usá-lo num produto pago que pode crescer.
   O que você faz antes de adotar, e o que registra?

<div class="exercicio-form" data-exercicio="aula-10-ex1">
  <label class="exercicio-rotulo" for="aula-10-ex1-resposta">Sua resposta</label>
  <textarea id="aula-10-ex1-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-10-ex1-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-10-ex1-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-10-ex1-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Não. Camada por camada: pesos abertos, sim; código de treino,
       fechado; dados de treino, fechados; licença, restritiva — uso
       comercial limitado sem acordo separado não é a liberdade de usar,
       estudar, modificar e redistribuir da definição clássica de open
       source. Falta a maior parte do que "completo" exigiria.
    2. **Pesos abertos** (open weights) sob licença própria restritiva.
    3. Ler a licença inteira da versão exata, confirmar se o uso comercial
       pretendido e a escala futura cabem nela [VERIFICAR termos vigentes],
       envolver jurídico se houver dúvida e registrar modelo, versão,
       licença e data da decisão. Se a licença vetar o caminho de
       crescimento, o modelo está vetado antes de qualquer teste de
       qualidade — ou o acordo separado entra no custo total.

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

<div class="exercicio-form" data-exercicio="aula-10-ex2">
  <label class="exercicio-rotulo" for="aula-10-ex2-resposta">Sua resposta</label>
  <textarea id="aula-10-ex2-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-10-ex2-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-10-ex2-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-10-ex2-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    a) Veto: offline obrigatório. Sobrevive só o **local**; API e
       hospedado remoto exigem rede. A decisão vira "qual modelo cabe no
       aparelho com qualidade suficiente", não "qual arranjo".
    b) Veto: dado não sai da rede do hospital. API proprietária externa
       está fora. Sobrevivem **hospedado na rede interna** e **local**;
       entre eles decidem qualidade medida, latência e operação — margem
       pequena é empate e pede protótipo.
    c) Sem veto de dado nem de offline; o peso dominante é facilidade e
       velocidade de lançamento. **API proprietária** tende a vencer;
       hospedar antes de validar é custo fixo sem volume que o pague.
    d) Veto ou peso altíssimo: auditoria e reprodutibilidade de modelo e
       versão. **Pesos abertos hospedados** (versão congelada, registro
       próprio) atendem naturalmente; API só se o fornecedor oferecer
       versionamento e registros compatíveis [VERIFICAR contrato].

## Exercício 3 — Custo total, não preço por token (análise)

Uma equipe compara "preço por token da API" com "aluguel mensal da GPU"
e conclui que hospedar é mais barato. Liste pelo menos cinco custos ou
fatores que essa comparação ignora, dizendo de que lado cada um pesa.
Depois, descreva em que condições de volume e utilização cada curva
(API vs. infraestrutura própria) tende a vencer, e quais quatro
medidas você coletaria antes de decidir [VERIFICAR preços na data].

<div class="exercicio-form" data-exercicio="aula-10-ex3">
  <label class="exercicio-rotulo" for="aula-10-ex3-resposta">Sua resposta</label>
  <textarea id="aula-10-ex3-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-10-ex3-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-10-ex3-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-10-ex3-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    Custos ignorados, por exemplo: ociosidade da GPU (paga-se ligada,
    usando ou não — pesa no hospedado); engenharia de plataforma,
    monitoramento e plantão (hospedado); repetições de chamada por erro
    ou qualidade insuficiente (pesa onde a qualidade for menor); energia
    e refrigeração (hospedado/local); custo de oportunidade do time
    (hospedado); retrabalho humano quando a saída erra (todos, mais onde
    a qualidade medida for menor); e, do lado da API, crescimento linear
    do custo com o volume e possíveis limites de uso [VERIFICAR].

    Curvas: a API começa quase de graça e cresce com o volume — vence com
    volume baixo, esporádico ou imprevisível. A infraestrutura própria tem
    custo fixo alto e marginal baixo — vence com volume alto, estável e
    máquina bem utilizada. Quatro medidas antes de decidir: volume real
    de requisições, tamanho médio de entrada e saída, taxa de sucesso por
    tentativa na eval própria e preços/condições consultados na data
    [VERIFICAR]. Sem isso, o "mais barato" é chute.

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

<div class="exercicio-form" data-exercicio="aula-10-ex4">
  <label class="exercicio-rotulo" for="aula-10-ex4-resposta">Sua resposta</label>
  <textarea id="aula-10-ex4-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-10-ex4-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-10-ex4-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-10-ex4-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Saída esperada do arquivo original: startup → API proprietária
       (4,12/5; ganha em facilidade e qualidade, perde em custo previsível
       e controle); clínica → API vetada, hospedado 4,00 contra local
       3,84, margem estreita sinalizada como empate técnico; alto volume
       → hospedado (3,85); offline → só local sobrevive aos vetos (3,42);
       empresa regulada → hospedado (4,16), de novo com margem estreita
       sobre o local (4,00).
    2. Resposta aberta, mas coerente: veto a API e a hospedado remoto
       (sem internet no laboratório), pesos altos em privacidade/custo e
       qualidade moderada; recomendação: **local**, com a ressalva de que
       computadores modestos limitam tamanho de modelo e contexto — a
       qualidade do tutor precisa ser medida nos casos reais da escola.
    3. Com as notas originais, a recomendação da startup só muda quando o
       peso de privacidade fica muito alto (a API lidera com folga em
       facilidade e qualidade, os pesos dominantes do cenário). A lição da
       sensibilidade: decisão robusta não vira com um empurrão pequeno;
       se virasse com +1 num peso, seria empate disfarçado e pediria
       protótipo medido, não planilha.
    4. As notas são tendências genéricas inventadas para ensinar o método,
       não medições de modelo algum. Substituições: qualidade → resultado
       da eval com casos reais da tarefa; custo previsível → custo total
       calculado com volume e preços da data [VERIFICAR]; latência →
       medição no seu hardware/rede com contexto típico; privacidade →
       análise de fluxo de dados e termos/contrato [VERIFICAR]; controle
       → licença lida e custo de troca estimado; facilidade → esforço de
       operação que o seu time realmente sustenta.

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

<div class="exercicio-form" data-exercicio="aula-10-ex5">
  <label class="exercicio-rotulo" for="aula-10-ex5-resposta">Sua resposta</label>
  <textarea id="aula-10-ex5-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-10-ex5-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-10-ex5-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-10-ex5-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Quantização representa cada peso com menos bits, ocupando menos
       memória e muitas vezes gerando mais rápido — é o que faz um modelo
       caber no notebook do usuário. O preço é alguma perda de qualidade,
       variável por modelo, método e tarefa. Mede-se rodando a eval da
       tarefa (classificar e resumir casos reais) com e sem quantização e
       comparando acerto e latência [VERIFICAR métodos/formatos da
       ferramenta de execução].
    2. O cache da atenção do contexto em andamento: quanto maior o
       contexto, mais memória além dos pesos. Em hardware modesto, janela
       grande e modelo grande disputam a mesma memória — um dos dois
       precisa encolher.
    3. Por exemplo: distribuir e atualizar pesos grandes nos dispositivos
       (mitiga com atualização incremental e modelo pequeno); suportar
       hardware heterogêneo e fraco (mitiga com requisitos mínimos claros
       e degradação graciosa); segurança do endpoint e dos dados no
       aparelho (mitiga com criptografia em repouso e menor privilégio);
       retrabalho humano se a qualidade local for insuficiente (mitiga com
       eval e rota de escalonamento).
    4. Quando a qualidade exigida não cabe no hardware dos usuários, ou o
       suporte à frota heterogênea custa mais que o serviço: aí API ou
       hospedado, com contrato e minimização de dados, vencem — privacidade
       se protege também com desenho (enviar só o necessário, anonimizar),
       não só com localidade.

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

<div class="exercicio-form" data-exercicio="aula-10-ex6">
  <label class="exercicio-rotulo" for="aula-10-ex6-resposta">Sua resposta</label>
  <textarea id="aula-10-ex6-resposta" class="exercicio-resposta" rows="6" placeholder="Escreva com suas palavras..."></textarea>
  <fieldset class="exercicio-autoavaliacao">
    <legend>Depois de conferir o gabarito, como foi?</legend>
    <label><input type="radio" name="aula-10-ex6-avaliacao" value="acertei"> Acertei</label>
    <label><input type="radio" name="aula-10-ex6-avaliacao" value="parcial"> Parcial</label>
    <label><input type="radio" name="aula-10-ex6-avaliacao" value="errei"> Errei / travei</label>
  </fieldset>
</div>

??? success "Ver gabarito (só depois de tentar)"

    1. Classificação em volume altíssimo e tarefa estreita → modelo
       pequeno **aberto hospedado** (ou local, conforme a infra): custo
       marginal baixo e qualidade suficiente medida em eval. Resumo com
       dados pessoais → dentro da fronteira: **hospedado na infra da
       empresa** (ou local), para o dado não sair. Casos complexos, raros
       e caros → **API de fronteira**, pagando por token onde a qualidade
       máxima se paga, com dados minimizados.
    2. Regra ou classificador simples decide a rota por tipo de tarefa e
       sensibilidade do dado; quando a confiança da rota barata cai abaixo
       do limiar definido na eval, escala-se para o modelo maior — e a
       taxa de escalonamento entra no custo total da rota barata.
    3. Por chamada: modelo e versão, arranjo/rota, custo, latência,
       sucesso ou escalonamento, e referência ao caso — sem guardar dado
       pessoal além do necessário. A aplicação fala com uma camada fina
       própria, então trocar modelo ou fornecedor é mudar configuração e
       rodar a eval, não reescrever o produto.
    4. Ler termos de dados (retenção, uso para treino, subprocessadores),
       cobrança e margem, limites e política de troca de modelo
       [VERIFICAR na data]. Risco novo: mais uma parte vendo os dados e a
       possibilidade de o roteador trocar silenciosamente o modelo que
       responde — mitigado registrando o modelo efetivo de cada chamada e
       fixando rotas onde auditoria importa.
