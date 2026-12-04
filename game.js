// ============================================================================
// BLOCK BLAST LÓGICA - Jogo Educacional de Pensamento Computacional
// Autora: Laura | Turma: 8A | Disciplina: Educação Computacional e Robótica
// ============================================================================

const TAMANHO_TABULEIRO = 6;

// Definição das 10 fases com mais opções de peças na bandeja.
// Algumas peças são "distratoras": o jogador precisa escolher apenas as que
// encaixam perfeitamente para limpar o tabuleiro sem deixar sobras!
const FASES = [
  {
    numero: 1,
    dicaInicial: "Fase 1: Escolha entre as 3 opções a peça que completa a linha de baixo.",
    dicaErro: "Dica de lógica: Conte quantos espaços vazios existem na última linha (são 3!).",
    explicacaoAcerto: "Perfeito! Você escolheu a barra de 3 blocos e liberou a linha inteira.",
    tabuleiro: [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [1, 1, 1, 0, 0, 0]
    ],
    pecas: [
      { cor: "bloco-1", matriz: [[1, 1]] },
      { cor: "bloco-2", matriz: [[1, 1, 1]] },
      { cor: "bloco-4", matriz: [[1, 1], [1, 1]] }
    ]
  },
  {
    numero: 2,
    dicaInicial: "Fase 2: Complete a coluna da esquerda escolhendo a peça vertical certa.",
    dicaErro: "Dica de lógica: A coluna precisa de 3 blocos na vertical para fechar.",
    explicacaoAcerto: "Muito bem! Escolher a orientação certa (vertical) resolveu a coluna.",
    tabuleiro: [
      [1, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0]
    ],
    pecas: [
      { cor: "bloco-5", matriz: [[1, 1, 1]] },
      { cor: "bloco-3", matriz: [[1], [1], [1]] },
      { cor: "bloco-1", matriz: [[1], [1]] }
    ]
  },
  {
    numero: 3,
    dicaInicial: "Fase 3: Você tem 4 peças na bandeja, mas só precisa de 2 para limpar tudo!",
    dicaErro: "Dica de lógica: Use a barra de 4 blocos embaixo e a de 2 blocos na linha de cima.",
    explicacaoAcerto: "Excelente! Ignorar as peças que não servem economiza espaço na memória.",
    tabuleiro: [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [1, 1, 0, 0, 0, 0],
      [1, 1, 1, 1, 0, 0]
    ],
    pecas: [
      { cor: "bloco-1", matriz: [[1, 1, 1, 1]] },
      { cor: "bloco-3", matriz: [[1, 1, 1]] },
      { cor: "bloco-4", matriz: [[1, 1]] },
      { cor: "bloco-5", matriz: [[1], [1], [1]] }
    ]
  },
  {
    numero: 4,
    dicaInicial: "Fase 4: Escolha a peça que fecha as duas linhas de baixo ao mesmo tempo!",
    dicaErro: "Dica de lógica: Você precisa preencher um espaço de 2 linhas por 2 colunas.",
    explicacaoAcerto: "Combo duplo! O quadrado 2x2 limpou duas linhas em uma única jogada.",
    tabuleiro: [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 0, 0],
      [1, 1, 1, 1, 0, 0]
    ],
    pecas: [
      { cor: "bloco-2", matriz: [[1, 1, 1]] },
      { cor: "bloco-5", matriz: [[1, 1], [1, 1]] },
      { cor: "bloco-3", matriz: [[1, 0], [1, 1]] }
    ]
  },
  {
    numero: 5,
    dicaInicial: "Fase 5: Cruzamento! Escolha a peça exata para fechar linha e coluna juntas.",
    dicaErro: "Dica de lógica: Só existe 1 espaço vazio onde a linha cruza com a coluna.",
    explicacaoAcerto: "Brilhante! Você analisou o cruzamento antes de escolher a peça.",
    tabuleiro: [
      [0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0],
      [1, 1, 0, 1, 1, 1],
      [0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0]
    ],
    pecas: [
      { cor: "bloco-4", matriz: [[1, 1]] },
      { cor: "bloco-2", matriz: [[1]] },
      { cor: "bloco-1", matriz: [[1], [1]] },
      { cor: "bloco-5", matriz: [[1, 1], [1, 1]] }
    ]
  },
  {
    numero: 6,
    dicaInicial: "Fase 6: Escolha as 2 peças certas e coloque na ordem para não travar!",
    dicaErro: "Dica de lógica: Se usar a peça errada, vai sobrar bloco isolado no tabuleiro.",
    explicacaoAcerto: "Ótimo planejamento! Você selecionou os dados certos na ordem certa.",
    tabuleiro: [
      [0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1, 0],
      [1, 1, 1, 1, 0, 1],
      [0, 0, 0, 0, 1, 0]
    ],
    pecas: [
      { cor: "bloco-3", matriz: [[1, 1]] },
      { cor: "bloco-4", matriz: [[1, 1, 1]] },
      { cor: "bloco-1", matriz: [[1]] },
      { cor: "bloco-2", matriz: [[1], [1]] }
    ]
  },
  {
    numero: 7,
    dicaInicial: "Fase 7: Observe o formato vazio no canto direito e escolha o 'L' correto.",
    dicaErro: "Dica de lógica: Compare a rotação das peças em 'L' com o buraco vazio no tabuleiro.",
    explicacaoAcerto: "Mandou bem! Comparar formatos geométricos é puro reconhecimento de padrões.",
    tabuleiro: [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 0],
      [1, 1, 1, 1, 0, 0]
    ],
    pecas: [
      { cor: "bloco-1", matriz: [[1, 0], [1, 1]] },
      { cor: "bloco-4", matriz: [[0, 1], [1, 1]] },
      { cor: "bloco-2", matriz: [[1, 1], [1, 0]] },
      { cor: "bloco-5", matriz: [[1, 1], [0, 1]] }
    ]
  },
  {
    numero: 8,
    dicaInicial: "Fase 8: Escolha 2 peças entre as 4 opções para limpar duas colunas e uma linha.",
    dicaErro: "Dica de lógica: Use duas peças verticais de 2 blocos nas colunas da esquerda.",
    explicacaoAcerto: "Excelente! Você filtrou as peças desnecessárias e limpou todo o espaço.",
    tabuleiro: [
      [1, 1, 0, 0, 0, 0],
      [1, 1, 0, 0, 0, 0],
      [1, 1, 0, 0, 0, 0],
      [1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 1]
    ],
    pecas: [
      { cor: "bloco-2", matriz: [[1], [1]] },
      { cor: "bloco-3", matriz: [[1, 1]] },
      { cor: "bloco-5", matriz: [[1], [1]] },
      { cor: "bloco-1", matriz: [[1, 1], [1, 1]] }
    ]
  },
  {
    numero: 9,
    dicaInicial: "Fase 9: Desafio de precisão! Selecione 3 das 4 peças para encaixar sem sobras.",
    dicaErro: "Dica de lógica: Encaixe as barras de 3, 2 e 1 bloco nas três últimas linhas.",
    explicacaoAcerto: "Incrível! Você pensou como um programador organizando a memória RAM.",
    tabuleiro: [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [1, 1, 1, 0, 0, 0],
      [1, 1, 0, 0, 1, 1],
      [1, 0, 0, 1, 1, 1]
    ],
    pecas: [
      { cor: "bloco-1", matriz: [[1, 1, 1]] },
      { cor: "bloco-5", matriz: [[1, 1], [1, 1]] },
      { cor: "bloco-3", matriz: [[1, 1]] },
      { cor: "bloco-4", matriz: [[1]] }
    ]
  },
  {
    numero: 10,
    dicaInicial: "Fase Final (10/10): Escolha a peça mestra que limpa 2 linhas e 1 coluna juntas!",
    dicaErro: "Dica de lógica: Só uma das 4 peças preenche o canto inferior direito por completo.",
    explicacaoAcerto: "Parabéns! Você dominou o raciocínio lógico e zerou o Block Blast Lógica!",
    tabuleiro: [
      [0, 0, 0, 0, 0, 1],
      [0, 0, 0, 0, 0, 1],
      [0, 0, 0, 0, 0, 1],
      [0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 0, 0],
      [1, 1, 1, 1, 0, 0]
    ],
    pecas: [
      { cor: "bloco-2", matriz: [[1, 1, 1]] },
      { cor: "bloco-3", matriz: [[1, 0], [1, 1]] },
      { cor: "bloco-5", matriz: [[1, 1], [1, 1]] },
      { cor: "bloco-1", matriz: [[1], [1], [1]] }
    ]
  }
];

// Variáveis de estado do jogo
let indiceFaseAtual = 0;
let gradeAtual = [];
let pecasDisponiveis = [];
let pontos = 0;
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
const elFeedback = document.getElementById("caixa-feedback");
const elFantasma = document.getElementById("peca-fantasma");
const elTelaVitoria = document.getElementById("tela-vitoria");
const elPontosFinais = document.getElementById("pontos-finais");

// Inicializa o jogo ao carregar a página
function iniciarJogo() {
  indiceFaseAtual = 0;
  pontos = 0;
  inicioTempoMs = Date.now();
  jogoFinalizado = false;
  elTelaVitoria.classList.add("oculto");
  carregarFase(indiceFaseAtual);
  notificarAlturaPortal();
}

// Carrega uma fase específica
function carregarFase(indice) {
  const fase = FASES[indice];
  // Faz uma cópia profunda da matriz do tabuleiro para não alterar a original
  gradeAtual = fase.tabuleiro.map(function (linha) {
    return linha.slice();
  });
  // Clona as peças da rodada marcando todas como não usadas
  pecasDisponiveis = fase.pecas.map(function (peca, idx) {
    return {
      id: idx,
      cor: peca.cor,
      matriz: peca.matriz,
      usada: false
    };
  });

  atualizarPlacar();
  exibirFeedback(fase.dicaInicial, "neutro");
  desenharTabuleiro();
  desenharBandeja();
  notificarAlturaPortal();
}

// Atualiza os textos de fase e pontos
function atualizarPlacar() {
  elTextoFase.textContent = (indiceFaseAtual + 1) + " / " + FASES.length;
  elTextoPontos.textContent = pontos;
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
        celula.classList.add(valor === 1 ? "bloco-fixo" : valor);
      }

      elTabuleiro.appendChild(celula);
    }
  }
}

// Desenha as peças disponíveis na bandeja inferior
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

    // Eventos de início de arraste (funciona tanto para mouse quanto para toque)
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
  evento.preventDefault();
  pecaArrastadaIndex = index;
  const peca = pecasDisponiveis[index];

  // Monta a peça flutuante (fantasma) que segue o dedo/mouse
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

  // Calcula a posição um pouco acima do dedo para facilitar a visão no celular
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

// Verifica se a peça cabe na posição desejada sem sair da borda ou bater em outro bloco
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
    // Encaixa a peça na grade
    for (let l = 0; l < peca.matriz.length; l++) {
      for (let c = 0; c < peca.matriz[0].length; c++) {
        if (peca.matriz[l][c] === 1) {
          gradeAtual[celulaAlvo.linha + l][celulaAlvo.coluna + c] = peca.cor;
        }
      }
    }

    peca.usada = true;
    pontos += 10;
    atualizarPlacar();
    desenharTabuleiro();
    desenharBandeja();

    // Verifica se completou linhas ou colunas
    verificarLinhasEColunas();
  }

  pecaArrastadaIndex = null;
  celulaAlvo = null;
}

// Verifica linhas e colunas completas, limpa e avalia o resultado da rodada
function verificarLinhasEColunas() {
  const linhasCompletas = [];
  const colunasCompletas = [];

  for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
    if (gradeAtual[l].every(function (cel) { return cel !== 0; })) {
      linhasCompletas.push(l);
    }
  }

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

  const totalLimpas = linhasCompletas.length + colunasCompletas.length;

  if (totalLimpas > 0) {
    // Limpa as linhas completas
    linhasCompletas.forEach(function (l) {
      for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
        gradeAtual[l][c] = 0;
      }
    });

    // Limpa as colunas completas
    colunasCompletas.forEach(function (c) {
      for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
        gradeAtual[l][c] = 0;
      }
    });

    // Bônus por limpar múltiplas linhas/colunas de uma vez
    pontos += totalLimpas * 50;
    atualizarPlacar();
    desenharTabuleiro();
  }

  avaliarEstadoDaFase();
}

// Verifica se o jogador venceu a fase, se ainda tem jogadas ou se ficou travado
function avaliarEstadoDaFase() {
  const fase = FASES[indiceFaseAtual];
  const tabuleiroVazio = gradeAtual.every(function (linha) {
    return linha.every(function (cel) { return cel === 0; });
  });

  // Vitória da fase: todos os blocos foram limpos!
  if (tabuleiroVazio) {
    pontos += 100;
    atualizarPlacar();
    exibirFeedback(fase.explicacaoAcerto, "sucesso");

    setTimeout(function () {
      if (indiceFaseAtual + 1 < FASES.length) {
        indiceFaseAtual++;
        carregarFase(indiceFaseAtual);
      } else {
        concluirJogo();
      }
    }, 1600);
    return;
  }

  const pecasRestantes = pecasDisponiveis.filter(function (p) { return !p.usada; });

  // Acabaram todas as opções de peças, mas ainda sobraram blocos no tabuleiro
  if (pecasRestantes.length === 0) {
    exibirFeedback(
      "Sobraram blocos sem limpar! " + fase.dicaErro + " Reiniciando fase...",
      "erro"
    );
    setTimeout(function () {
      carregarFase(indiceFaseAtual);
    }, 2300);
    return;
  }

  // Verifica se alguma das peças restantes ainda cabe em algum lugar do tabuleiro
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
    exibirFeedback(
      "Sem espaço para encaixar as peças! " + fase.dicaErro + " Reiniciando fase...",
      "erro"
    );
    setTimeout(function () {
      carregarFase(indiceFaseAtual);
    }, 2300);
  }
}

// Finaliza o jogo após a 10ª fase e envia os dados ao portal
function concluirJogo() {
  jogoFinalizado = true;
  const tempoTotalMs = Date.now() - inicioTempoMs;
  const pontuacaoMaxima = 2500;

  elPontosFinais.textContent = pontos;
  elTelaVitoria.classList.remove("oculto");

  const mensagemFinal = {
    type: "vrgame:finish",
    score: pontos,
    maxScore: pontuacaoMaxima,
    timeMs: tempoTotalMs,
    detail: { jogo: "block-blast-logica" }
  };

  window.parent.postMessage(mensagemFinal, "*");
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
  carregarFase(indiceFaseAtual);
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

// Escuta mensagens vindas do portal (tema e tela cheia)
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

// Inicia o jogo e avisa ao portal que está pronto
window.addEventListener("DOMContentLoaded", function () {
  iniciarJogo();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
});