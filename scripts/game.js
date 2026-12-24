// =================================================================================
// 9. GAME LOOP
// =================================================================================

function updateFrame() {
    if (!running || !currentPiece) return;
    updateHorizontalHandling();

    const gravityFrames = GRAVITY_FRAMES[Math.min(level - 1, GRAVITY_FRAMES.length - 1)];
    gravityAccumulator += (softDrop ? gamePreferences.handling.softDropMultiplier : 1) / gravityFrames;
    while (gravityAccumulator >= 1) {
        if (moveDown(softDrop)) {
            gravityAccumulator -= 1;
        } else {
            gravityAccumulator = 0;
            break;
        }
    }

    if (isGrounded()) {
        lockTimer += FRAME_MS;
        if (lockTimer >= LOCK_DELAY_MS) lockPiece();
    } else {
        lockTimer = 0;
    }
}

function gameLoop(timestamp) {
    if (!running) return;
    if (!previousTime) previousTime = timestamp;
    const elapsed = Math.max(timestamp - previousTime, 0);
    previousTime = timestamp;
    frameAccumulator += Math.min(elapsed, 250);
    elapsedTimeMs += elapsed;
    updateStats();

    while (frameAccumulator >= FRAME_MS && running) {
        updateFrame();
        frameAccumulator -= FRAME_MS;
    }
    render();
    if (running) requestAnimationFrame(gameLoop);
}

// =================================================================================
// 10. GAME CONTROLS
// =================================================================================

function startGame() {
    if (running || startCountdownTimer !== null) return;
    document.querySelector(".viewport-controls").hidden = true;

    let countdown = COUNTDOWN_SECONDS;
    overlayTitle.textContent = String(countdown);
    startButton.hidden = true;
    startButton.disabled = true;
    overlay.classList.remove("hidden");

    startCountdownTimer = window.setInterval(() => {
        countdown -= 1;
        if (countdown === 0) {
            window.clearInterval(startCountdownTimer);
            startCountdownTimer = null;
            beginGame();
        } else {
            overlayTitle.textContent = String(countdown);
        }
    }, 1000);
}

function beginGame() {
    document.querySelector(".viewport-controls").hidden = true;
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    if (testing && testBoard.length > 0) {
        testBoard.slice(0, VISIBLE_ROWS).forEach((row, visibleIndex) => {
            for (let x = 0; x < COLS; x++) {
                const type = row[x];
                board[HIDDEN_ROWS + visibleIndex][x] =
                    type && type !== "0" ? type : null;
            }
        });
    }
    bag = testing ? [...testBag] : [];
    queue = [];
    heldPiece = null;
    canHold = true;
    score = 0;
    lines = 0;
    elapsedTimeMs = 0;
    b2bCount = 0;
    comboCount = 0;
    hasPreviousLineClear = false;
    level = 1;
    gravityAccumulator = 0;
    lockTimer = 0;
    lockResets = 0;
    frameAccumulator = 0;
    previousTime = 0;
    softDrop = false;
    heldDirections = [];
    activeDirection = 0;
    lastActionWasRotation = false;
    lastRotationKickIndex = -1;
    setActionText(lineActionElement, "");
    setActionText(spinActionElement, "");
    b2bActionElement.classList.remove("action-fade");
    b2bActionElement.style.opacity = "";
    b2bActionElement.style.visibility = "";
    b2bActionElement.textContent = "";
    setActionText(comboActionElement, "");
    setPerfectClear(false);
    fillQueue();
    spawnPiece();
    updateStats();
    renderHold();
    overlay.classList.add("hidden");
    running = true;
    requestAnimationFrame(gameLoop);
}

function endGame(title = "Game Over") {
    running = false;
    currentPiece = null;
    overlayTitle.textContent = title;
    startButton.textContent = "Restart";
    startButton.hidden = false;
    startButton.disabled = false;
    document.querySelector(".viewport-controls").hidden = false;
    overlay.classList.remove("hidden");
    render();
}

startButton.addEventListener("click", startGame);
window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeyUp);
window.addEventListener("blur", () => {
    softDrop = false;
    heldSoftDropKeys = [];
    heldDirections = [];
    activeDirection = 0;
});

board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
initializePreferences();
updateStats();
renderBoard();
renderHold();
