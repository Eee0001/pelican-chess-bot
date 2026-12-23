function addMove (depth, source, target) {
    let index = depth * MAX_MOVES + moveCount[depth] * 2;
    
    moveBuffer[index] = source;
    moveBuffer[index + 1] = target;
    
    moveCount[depth] += 1;
}

function findMoves (depth, turn) {
    
    moveCount[depth] = 0;
    
    for (let i = depth * 64; i < (depth + 1) * 64; i++) {
        
        let color = depthBoards[i] & FLAGS.COLOR;
        let type = depthBoards[i] & FLAGS.TYPE;
        
        let tile = i - depth * 64;
        
        let row = Math.floor(tile / 8) + 1;
        let col = tile % 8 + 1;
        
        if (depthBoards[i] === PIECES.EMPTY) {
            continue;
        }
        
        if (color === FLAGS.BLACK) {
            if (turn !== FLAGS.BLACK) { continue; }
            
            if (type === PIECES.PAWN) {
                if (row === 8) { continue; }
                
                if (col > 1 && (depthBoards[i + 7] & FLAGS.COLOR) === FLAGS.WHITE && depthBoards[i + 7] !== PIECES.EMPTY) { addMove(depth, tile, tile + 7); }
                if (col < 8 && (depthBoards[i + 9] & FLAGS.COLOR) === FLAGS.WHITE && depthBoards[i + 9] !== PIECES.EMPTY) { addMove(depth, tile, tile + 9); }
                
                if (depthBoards[i + 8] !== PIECES.EMPTY) { continue; }
                addMove(depth, tile, tile + 8);
                
                if (row === 2 && depthBoards[i + 16] === PIECES.EMPTY) { addMove(depth, tile, tile + 16); }
            }
            
            if (type === PIECES.KNIGHT) {
                if (col > 2 && row > 1 && ((depthBoards[i - 10] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 10] === PIECES.EMPTY)) { addMove(depth, tile, tile - 10); }
                if (col > 2 && row < 8 && ((depthBoards[i + 6] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 6] === PIECES.EMPTY)) { addMove(depth, tile, tile + 6); }
                
                if (col < 7 && row > 1 && ((depthBoards[i - 6] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 6] === PIECES.EMPTY)) { addMove(depth, tile, tile - 6); }
                if (col < 7 && row < 8 && ((depthBoards[i + 10] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 10] === PIECES.EMPTY)) { addMove(depth, tile, tile + 10); }
                
                if (row > 2 && col > 1 && ((depthBoards[i - 17] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 17] === PIECES.EMPTY)) { addMove(depth, tile, tile - 17); }
                if (row > 2 && col < 8 && ((depthBoards[i - 15] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 15] === PIECES.EMPTY)) { addMove(depth, tile, tile - 15); }
                
                if (row < 7 && col > 1 && ((depthBoards[i + 15] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 15] === PIECES.EMPTY)) { addMove(depth, tile, tile + 15); }
                if (row < 7 && col < 8 && ((depthBoards[i + 17] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 17] === PIECES.EMPTY)) { addMove(depth, tile, tile + 17); }
            }
            
            if (type === PIECES.BISHOP) {
                for (let j = 1; j < Math.min(row, col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j * 9); break; }
                for (let j = 1; j < Math.min(8 - row, 8 - col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j * 9); break; }
                for (let j = 1; j < Math.min(row, 8 - col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j * 7); break; }
                for (let j = 1; j < Math.min(8 - row, col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j * 7); break; }
            }
            
            if (type === PIECES.ROOK) {
                for (let j = 1; j < row && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j * 8); break; }
                for (let j = 1; j < 8 - row && ((depthBoards[i + j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j * 8); break; }
                for (let j = 1; j < col && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j); break; }
                for (let j = 1; j < 8 - col && ((depthBoards[i + j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j); break; }
            }
            
            if (type === PIECES.QUEEN) {
                for (let j = 1; j < Math.min(row, col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j * 9); break; }
                for (let j = 1; j < Math.min(8 - row, 8 - col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j * 9); break; }
                for (let j = 1; j < Math.min(row, 8 - col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j * 7); break; }
                for (let j = 1; j < Math.min(8 - row, col) && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j * 7); break; }
                
                for (let j = 1; j < row && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j * 8); break; }
                for (let j = 1; j < 8 - row && ((depthBoards[i + j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j * 8); break; }
                for (let j = 1; j < col && ((depthBoards[i - j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile - j); break; }
                for (let j = 1; j < 8 - col && ((depthBoards[i + j] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + j] === PIECES.EMPTY); j++) { addMove(depth, tile, tile + j); break; }
            }
            
            if (type === PIECES.KING) {
                if (row > 1 && col > 1 && ((depthBoards[i - 9] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 9] === PIECES.EMPTY)) { addMove(depth, tile, tile - 9); }
                if (row > 1 && col < 8 && ((depthBoards[i - 7] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 7] === PIECES.EMPTY)) { addMove(depth, tile, tile - 7); }
                
                if (row < 8 && col > 1 && ((depthBoards[i + 7] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 7] === PIECES.EMPTY)) { addMove(depth, tile, tile + 7); }
                if (row < 8 && col < 8 && ((depthBoards[i + 9] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 9] === PIECES.EMPTY)) { addMove(depth, tile, tile + 9); }
                
                if (row > 1 && ((depthBoards[i - 8] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 8] === PIECES.EMPTY)) { addMove(depth, tile, tile - 8); }
                if (row < 8 && ((depthBoards[i + 8] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 8] === PIECES.EMPTY)) { addMove(depth, tile, tile + 8); }
                
                if (col > 1 && ((depthBoards[i - 1] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i - 1] === PIECES.EMPTY)) { addMove(depth, tile, tile - 1); }
                if (col < 8 && ((depthBoards[i + 1] & FLAGS.COLOR) === FLAGS.WHITE || depthBoards[i + 1] === PIECES.EMPTY)) { addMove(depth, tile, tile + 1); }
            }
        }
        
        if (color === FLAGS.WHITE) {
            if (turn !== FLAGS.WHITE) {
                continue;
            }
            
            if (type === PIECES.PAWN) {}
            if (type === PIECES.KNIGHT) {}
            if (type === PIECES.BISHOP) {}
            if (type === PIECES.ROOK) {}
            if (type === PIECES.QUEEN) {}  
            if (type === PIECES.KING) {}
        }
        
    }
}
