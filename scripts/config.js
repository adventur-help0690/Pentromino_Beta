// =================================================================================
// 1. CONFIGURATION
// =================================================================================

const COLS = 13;
const VISIBLE_ROWS = 26;
const HIDDEN_ROWS = 20;
const ROWS = VISIBLE_ROWS + HIDDEN_ROWS;
const CELL_SIZE = 30;
const FRAME_MS = 1000 / 60;
const LOCK_DELAY_MS = 500;
const MAX_LOCK_RESETS = 15;
const PREVIEW_COUNT = 4;
// Handlings
const ARR_FRAMES = 0.6;
const DAS_FRAMES = 8;
const SDF_MULTIPLIER = 50;

const DECAY_DURATION_MS = 3000; // For fading effects of action text and perfect clear text.
const COUNTDOWN_SECONDS = 3;

const COLORS = {
    CYAN: "#35c9d0",
    BLUE: "#4b68e8",
    ORNGE: "#f39a38",
    YELOW: "#f2d13d",
    GREEN: "#58c85b",
    PRPLE: "#ad62d5",
    RED: "#e65353",
    G: "#808080" // Garbage
};

const PIECE_COLORS = {
    B: COLORS["YELOW"],
    F: COLORS["PRPLE"],
    H: COLORS["YELOW"],
    I: COLORS["CYAN"],
    J: COLORS["BLUE"],
    K: COLORS["GREEN"],
    L: COLORS["ORNGE"],
    N: COLORS["BLUE"],
    P: COLORS["ORNGE"],
    R: COLORS["CYAN"],
    S: COLORS["GREEN"],
    T: COLORS["PRPLE"],
    U: COLORS["RED"],
    V: COLORS["BLUE"],
    W: COLORS["PRPLE"],
    X: COLORS["YELOW"],
    Y: COLORS["ORNGE"],
    Z: COLORS["RED"]
}

// Certain pieces that have their name in Tetros. When in Pentos, usually have 5 in it's name
const PIECES = {
    B: [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2]],
    F: [[0, 1], [1, 1], [1, 2], [2, 0], [2, 1]],
    H: [[1, 2], [1, 3], [2, 0], [2, 1], [2, 2]],
    I: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]],  // I5
    J: [[1, 0], [2, 0], [2, 1], [2, 2], [2, 3]],  // J5
    K: [[0, 1], [1, 0], [1, 1], [2, 1], [2, 2]],
    L: [[1, 3], [2, 0], [2, 1], [2, 2], [2, 3]],  // L5
    N: [[1, 0], [1, 1], [2, 1], [2, 2], [2, 3]],
    P: [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2]],
    R: [[1, 1], [2, 0], [2, 1], [2, 2], [2, 3]],
    S: [[0, 1], [0, 2], [1, 1], [2, 0], [2, 1]],  // S5
    T: [[0, 1], [1, 1], [2, 0], [2, 1], [2, 2]],  // T5
    U: [[0, 0], [0, 2], [1, 0], [1, 1], [1, 2]],
    V: [[0, 2], [1, 2], [2, 0], [2, 1], [2, 2]],
    W: [[0, 2], [1, 1], [1, 2], [2, 0], [2, 1]],
    X: [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]],
    Y: [[1, 2], [2, 0], [2, 1], [2, 2], [2, 3]],
    Z: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2]]   // Z5
};

const PIECE_ROTATION_CENTERS = {
    H: 1.5,
    J: 1.5,
    L: 1.5,
    N: 1.5,
    R: 1.5,
    Y: 1.5,
    I: 2
};

const INITIAL_ROTATIONS = {
    B: 1,
    H: 1,
    I: 1,
    J: 1,
    L: 1,
    N: 1,
    P: 1,
    R: 1,
    U: 1,
    Y: 1
};

const GRAVITY_FRAMES = [60, 48, 38, 30, 24, 19, 15, 12, 9, 7, 5, 4, 3, 2, 1];

// SRS kick offsets use positive Y upward; convert to canvas coordinates on use.
const OTHER_KICKS = {
    "0>1": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
    "1>0": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
    "1>2": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
    "2>1": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
    "2>3": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
    "3>2": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
    "3>0": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
    "0>3": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]]
};

const I_KICKS = {
    "0>1": [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
    "1>0": [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
    "1>2": [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]],
    "2>1": [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
    "2>3": [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
    "3>2": [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
    "3>0": [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
    "0>3": [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]]
};

const ROTATION_180_KICKS = {
    "0>2": [[0, 0], [0, 1], [1, 1], [-1, 1], [1, 0], [-1, 0]],
    "2>0": [[0, 0], [0, -1], [-1, -1], [1, -1], [-1, 0], [1, 0]],
    "1>3": [[0, 0], [1, 0], [1, 2], [1, 1], [0, 2], [0, 1]],
    "3>1": [[0, 0], [-1, 0], [-1, 2], [-1, 1], [0, 2], [0, 1]]
};


const testing = false;
const testBoard = Array.from({ length: VISIBLE_ROWS }, () => "0000000000000");
testBoard[VISIBLE_ROWS - 8] = "0VV0000000000";
testBoard[VISIBLE_ROWS - 7] = "000V000000000";
testBoard[VISIBLE_ROWS - 6] = "GGGGGG0GGJ0JG";
testBoard[VISIBLE_ROWS - 5] = "GGGGGG0GGJ00J";
testBoard[VISIBLE_ROWS - 4] = "GGGGII0IIJ0JG";
testBoard[VISIBLE_ROWS - 3] = "GGGI00000IJGG";
testBoard[VISIBLE_ROWS - 2] = "GGGGII0IIGGGG";
testBoard[VISIBLE_ROWS - 1] = "GGGGGG0GGGGGG";
const testBag = ["I", "I", "V", "J"];