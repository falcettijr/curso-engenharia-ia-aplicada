// Módulo 1, Aula 5 — ML na web em projetos reais
//
// Simulação SEM dependências de duas ideias da aula:
//
// 1) Pipeline de vídeo frame a frame: frames sintéticos (objetos claros
//    se movendo sobre fundo escuro) -> "detector de brinquedo" (limiar +
//    componentes conectados, no lugar de uma rede neural) -> tracking
//    simples por proximidade (manter a identidade de cada objeto entre
//    frames). Num projeto real, o detector seria um modelo; o resto do
//    pipeline — pré-processamento, pós-processamento, tracking, orçamento
//    de latência — seria praticamente o mesmo.
// 2) Bot de jogo com dificuldade adaptativa por REGRA (controlador que
//    mira ~50% de vitórias do jogador), para contrastar com bot aprendido
//    por ML: aqui não há treino nenhum, e mesmo assim o comportamento se
//    adapta. É a lição "quando NÃO usar ML" em código.
//
// Tudo determinístico (seed fixa): a saída é a mesma a cada execução,
// exceto o tempo real medido, que depende da sua máquina.
//
// Rodar: node pipeline-video-e-bot.mjs

// ---------------------------------------------------------------- utilidades

// Gerador pseudoaleatório com seed (mulberry32): reprodutibilidade sem libs.
function criarGeradorAleatorio(seed) {
  let estado = seed >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const distancia = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// ------------------------------------------------- 1) vídeo: frames sintéticos

const LARGURA = 80;
const ALTURA = 60;
const TOTAL_FRAMES = 90; // 3 segundos a 30 FPS

// "Mundo real": dois objetos se movendo e quicando nas bordas.
// O pipeline NÃO conhece estas posições — elas servem só para avaliar
// o erro do detector no fim (como um gabarito anotado à mão).
const objetosReais = [
  { x: 12, y: 15, vx: 0.9, vy: 0.55, raio: 5, brilho: 225 },
  { x: 66, y: 44, vx: -0.75, vy: -0.6, raio: 4, brilho: 195 },
];

function gerarFrame(aleatorio) {
  // Fundo escuro com ruído leve: pixel = 25 + ruído de 0..30.
  const frame = new Uint8Array(LARGURA * ALTURA);
  for (let i = 0; i < frame.length; i++) {
    frame[i] = 25 + Math.floor(aleatorio() * 31);
  }
  // Desenha cada objeto como um disco claro.
  for (const obj of objetosReais) {
    for (let y = 0; y < ALTURA; y++) {
      for (let x = 0; x < LARGURA; x++) {
        if (Math.hypot(x - obj.x, y - obj.y) <= obj.raio) {
          frame[y * LARGURA + x] = obj.brilho;
        }
      }
    }
  }
  return frame;
}

function avancarMundo() {
  for (const obj of objetosReais) {
    obj.x += obj.vx;
    obj.y += obj.vy;
    if (obj.x < obj.raio || obj.x > LARGURA - 1 - obj.raio) obj.vx *= -1;
    if (obj.y < obj.raio || obj.y > ALTURA - 1 - obj.raio) obj.vy *= -1;
    obj.x = Math.min(Math.max(obj.x, obj.raio), LARGURA - 1 - obj.raio);
    obj.y = Math.min(Math.max(obj.y, obj.raio), ALTURA - 1 - obj.raio);
  }
}

// ------------------------------------------- detector de brinquedo (pós-rede)
//
// Num projeto real, esta função seria: pré-processar o frame (redimensionar,
// normalizar), rodar a inferência do modelo e pós-processar a saída bruta
// (filtrar por confiança, remover caixas duplicadas). Aqui, o "modelo" é um
// limiar de brilho + componentes conectados — de propósito: a aula é sobre
// o pipeline ao redor do modelo, não sobre este detector.

const LIMIAR_BRILHO = 150; // análogo ao limiar de confiança de um detector real
const AREA_MINIMA = 12; // descarta ruído: análogo a filtrar detecção fraca

function detectar(frame) {
  const visitado = new Uint8Array(frame.length);
  const deteccoes = [];

  for (let inicio = 0; inicio < frame.length; inicio++) {
    if (frame[inicio] < LIMIAR_BRILHO || visitado[inicio]) continue;

    // Busca em largura: agrupa pixels claros vizinhos num objeto só.
    const fila = [inicio];
    visitado[inicio] = 1;
    let somaX = 0;
    let somaY = 0;
    let area = 0;
    let minX = LARGURA;
    let maxX = 0;
    let minY = ALTURA;
    let maxY = 0;

    while (fila.length > 0) {
      const atual = fila.pop();
      const x = atual % LARGURA;
      const y = Math.floor(atual / LARGURA);
      somaX += x;
      somaY += y;
      area++;
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);

      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= LARGURA || ny < 0 || ny >= ALTURA) continue;
        const vizinho = ny * LARGURA + nx;
        if (!visitado[vizinho] && frame[vizinho] >= LIMIAR_BRILHO) {
          visitado[vizinho] = 1;
          fila.push(vizinho);
        }
      }
    }

    if (area >= AREA_MINIMA) {
      deteccoes.push({
        centro: { x: somaX / area, y: somaY / area },
        caixa: { minX, minY, maxX, maxY }, // bounding box
        area,
      });
    }
  }
  return deteccoes;
}

// ------------------------------------------------ tracking por proximidade
//
// Detecção responde "o que há NESTE frame"; tracking responde "é o MESMO
// objeto do frame anterior?". Estratégia mínima: cada trilha (track) prevê
// a próxima posição com sua velocidade e casa com a detecção mais próxima
// dentro de um raio máximo (gate). Sem detecção por alguns frames, a trilha
// sobrevive "perdida" (oclusão breve); depois expira.

const GATE = 10; // distância máxima (px) para casar detecção com trilha
const MAX_FRAMES_PERDIDA = 3;

let proximoId = 1;
const trilhas = []; // { id, posicao, velocidade, framesPerdida, idade }

function atualizarTracking(deteccoes) {
  const disponiveis = new Set(deteccoes.map((_, i) => i));

  // Casa trilhas existentes com a detecção mais próxima da posição prevista.
  for (const trilha of trilhas) {
    const prevista = {
      x: trilha.posicao.x + trilha.velocidade.x,
      y: trilha.posicao.y + trilha.velocidade.y,
    };
    let melhor = -1;
    let melhorDistancia = GATE;
    for (const i of disponiveis) {
      const d = distancia(prevista, deteccoes[i].centro);
      if (d < melhorDistancia) {
        melhorDistancia = d;
        melhor = i;
      }
    }

    if (melhor >= 0) {
      const centro = deteccoes[melhor].centro;
      // Suaviza a velocidade: metade histórico, metade medição nova.
      trilha.velocidade = {
        x: 0.5 * trilha.velocidade.x + 0.5 * (centro.x - trilha.posicao.x),
        y: 0.5 * trilha.velocidade.y + 0.5 * (centro.y - trilha.posicao.y),
      };
      trilha.posicao = centro;
      trilha.framesPerdida = 0;
      trilha.idade++;
      disponiveis.delete(melhor);
    } else {
      trilha.framesPerdida++;
      trilha.posicao = prevista; // continua "andando" pela previsão
    }
  }

  // Detecção sem trilha vira trilha nova; trilha perdida há muito tempo expira.
  for (const i of disponiveis) {
    trilhas.push({
      id: proximoId++,
      posicao: deteccoes[i].centro,
      velocidade: { x: 0, y: 0 },
      framesPerdida: 0,
      idade: 1,
    });
  }
  for (let i = trilhas.length - 1; i >= 0; i--) {
    if (trilhas[i].framesPerdida > MAX_FRAMES_PERDIDA) trilhas.splice(i, 1);
  }
}

// ------------------------------------------------------------ roda o pipeline

console.log("=== 1) Pipeline de vídeo: detecção + tracking ===");
console.log(`Frames sintéticos ${LARGURA}x${ALTURA}, ${TOTAL_FRAMES} frames (3 s a 30 FPS)\n`);

const aleatorio = criarGeradorAleatorio(42);
let totalDeteccoes = 0;
let somaErroCentro = 0;
let amostrasErro = 0;
const inicioReal = performance.now();

for (let frame = 0; frame < TOTAL_FRAMES; frame++) {
  const pixels = gerarFrame(aleatorio); // "captura" da câmera
  const deteccoes = detectar(pixels); // "inferência" + pós-processamento
  atualizarTracking(deteccoes); // identidade entre frames
  totalDeteccoes += deteccoes.length;

  // Avaliação contra o gabarito (posições reais): erro médio do centro.
  for (const real of objetosReais) {
    const maisProxima = deteccoes
      .map((d) => distancia(d.centro, real))
      .sort((a, b) => a - b)[0];
    if (maisProxima !== undefined) {
      somaErroCentro += maisProxima;
      amostrasErro++;
    }
  }

  if (frame % 30 === 0 || frame === TOTAL_FRAMES - 1) {
    const resumo = trilhas
      .map((t) => `#${t.id} em (${t.posicao.x.toFixed(1)}, ${t.posicao.y.toFixed(1)})`)
      .join(" · ");
    console.log(
      `frame ${String(frame).padStart(2)}: ${deteccoes.length} detecção(ões) | trilhas: ${resumo}`,
    );
  }
  avancarMundo();
}

const tempoRealMs = performance.now() - inicioReal;
console.log(
  `\nDetecções no total: ${totalDeteccoes} (esperado: ${TOTAL_FRAMES * objetosReais.length})`,
);
console.log(
  `Erro médio do centro detectado: ${(somaErroCentro / amostrasErro).toFixed(2)} px`,
);
console.log(`Trilhas criadas: ${proximoId - 1} para ${objetosReais.length} objetos reais ` +
  `(ideal: ${objetosReais.length} — mais que isso = identidade trocada/perdida)`);
console.log(
  `Tempo real do pipeline de brinquedo: ${tempoRealMs.toFixed(1)} ms no total, ` +
    `${(tempoRealMs / TOTAL_FRAMES).toFixed(2)} ms/frame (varia com a máquina)`,
);

// Orçamento de latência com números SIMULADOS de um modelo real no browser:
// é esta conta que decide se dá para inferir em todo frame.
console.log("\nOrçamento de latência (custos simulados de um modelo real):");
const custoPreMs = 3;
const custoInferenciaMs = 22;
const custoPosMs = 2;
const custoTotalMs = custoPreMs + custoInferenciaMs + custoPosMs;
for (const fps of [60, 30, 15]) {
  const orcamentoMs = 1000 / fps;
  const cabe = custoTotalMs <= orcamentoMs;
  console.log(
    `  ${fps} FPS -> orçamento de ${orcamentoMs.toFixed(1)} ms/frame; ` +
      `pipeline custa ${custoTotalMs} ms (${custoPreMs} pré + ${custoInferenciaMs} inferência + ${custoPosMs} pós) ` +
      `-> ${cabe ? "cabe em todo frame" : "NÃO cabe: inferir a cada 2 frames e interpolar com o tracking"}`,
  );
}

// --------------------------------------- 2) bot de jogo: dificuldade adaptativa
//
// Sem ML nenhum: um controlador por regra observa a taxa de vitórias do
// jogador numa janela e sobe/desce a dificuldade para mirar ~50%.
// O jogador simulado melhora com o tempo; repare a dificuldade subindo
// atrás dele. Um bot de ML (aprendido por reforço, por exemplo) só se
// justificaria se as regras não dessem conta do comportamento desejado.

console.log("\n=== 2) Bot de jogo com dificuldade adaptativa (regras, sem ML) ===");

const aleatorioJogo = criarGeradorAleatorio(7);
let dificuldade = 5; // escala 1..10
const JANELA = 10; // rodadas entre ajustes
let vitoriasNaJanela = 0;
let vitoriasTotais = 0;
const RODADAS = 60;

for (let rodada = 1; rodada <= RODADAS; rodada++) {
  // Jogador simulado: habilidade cresce de 4 para ~8 ao longo das rodadas.
  const habilidade = 4 + (rodada / RODADAS) * 4;
  // Probabilidade de vitória: 50% quando habilidade == dificuldade.
  const probVitoria = 1 / (1 + Math.exp(-(habilidade - dificuldade)));
  const jogadorVenceu = aleatorioJogo() < probVitoria;
  if (jogadorVenceu) {
    vitoriasNaJanela++;
    vitoriasTotais++;
  }

  if (rodada % JANELA === 0) {
    const taxa = vitoriasNaJanela / JANELA;
    console.log(
      `rodadas ${rodada - JANELA + 1}–${rodada}: jogador venceu ${vitoriasNaJanela}/${JANELA} ` +
        `(${(taxa * 100).toFixed(0)}%) com dificuldade ${dificuldade} ` +
        `(habilidade simulada ~${habilidade.toFixed(1)})`,
    );
    // Controlador: ganhou demais -> sobe; perdeu demais -> desce.
    if (taxa > 0.6 && dificuldade < 10) dificuldade++;
    else if (taxa < 0.4 && dificuldade > 1) dificuldade--;
    vitoriasNaJanela = 0;
  }
}

console.log(
  `Resultado: jogador venceu ${vitoriasTotais}/${RODADAS} rodadas ` +
    `(${(vitoriasTotais / RODADAS * 100).toFixed(0)}%); dificuldade final ${dificuldade} ` +
    `(começou em 5 e acompanhou a melhora do jogador)`,
);
