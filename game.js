// ============================================================================
// BLOCK BLAST LÓGICA - Modo Contínuo (Quebra de Colunas e Linhas)
// Autora: Laura | Turma: 8A | Disciplina: Educação Computacional e Robótica
// ============================================================================

const TAMANHO_TABULEIRO = 6;
const META_PONTOS = 1000;

// Catálogo de peças possíveis que surgem continuamente na bandeja
const CATALOGO_PECAS = [
  { cor: "bloco-1", matriz: [[1]] },
  { cor: "bloco-2", matriz: [[1, 1]] },
  { cor: "bloco-3", matriz: [[1], [1]] },
  { cor: "bloco-4", matriz: [[1, 1, 1]] },
  { cor: "bloco-5", matriz: [[1], [1], [1]] },
  { cor: "bloco-1", matriz: [[1, 1, 1, 1]] },
  { cor: "bloco-2", matriz: [[1], [1], [1], [1]] },
  { cor: "bloco-3", matriz: [[1, 1], [1, 1]] },
  { cor: "bloco-4", matriz: [[1, 0], [1, 1]] },
  { cor: "bloco-5", matriz: [[0, 1], [1, 1]] },
  { cor: "bloco-1", matriz: [[1, 1], [1, 0]] },
  { cor: "bloco-2", matriz: [[1, 1], [0, 1]] },
  { cor: "bloco-3", matriz: [[1, 1, 1], [0, 1, 0]] }
];

// Variáveis de estado do jogo
let gradeAtual = [];
let pecasDisponiveis = [];
let pontos = 0;
let colunasQuebradas = 0;
let inicioTempoMs = Date.now();
let jogoFinalizado = false;

// Variáveis para controle de arrastar e soltar (Mouse e Toque)
let pecaArrastadaIndex = null;
let celulaAlvo = null;

// Referências aos elementos da tela
const elTabuleiro = document.getElementById("tabuleiro");
const elBandeja = document.getElementById("bandeja-pecas");
const elTextoFase = document.getElementById("texto-fase");
const elTextoPontos = document.getElementById("texto-pontos");
const elTextoObjetivo = document.getElementById("texto-objetivo");
const elFeedback = document.getElementById("caixa-feedback");
const elFantasma = document.getElementById("peca-fantasma");
const elTelaVitoria = document.getElementById("tela-vitoria");
const elTituloVitoria = document.getElementById("titulo-vitoria");
const elResumoFinal = document.getElementById("resumo-final");
const elPontosFinais = document.getElementById("pontos-finais");

// Inicializa o jogo do zero
function iniciarJogo() {
  pontos = 0;
  colunasQuebradas = 0;
  inicioTempoMs = Date.now();
  jogoFinalizado = false;
  elTelaVitoria.classList.add("oculto");

  // Cria o tabuleiro 6x6 totalmente vazio
  gradeAtual = [];
  for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
    const linha = [];
    for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
      linha.push(0);
    }
    gradeAtual.push(linha);
  }

  atualizarPlacar();
  exibirFeedback(
    "Encaixe as peças continuamente! Complete colunas (ou linhas) para quebrá-las e liberar espaço.",
    "neutro"
  );
  gerarNovasPecas();
  desenharTabuleiro();
  notificarAlturaPortal();
}

// Sorteia 3 novas peças sempre que a bandeja ficar vazia
function gerarNovasPecas() {
  pecasDisponiveis = [];
  for (let i = 0; i < 3; i++) {
    const indiceAleatorio = Math.floor(Math.random() * CATALOGO_PECAS.length);
    const modelo = CATALOGO_PECAS[indiceAleatorio];
    pecasDisponiveis.push({
      id: i,
      cor: modelo.cor,
      matriz: modelo.matriz,
      usada: false
    });
  }
  desenharBandeja();
}

// Atualiza o painel superior (Colunas quebradas, Pontos e Meta)
function atualizarPlacar() {
  elTextoFase.textContent = colunasQuebradas + " col.";
  elTextoPontos.textContent = pontos;
  if (elTextoObjetivo) {
    elTextoObjetivo.textContent = pontos >= META_PONTOS ? "Meta batida! Continue!" : "Meta: " + META_PONTOS + " pts";
  }
}

// Mostra mensagens educativas na caixa de feedback
function exibirFeedback(mensagem, tipo) {
  elFeedback.textContent = mensagem;
  elFeedback.className = "feedback " + (tipo || "neutro");
}

// Desenha o tabuleiro 6x6 na tela
function desenharTabuleiro() {
  elTabuleiro.innerHTML = "";
  for (let linha = 0; linha < TAMANHO_TABULEIRO; linha++) {
    for (let coluna = 0; coluna < TAMANHO_TABULEIRO; coluna++) {
      const celula = document.createElement("div");
      celula.classList.add("celula");
      celula.dataset.linha = linha;
      celula.dataset.coluna = coluna;

      const valor = gradeAtual[linha][coluna];
      if (valor !== 0) {
        celula.classList.add("ocupada");
        celula.classList.add(valor);
      }

      elTabuleiro.appendChild(celula);
    }
  }
}

// Desenha as 3 peças disponíveis na bandeja inferior
function desenharBandeja() {
  elBandeja.innerHTML = "";

  pecasDisponiveis.forEach(function (peca, index) {
    const slot = document.createElement("div");
    slot.classList.add("slot-peca");
    if (peca.usada) {
      slot.classList.add("usada");
    }

    const linhas = peca.matriz.length;
    const colunas = peca.matriz[0].length;

    const gradeMini = document.createElement("div");
    gradeMini.classList.add("grade-peca");
    gradeMini.style.gridTemplateColumns = "repeat(" + colunas + ", 20px)";

    for (let l = 0; l < linhas; l++) {
      for (let c = 0; c < colunas; c++) {
        const bloco = document.createElement("div");
        if (peca.matriz[l][c] === 1) {
          bloco.classList.add("mini-bloco", peca.cor);
        } else {
          bloco.classList.add("mini-vazio");
        }
        gradeMini.appendChild(bloco);
      }
    }

    slot.appendChild(gradeMini);

    if (!peca.usada) {
      slot.addEventListener("pointerdown", function (evento) {
        iniciarArraste(evento, index);
      });
    }

    elBandeja.appendChild(slot);
  });
}

// Inicia o movimento de arrastar uma peça
function iniciarArraste(evento, index) {
  if (jogoFinalizado) return;
  evento.preventDefault();
  pecaArrastadaIndex = index;
  const peca = pecasDisponiveis[index];

  const linhas = peca.matriz.length;
  const colunas = peca.matriz[0].length;
  elFantasma.innerHTML = "";
  elFantasma.style.gridTemplateColumns = "repeat(" + colunas + ", 36px)";

  for (let l = 0; l < linhas; l++) {
    for (let c = 0; c < colunas; c++) {
      const div = document.createElement("div");
      if (peca.matriz[l][c] === 1) {
        div.classList.add("bloco-fantasma", peca.cor);
      } else {
        div.classList.add("vazio-fantasma");
      }
      elFantasma.appendChild(div);
    }
  }

  elFantasma.classList.remove("oculto");
  moverFantasma(evento.clientX, evento.clientY);
}

// Atualiza a posição da peça enquanto o jogador arrasta
function moverFantasma(x, y) {
  elFantasma.style.left = x + "px";
  elFantasma.style.top = y + "px";
  atualizarPreviaNoTabuleiro(x, y);
}

// Mostra no tabuleiro onde a peça vai cair (azul = válido, vermelho = inválido)
function atualizarPreviaNoTabuleiro(x, y) {
  limparPrevias();
  celulaAlvo = null;

  if (pecaArrastadaIndex === null) return;

  const rectTabuleiro = elTabuleiro.getBoundingClientRect();
  const ajusteY = y - 45;

  if (
    x < rectTabuleiro.left ||
    x > rectTabuleiro.right ||
    ajusteY < rectTabuleiro.top ||
    ajusteY > rectTabuleiro.bottom
  ) {
    return;
  }

  const larguraCelula = rectTabuleiro.width / TAMANHO_TABULEIRO;
  const alturaCelula = rectTabuleiro.height / TAMANHO_TABULEIRO;

  const peca = pecasDisponiveis[pecaArrastadaIndex];
  const offsetLinha = Math.floor(peca.matriz.length / 2);
  const offsetColuna = Math.floor(peca.matriz[0].length / 2);

  const linhaBase = Math.floor((ajusteY - rectTabuleiro.top) / alturaCelula) - offsetLinha;
  const colunaBase = Math.floor((x - rectTabuleiro.left) / larguraCelula) - offsetColuna;

  const podeEncaixar = verificarEncaixe(peca.matriz, linhaBase, colunaBase);
  celulaAlvo = { linha: linhaBase, coluna: colunaBase, valida: podeEncaixar };

  for (let l = 0; l < peca.matriz.length; l++) {
    for (let c = 0; c < peca.matriz[0].length; c++) {
      if (peca.matriz[l][c] === 1) {
        const destL = linhaBase + l;
        const destC = colunaBase + c;
        if (
          destL >= 0 &&
          destL < TAMANHO_TABULEIRO &&
          destC >= 0 &&
          destC < TAMANHO_TABULEIRO
        ) {
          const elCel = elTabuleiro.querySelector(
            '.celula[data-linha="' + destL + '"][data-coluna="' + destC + '"]'
          );
          if (elCel) {
            elCel.classList.add(podeEncaixar ? "previa-valida" : "previa-invalida");
          }
        }
      }
    }
  }
}

function limparPrevias() {
  const celulas = elTabuleiro.querySelectorAll(".celula");
  celulas.forEach(function (c) {
    c.classList.remove("previa-valida", "previa-invalida");
  });
}

// Verifica se a peça cabe na posição desejada
function verificarEncaixe(matrizPeca, linhaBase, colunaBase) {
  for (let l = 0; l < matrizPeca.length; l++) {
    for (let c = 0; c < matrizPeca[0].length; c++) {
      if (matrizPeca[l][c] === 1) {
        const destL = linhaBase + l;
        const destC = colunaBase + c;

        if (
          destL < 0 ||
          destL >= TAMANHO_TABULEIRO ||
          destC < 0 ||
          destC >= TAMANHO_TABULEIRO
        ) {
          return false;
        }

        if (gradeAtual[destL][destC] !== 0) {
          return false;
        }
      }
    }
  }
  return true;
}

// Solta a peça no tabuleiro
function finalizarArraste() {
  if (pecaArrastadaIndex === null) return;

  const peca = pecasDisponiveis[pecaArrastadaIndex];
  elFantasma.classList.add("oculto");
  limparPrevias();

  if (celulaAlvo && celulaAlvo.valida) {
    let blocosColocados = 0;
    for (let l = 0; l < peca.matriz.length; l++) {
      for (let c = 0; c < peca.matriz[0].length; c++) {
        if (peca.matriz[l][c] === 1) {
          gradeAtual[celulaAlvo.linha + l][celulaAlvo.coluna + c] = peca.cor;
          blocosColocados++;
        }
      }
    }

    peca.usada = true;
    pontos += blocosColocados * 10;
    atualizarPlacar();
    desenharTabuleiro();
    desenharBandeja();

    // Verifica e quebra colunas e linhas completas
    verificarEQuebrarCompletas();

    // Se todas as 3 peças foram usadas, gera um novo conjunto infinitamente!
    const todasUsadas = pecasDisponiveis.every(function (p) { return p.usada; });
    if (todasUsadas) {
      gerarNovasPecas();
    }

    // Verifica se ainda existe espaço no tabuleiro para as peças atuais
    verificarFimDeJogo();
  }

  pecaArrastadaIndex = null;
  celulaAlvo = null;
}

// Verifica colunas e linhas completas e quebra os blocos
function verificarEQuebrarCompletas() {
  const colunasCompletas = [];
  const linhasCompletas = [];

  // Verifica todas as colunas verticais
  for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
    let colunaCheia = true;
    for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
      if (gradeAtual[l][c] === 0) {
        colunaCheia = false;
        break;
      }
    }
    if (colunaCheia) {
      colunasCompletas.push(c);
    }
  }

  // Verifica todas as linhas horizontais
  for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
    if (gradeAtual[l].every(function (cel) { return cel !== 0; })) {
      linhasCompletas.push(l);
    }
  }

  const totalQuebradas = colunasCompletas.length + linhasCompletas.length;

  if (totalQuebradas > 0) {
    // Quebra (limpa) as colunas completas
    colunasCompletas.forEach(function (c) {
      for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
        gradeAtual[l][c] = 0;
      }
    });

    // Quebra (limpa) as linhas completas
    linhasCompletas.forEach(function (l) {
      for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
        gradeAtual[l][c] = 0;
      }
    });

    colunasQuebradas += colunasCompletas.length;
    const bonusCombo = totalQuebradas > 1 ? totalQuebradas * 40 : 0;
    pontos += (totalQuebradas * 60) + bonusCombo;

    atualizarPlacar();
    desenharTabuleiro();

    if (colunasCompletas.length > 0 && linhasCompletas.length > 0) {
      exibirFeedback(
        "Combo! Você quebrou " + colunasCompletas.length + " coluna(s) e " + linhasCompletas.length + " linha(s) de uma vez!",
        "sucesso"
      );
    } else if (colunasCompletas.length > 0) {
      exibirFeedback(
        "Coluna quebrada! (+ " + (colunasCompletas.length * 60 + bonusCombo) + " pts) Espaço liberado na memória!",
        "sucesso"
      );
    } else {
      exibirFeedback(
        "Linha quebrada! Continue organizando os espaços para manter o tabuleiro livre.",
        "sucesso"
      );
    }
  }
}

// Verifica se alguma das peças disponíveis ainda cabe no tabuleiro
function verificarFimDeJogo() {
  const pecasRestantes = pecasDisponiveis.filter(function (p) { return !p.usada; });

  const existeJogadaPossivel = pecasRestantes.some(function (peca) {
    for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
      for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
        if (verificarEncaixe(peca.matriz, l, c)) {
          return true;
        }
      }
    }
    return false;
  });

  if (!existeJogadaPossivel) {
    jogoFinalizado = true;
    const tempoTotalMs = Date.now() - inicioTempoMs;

    exibirFeedback(
      "Sem espaço para encaixar as peças restantes! Memória cheia.",
      "erro"
    );

    setTimeout(function () {
      if (elTituloVitoria) {
        elTituloVitoria.textContent = pontos >= META_PONTOS ? "🎉 Excelente Estratégia!" : "🧩 Fim de Rodada!";
      }
      if (elResumoFinal) {
        elResumoFinal.textContent =
          "Você quebrou " + colunasQuebradas + " coluna(s) e organizou o tabuleiro antes de ficar sem espaço!";
      }
      elPontosFinais.textContent = pontos;
      elTelaVitoria.classList.remove("oculto");

      window.parent.postMessage(
        {
          type: "vrgame:finish",
          score: pontos,
          maxScore: META_PONTOS,
          timeMs: tempoTotalMs,
          detail: { jogo: "block-blast-logica", colunas: colunasQuebradas }
        },
        "*"
      );
    }, 1400);
  }
}

// Eventos globais de movimento e soltura do ponteiro
window.addEventListener("pointermove", function (evento) {
  if (pecaArrastadaIndex !== null) {
    moverFantasma(evento.clientX, evento.clientY);
  }
});

window.addEventListener("pointerup", function () {
  if (pecaArrastadaIndex !== null) {
    finalizarArraste();
  }
});

// Botões de controle da interface
document.getElementById("btn-reiniciar-fase").addEventListener("click", function () {
  iniciarJogo();
});

document.getElementById("btn-jogar-novamente").addEventListener("click", function () {
  iniciarJogo();
});

document.getElementById("btn-tema").addEventListener("click", function () {
  const html = document.documentElement;
  const temaAtual = html.getAttribute("data-theme");
  const novoTema = temaAtual === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", novoTema);
});

// ============================================================================
// CONTRATO DE COMUNICAÇÃO COM O PORTAL ESCOLAR
// ============================================================================

function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", function (evento) {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && (dados.theme === "dark" || dados.theme === "light")) {
    document.documentElement.setAttribute("data-theme", dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (dados.fullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (!dados.fullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(function () {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

window.addEventListener("DOMContentLoaded", function () {
  iniciarJogo();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
});