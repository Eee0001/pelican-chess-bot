// Sets the engine max depth and max moves per position
const MAX_ENGINE_DEPTH = 3;
const MAX_MOVES = 256 * 2;

// Creates the board and move buffers
const depthBoards = new Uint8Array((MAX_ENGINE_DEPTH + 1) * 64);
// (source, target)
const moveBuffer = new Uint8Array(MAX_ENGINE_DEPTH * MAX_MOVES);
const moveCount = new Uint8Array(MAX_ENGINE_DEPTH);

// Copies the board to the buffer and renders it
function loadBoard (board) {
    depthBoards.set(board, 0);
    renderBoard(0);
}

// Resets the board to the starting position
loadBoard(START_POSITION);

