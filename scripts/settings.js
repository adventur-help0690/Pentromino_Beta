// =================================================================================
// 2. GAME STATE
// =================================================================================

const boardCanvas = document.getElementById("board");
const boardContext = boardCanvas.getContext("2d");
document.documentElement.style.setProperty("--decay-duration", `${DECAY_DURATION_MS}ms`);
boardCanvas.width = COLS * CELL_SIZE;
boardCanvas.height = VISIBLE_ROWS * CELL_SIZE;
const holdCanvas = document.getElementById("hold");
const holdContext = holdCanvas.getContext("2d");
const nextContainer = document.getElementById("next");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const startButton = document.getElementById("startButton");
const scoreElement = document.getElementById("score");
const linesElement = document.getElementById("lines");
const timeElement = document.getElementById("time");
const levelElement = document.getElementById("level");
const lineActionElement = document.getElementById("lineAction");
const spinActionElement = document.getElementById("spinAction");
const comboActionElement = document.getElementById("combo");
const b2bActionElement = document.getElementById("b2bCounter");
const perfectClearElement = document.getElementById("perfectClear");

let board;
let bag = [];
let queue = [];
let currentPiece = null;
let heldPiece = null;
let startCountdownTimer = null;
let canHold = true;
let score = 0;
let lines = 0;
let elapsedTimeMs = 0;
let level = 1;
let comboCount = 0;
let hasPreviousLineClear = false;
let b2bCount = 0;
let running = false;
let previousTime = 0;
let frameAccumulator = 0;
let gravityAccumulator = 0;
let lockTimer = 0;
let lockResets = 0;
let softDrop = false;
let heldDirections = [];
let activeDirection = 0;
let dasElapsed = 0;
let arrElapsed = 0;
let lastActionWasRotation = false;
let lastRotationKickIndex = -1;
function updateStats() {
    scoreElement.textContent = score.toLocaleString();
    linesElement.textContent = String(lines);
    const totalSeconds = Math.floor(elapsedTimeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    if (gamePreferences.display.showMilliseconds) {
        const milliseconds = String(Math.floor(elapsedTimeMs) % 1000).padStart(3, "0");
        timeElement.textContent = `${minutes}:${seconds}.${milliseconds}`;
    } else {
        timeElement.textContent = `${minutes}:${seconds}`;
    }
    levelElement.textContent = String(level);
}

