////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////

const PIECES = Object.freeze({
    EMPTY: 0b0000, PAWN: 0b0001, KNIGHT: 0b0010, BISHOP: 0b0011, ROOK: 0b0100, QUEEN: 0b0101, KING: 0b0110
});

const FLAGS = Object.freeze({
    TYPE: 0b0111, COLOR: 0b1000, WHITE: 0b0000, BLACK: 0b1000
});

const NAMES = (()=>{
    const names = {};

    for (let [name, piece] of Object.entries(PIECES)) {
        let lower = name.toLowerCase();

        if (piece === PIECES.EMPTY) {
            names[piece] = lower;
            continue;
        }

        names[piece | FLAGS.WHITE] = `white-${lower}`;
        names[piece | FLAGS.BLACK] = `black-${lower}`;
    }

    return Object.freeze(names);
})();

////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////

const MAX_ENGINE_DEPTH = 3;
const MAX_MOVES = 256 * 2;

const boardBuffer = new Uint8Array((MAX_ENGINE_DEPTH + 1) * 64);

const moveBuffer = new Uint8Array(MAX_ENGINE_DEPTH * MAX_MOVES);
const moveCount = new Uint8Array(MAX_ENGINE_DEPTH);

////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////

function getBoard (depth) {
    return boardBuffer.subarray(depth * 64, (depth + 1) * 64);
}

function setBoard (depth, board) {
    boardBuffer.set(board, depth * 64);
}

function copyBoard (source, target) {
    return setBoard(target, getBoard(source));
}

////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////

function addMove (depth, source, target) {
    let index = depth * MAX_MOVES + 2 * moveCount[depth];
    
    moveBuffer[index] = source;
    moveBuffer[index + 1] = target;
    
    moveCount[depth] += 1;
}

////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////

function findMoves (depth, turn) {
    
    moveCount[depth] = 0;
    
    for (let i = depth * 64; i < (depth + 1) * 64; i++) {
    
        let piece = boardBuffer[i];
        
        let tile = i - depth * 64;
        let row = Math.floor(tile / 8);
        let col = tile % 8;
        
        let type = piece & FLAGS.TYPE;
        let color = piece & FLAGS.COLOR;
        
        if (piece === PIECES.EMPTY || turn === color) {
            continue;
        }
        
        if (type === PIECES.PAWN && color === FLAGS.BLACK) {
            if (row === 7) { continue; }
            if (col > 0 && (boardBuffer[i + 7] & FLAGS.COLOR) === FLAGS.WHITE && boardBuffer[i + 7] !== PIECES.EMPTY) { addMove(depth, tile, tile + 7); }
            if (col < 7 && (boardBuffer[i + 9] & FLAGS.COLOR) === FLAGS.WHITE && boardBuffer[i + 9] !== PIECES.EMPTY) { addMove(depth, tile, tile + 9); }
            if (boardBuffer[i + 8] !== PIECES.EMPTY) { continue; }
            addMove(depth, tile, tile + 8);
            if (row === 1 && boardBuffer[i + 16] === PIECES.EMPTY) { addMove(depth, tile, tile + 16); }
        }
        
        if (type === PIECES.PAWN && color === FLAGS.WHITE) {
            if (row === 0) { continue; }
            if (col > 0 && (boardBuffer[i - 9] & FLAGS.COLOR) === FLAGS.BLACK && boardBuffer[i - 9] !== PIECES.EMPTY) { addMove(depth, tile, tile - 9); }
            if (col < 7 && (boardBuffer[i - 7] & FLAGS.COLOR) === FLAGS.BLACK && boardBuffer[i - 7] !== PIECES.EMPTY) { addMove(depth, tile, tile - 7); }
            if (boardBuffer[i - 8] !== PIECES.EMPTY) { continue; }
            addMove(depth, tile, tile - 8);
            if (row === 6 && boardBuffer[i - 16] === PIECES.EMPTY) { addMove(depth, tile, tile - 16); }
        }
        
        if (type === PIECES.KNIGHT) {
            if (col > 1 && row > 0 && ((boardBuffer[i - 10] & FLAGS.COLOR) !== color || boardBuffer[i - 10] === PIECES.EMPTY)) { addMove(depth, tile, tile - 10); }
            if (col > 1 && row < 7 && ((boardBuffer[i + 6] & FLAGS.COLOR) !== color || boardBuffer[i + 6] === PIECES.EMPTY)) { addMove(depth, tile, tile + 6); }
            
            if (col < 6 && row > 0 && ((boardBuffer[i - 6] & FLAGS.COLOR) !== color || boardBuffer[i - 6] === PIECES.EMPTY)) { addMove(depth, tile, tile - 6); }
            if (col < 6 && row < 7 && ((boardBuffer[i + 10] & FLAGS.COLOR) !== color || boardBuffer[i + 10] === PIECES.EMPTY)) { addMove(depth, tile, tile + 10); }
            
            if (row > 1 && col > 0 && ((boardBuffer[i - 17] & FLAGS.COLOR) !== color || boardBuffer[i - 17] === PIECES.EMPTY)) { addMove(depth, tile, tile - 17); }
            if (row > 1 && col < 7 && ((boardBuffer[i - 15] & FLAGS.COLOR) !== color || boardBuffer[i - 15] === PIECES.EMPTY)) { addMove(depth, tile, tile - 15); }
            
            if (row < 6 && col > 0 && ((boardBuffer[i + 15] & FLAGS.COLOR) !== color || boardBuffer[i + 15] === PIECES.EMPTY)) { addMove(depth, tile, tile + 15); }
            if (row < 6 && col < 7 && ((boardBuffer[i + 17] & FLAGS.COLOR) !== color || boardBuffer[i + 17] === PIECES.EMPTY)) { addMove(depth, tile, tile + 17); }
        }
        
        if (type === PIECES.BISHOP) {
        
        }
        
        if (type === PIECES.ROOK) {
        
        }
        
        if (type === PIECES.QUEEN) {
        
        }
        
        if (type === PIECES.KING) {
            if (row > 0 && col > 0 && ((boardBuffer[i - 9] & FLAGS.COLOR) !== color || boardBuffer[i - 9] === PIECES.EMPTY)) { addMove(depth, tile, tile - 9); }
            if (row > 0 && col < 7 && ((boardBuffer[i - 7] & FLAGS.COLOR) !== color || boardBuffer[i - 7] === PIECES.EMPTY)) { addMove(depth, tile, tile - 7); }
            
            if (row < 7 && col > 0 && ((boardBuffer[i + 7] & FLAGS.COLOR) !== color || boardBuffer[i + 7] === PIECES.EMPTY)) { addMove(depth, tile, tile + 7); }
            if (row < 7 && col < 7 && ((boardBuffer[i + 9] & FLAGS.COLOR) !== color || boardBuffer[i + 9] === PIECES.EMPTY)) { addMove(depth, tile, tile + 9); }
            
            if (row > 0 && ((boardBuffer[i - 8] & FLAGS.COLOR) !== color || boardBuffer[i - 8] === PIECES.EMPTY)) { addMove(depth, tile, tile - 8); }
            if (row < 7 && ((boardBuffer[i + 8] & FLAGS.COLOR) !== color || boardBuffer[i + 8] === PIECES.EMPTY)) { addMove(depth, tile, tile + 8); }
            
            if (col > 0 && ((boardBuffer[i - 1] & FLAGS.COLOR) !== color || boardBuffer[i - 1] === PIECES.EMPTY)) { addMove(depth, tile, tile - 1); }
            if (col < 7 && ((boardBuffer[i + 1] & FLAGS.COLOR) !== color || boardBuffer[i + 1] === PIECES.EMPTY)) { addMove(depth, tile, tile + 1); }
        }
    
    }
    
}

////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////

const chessboard = document.getElementById("chessboard");

function createBoard () {
    for (let i = 0; i < 64; i++) {
        let tile = document.createElement("div");

        tile.setAttribute("data-index", i);

        tile.setAttribute("data-piece", NAMES[PIECES.EMPTY]);

        tile.classList.add("tile");

        chessboard.appendChild(tile);
    }
}

function renderBoard () {
    for (let i = 0; i < 64; i++) {
        chessboard.children[i].dataset.piece = NAMES[boardBuffer[i]];
    }
}

let selected = null;

chessboard.onpointerdown = function (e) {
    if (e.target.dataset.piece !== NAMES[PIECES.EMPTY]) {
        selected = e.target;
    
        ghost.dataset.piece = selected.dataset.piece;
    
        selected.dataset.piece = NAMES[PIECES.EMPTY];
    }
};

chessboard.onpointerup = function (e) {
    if (selected) {
        ghost.dataset.piece = NAMES[PIECES.EMPTY];
        
        let source = selected.dataset.index;
        let target = e.target.dataset.index;
        
        boardBuffer[target] = boardBuffer[source];
        boardBuffer[source] = PIECES.EMPTY;
        
        renderBoard();
        
        selected = null;
    }
};

let ghost = document.createElement("div");

ghost.id = "ghost";

ghost.setAttribute("data-piece", NAMES[PIECES.EMPTY]);

ghost.classList.add("tile");

document.body.appendChild(ghost);

chessboard.onpointermove = function (e) {
    ghost.style.translate = `${e.clientX}px ${e.clientY}px`;
};

////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////

createBoard();

setBoard(0, [12,11,10,13,14,10,11,12,9,9,9,9,9,9,9,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,4,3,2,5,6,2,3,4]);

renderBoard();

////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////
