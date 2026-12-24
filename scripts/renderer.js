// =================================================================================
// 7. RENDERING
// =================================================================================

function drawCell(context, x, y, type, size) {
    const sprite = getPieceSprite(type);
    if (sprite) {
        context.drawImage(
            sprite.image,
            sprite.sourceX,
            sprite.sourceY,
            sprite.sourceWidth,
            sprite.sourceHeight,
            x * size,
            y * size,
            size,
            size
        );
    } else {
        context.fillStyle = PIECE_COLORS[type] || COLORS.G;
        context.fillRect(x * size + 1, y * size + 1, size - 2, size - 2);
        context.fillStyle = "#ffffff30";
        context.fillRect(x * size + 2, y * size + 2, size - 4, Math.max(2, size * 0.12));
    }
}

function renderBoard() {
    const hasTopWarning = board
        .slice(HIDDEN_ROWS, HIDDEN_ROWS + 3)
        .some(row => row.some(cell => cell !== null));
    boardCanvas.closest(".board-column").classList.toggle("has-top-warning", hasTopWarning);
    document.body.classList.toggle("has-top-warning", hasTopWarning);

    boardContext.clearRect(0, 0, boardCanvas.width, boardCanvas.height);
    boardContext.fillStyle = "#080a0f";
    boardContext.fillRect(0, 0, boardCanvas.width, boardCanvas.height);
    for (let y = HIDDEN_ROWS; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            const type = board[y][x];
            if (type) drawCell(boardContext, x, y - HIDDEN_ROWS, type, CELL_SIZE);
            boardContext.strokeStyle = "#ffffff0d";
            boardContext.strokeRect(x * CELL_SIZE, (y - HIDDEN_ROWS) * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
    }

    if (currentPiece) {
        let ghostY = currentPiece.y;
        while (!collides(currentPiece, 0, ghostY - currentPiece.y + 1)) ghostY++;

        boardContext.globalAlpha = 0.22;
        for (const [x, y] of pieceCells(currentPiece)) {
            const visibleY = ghostY + y - HIDDEN_ROWS;
            if (visibleY >= 0) drawCell(boardContext, currentPiece.x + x, visibleY, currentPiece.type, CELL_SIZE);
        }
        boardContext.globalAlpha = 1;

        for (const [x, y] of pieceCells(currentPiece)) {
            const visibleY = currentPiece.y + y - HIDDEN_ROWS;
            if (visibleY >= 0) drawCell(boardContext, currentPiece.x + x, visibleY, currentPiece.type, CELL_SIZE);
        }

        const rotationCenter = getPieceRotationCenter(currentPiece.type);
        const centerX = (currentPiece.x + rotationCenter + 0.5) * CELL_SIZE;
        const centerY = (currentPiece.y + rotationCenter + 0.5 - HIDDEN_ROWS) * CELL_SIZE;
        const color = PIECE_COLORS[currentPiece.type] || COLORS.G;
        const [red, green, blue] = color.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16));
        boardContext.fillStyle = `rgb(${Math.floor(red * 0.55)}, ${Math.floor(green * 0.55)}, ${Math.floor(blue * 0.55)})`;
        boardContext.beginPath();
        boardContext.arc(centerX, centerY, CELL_SIZE * 0.18, 0, Math.PI * 2);
        boardContext.fill();
    }

}

function drawPreview(context, canvas, type, color = PIECE_COLORS[type] || COLORS.G, spriteType = type) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (!type) return;
    const cells = pieceCells({ type, rotation: INITIAL_ROTATIONS[type] || 0 });
    const minX = Math.min(...cells.map(([x]) => x));
    const maxX = Math.max(...cells.map(([x]) => x));
    const minY = Math.min(...cells.map(([, y]) => y));
    const maxY = Math.max(...cells.map(([, y]) => y));
    const size = Math.min(20, canvas.width / (maxX - minX + 1), canvas.height / (maxY - minY + 1));
    const offsetX = (canvas.width - (maxX - minX + 1) * size) / 2;
    const offsetY = (canvas.height - (maxY - minY + 1) * size) / 2;
    for (const [x, y] of cells) {
        const sprite = getPieceSprite(spriteType);
        if (sprite) {
            context.drawImage(
                sprite.image,
                sprite.sourceX,
                sprite.sourceY,
                sprite.sourceWidth,
                sprite.sourceHeight,
                offsetX + (x - minX) * size,
                offsetY + (y - minY) * size,
                size,
                size
            );
        } else {
            context.fillStyle = color;
            context.fillRect(offsetX + (x - minX) * size + 1, offsetY + (y - minY) * size + 1, size - 2, size - 2);
        }
    }
}

function renderHold() {
    drawPreview(holdContext, holdCanvas, heldPiece, canHold ? (PIECE_COLORS[heldPiece] || COLORS.G) : COLORS.G,
        canHold ? heldPiece : "G");
}

function renderNext() {
    nextContainer.replaceChildren();
    queue.slice(0, PREVIEW_COUNT).forEach(type => {
        const canvas = document.createElement("canvas");
        canvas.className = "preview";
        canvas.width = 96;
        canvas.height = 72;
        drawPreview(canvas.getContext("2d"), canvas, type);
        nextContainer.appendChild(canvas);
    });
}

function render() {
    renderBoard();
}
