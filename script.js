/**
 * Neon Tic-Tac-Toe: Advanced Edition
 * Features: Screen Routing, Name Registration, Minimax AI, Score Tracking
 */

// DOM Elements - Screens
const homeScreen = document.getElementById('home-screen');
const regScreen = document.getElementById('reg-screen');
const gameScreen = document.getElementById('game-screen');

// Buttons
const btnPvP = document.getElementById('btn-pvp');
const btnPvA = document.getElementById('btn-pva');
const btnRegBack = document.getElementById('reg-back');
const btnStartGame = document.getElementById('btn-start-game');
const btnReset = document.getElementById('reset-btn');
const btnQuit = document.getElementById('quit-btn');

// Inputs
const p1Input = document.getElementById('p1-name');
const p2Input = document.getElementById('p2-name');
const groupP2 = document.getElementById('group-p2');

// Game Elements
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const scoreOElement = document.getElementById('score-o');
const scoreXElement = document.getElementById('score-x');
const dispP1Name = document.getElementById('disp-p1-name');
const dispP2Name = document.getElementById('disp-p2-name');
const boardElement = document.getElementById('board');
const winningLine = document.getElementById('winning-line');
const playerOInfo = document.getElementById('player-o-info');
const playerXInfo = document.getElementById('player-x-info');

// Modal Elements
const modal = document.getElementById('modal');
const modalMsg = document.getElementById('modal-msg');
const modalResetBtn = document.getElementById('modal-reset-btn');
const modalHomeBtn = document.getElementById('modal-home-btn');

// Game State
let board = Array(9).fill(null);
let currentPlayer = 'O';
let gameActive = false;
let isAiMode = false;
let player1Name = "Player 1";
let player2Name = "Player 2";
let scores = { O: 0, X: 0 };

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// --- NAVIGATION LOGIC ---

function showScreen(screen) {
    [homeScreen, regScreen, gameScreen].forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

btnPvP.addEventListener('click', () => {
    isAiMode = false;
    groupP2.style.display = 'block';
    p2Input.value = "";
    showScreen(regScreen);
});

btnPvA.addEventListener('click', () => {
    isAiMode = true;
    groupP2.style.display = 'none';
    p2Input.value = "AI Cyber";
    showScreen(regScreen);
});

btnRegBack.addEventListener('click', () => showScreen(homeScreen));

btnStartGame.addEventListener('click', () => {
    player1Name = p1Input.value.trim() || "Player 1";
    player2Name = isAiMode ? "AI Cyber" : (p2Input.value.trim() || "Player 2");

    dispP1Name.innerText = player1Name;
    dispP2Name.innerText = player2Name;

    scores = { O: 0, X: 0 };
    updateScores();
    resetGame();
    showScreen(gameScreen);
});

btnQuit.addEventListener('click', () => {
    if (confirm("Quit to menu? Progress will be lost.")) {
        showScreen(homeScreen);
    }
});

modalHomeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    showScreen(homeScreen);
});

modalResetBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    resetGame();
});

btnReset.addEventListener('click', resetGame);

// --- GAME LOGIC ---

function init() {
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
}

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');

    if (!gameActive || board[index] || (isAiMode && currentPlayer === 'X')) return;

    makeMove(index, currentPlayer);

    if (gameActive && isAiMode && currentPlayer === 'X') {
        setTimeout(aiMove, 600);
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].innerText = player;
    cells[index].classList.add(player.toLowerCase());

    const winData = checkWin(board, player);
    if (winData) {
        handleWin(player, winData);
    } else if (board.every(c => c !== null)) {
        handleDraw();
    } else {
        currentPlayer = currentPlayer === 'O' ? 'X' : 'O';
        updateUI();
    }
}

function checkWin(currBoard, player) {
    for (let cond of winningConditions) {
        if (cond.every(i => currBoard[i] === player)) return cond;
    }
    return null;
}

function handleWin(player, winData) {
    gameActive = false;
    scores[player]++;
    updateScores();

    // Position winning line
    const boardRect = boardElement.getBoundingClientRect();
    const fCell = cells[winData[0]].getBoundingClientRect();
    const lCell = cells[winData[2]].getBoundingClientRect();

    const x1 = fCell.left + fCell.width / 2 - boardRect.left;
    const y1 = fCell.top + fCell.height / 2 - boardRect.top;
    const x2 = lCell.left + lCell.width / 2 - boardRect.left;
    const y2 = lCell.top + lCell.height / 2 - boardRect.top;

    const dist = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

    winningLine.style.width = `${dist}px`;
    winningLine.style.left = `${x1}px`;
    winningLine.style.top = `${y1}px`;
    winningLine.style.transform = `rotate(${angle}deg)`;
    winningLine.style.transformOrigin = '0 50%';
    winningLine.style.display = 'block';

    statusDisplay.innerText = `${player === 'O' ? player1Name : player2Name} Wins!`;

    setTimeout(() => {
        modalMsg.innerText = `${player === 'O' ? player1Name : player2Name} Wins!`;
        modal.classList.add('show');
    }, 1200);
}

function handleDraw() {
    gameActive = false;
    statusDisplay.innerText = "Draw!";
    setTimeout(() => {
        modalMsg.innerText = "It's a Draw!";
        modal.classList.add('show');
    }, 800);
}

function updateUI() {
    if (currentPlayer === 'O') {
        playerOInfo.classList.add('active');
        playerXInfo.classList.remove('active');
        statusDisplay.innerText = `${player1Name}'s Turn`;
    } else {
        playerXInfo.classList.add('active');
        playerOInfo.classList.remove('active');
        statusDisplay.innerText = isAiMode ? "AI Thinking..." : `${player2Name}'s Turn`;
    }
}

function updateScores() {
    scoreOElement.innerText = scores.O;
    scoreXElement.innerText = scores.X;
}

function resetGame() {
    board = Array(9).fill(null);
    currentPlayer = 'O';
    gameActive = true;
    cells.forEach(c => {
        c.innerText = '';
        c.classList.remove('o', 'x');
    });
    winningLine.style.display = 'none';
    updateUI();
}

// --- AI LOGIC (MINIMAX) ---

function aiMove() {
    if (!gameActive) return;
    const bestMove = getBestMove(board, 'X');
    makeMove(bestMove, 'X');
}

function getBestMove(currBoard, player) {
    let bScore = -Infinity;
    let move = -1;
    for (let i = 0; i < 9; i++) {
        if (currBoard[i] === null) {
            currBoard[i] = player;
            let score = minimax(currBoard, 0, false);
            currBoard[i] = null;
            if (score > bScore) {
                bScore = score;
                move = i;
            }
        }
    }
    return move;
}

const scoresMap = { X: 10, O: -10, draw: 0 };
function minimax(currBoard, depth, isMax) {
    if (checkWin(currBoard, 'X')) return scoresMap.X - depth;
    if (checkWin(currBoard, 'O')) return scoresMap.O + depth;
    if (currBoard.every(c => c !== null)) return scoresMap.draw;

    if (isMax) {
        let bScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (currBoard[i] === null) {
                currBoard[i] = 'X';
                bScore = Math.max(bScore, minimax(currBoard, depth + 1, false));
                currBoard[i] = null;
            }
        }
        return bScore;
    } else {
        let bScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (currBoard[i] === null) {
                currBoard[i] = 'O';
                bScore = Math.min(bScore, minimax(currBoard, depth + 1, true));
                currBoard[i] = null;
            }
        }
        return bScore;
    }
}

init();
