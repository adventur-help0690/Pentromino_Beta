// =================================================================================
// 5. LOCKING & LINE CLEARING
// =================================================================================

function lockPiece() {
    if (!currentPiece) return;

    const cells = pieceCells(currentPiece).map(([cellX, cellY]) => ({
        x: currentPiece.x + cellX,
        y: currentPiece.y + cellY
    }));

    // Top out: a block was forced above the 20-row Buffer Zone.
    const toppedOut = cells.some(({ y }) => y < 0);

    // Lock out: every cell of the piece locks above the Skyline.
    const lockedOut = cells.every(({ y }) => y >= 0 && y < HIDDEN_ROWS);

    if (toppedOut || lockedOut) {
        endGame();
        return;
    }

    const spin = getSpinType(currentPiece);
    const isTSpin = currentPiece.type === "T" && spin !== null;

    for (const { x, y } of cells) {
        if (y >= 0 && y < ROWS) board[y][x] = currentPiece.type;
    }

    const result = clearLines(spin, isTSpin);
    showActionText(result.cleared, spin, result.allClear, currentPiece.type);
    canHold = true;
    renderHold();
    spawnPiece();
}

function spawnPiece() {
    fillQueue();
    currentPiece = makePiece(queue.shift());
    fillQueue();
    gravityAccumulator = 0;
    lockTimer = 0;
    lockResets = 0;
    lastActionWasRotation = false;
    lastRotationKickIndex = -1;
    if (collides(currentPiece)) endGame();
    renderNext();
}

function holdCurrentPiece() {
    if (!currentPiece || !canHold) return;
    const outgoing = currentPiece.type;
    lastActionWasRotation = false;
    lastRotationKickIndex = -1;
    if (heldPiece === null) {
        heldPiece = outgoing;
        spawnPiece();
    } else {
        currentPiece = makePiece(heldPiece);
        heldPiece = outgoing;
        gravityAccumulator = 0;
        lockTimer = 0;
        lockResets = 0;
        if (collides(currentPiece)) endGame();
    }
    canHold = false;
    renderHold();
}

