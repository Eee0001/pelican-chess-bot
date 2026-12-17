function addMove (depth, source, target) {
    let index = depth * MAX_MOVES + moveCount[depth] * 2;
    
    moveBuffer[index] = source;
    moveBuffer[index + 1] = target;
    
    moveCount[depth] += 1;
}

function findMoves (depth, turn) {
    
    moveCount[depth] = 0;
    
    for (let i = index * 64; i < (index + 1) * 64; i++) {
        
        let color = depthBoards[i] & FLAGS.COLOR;
        let type = depthBoards[i] & FLAGS.TYPE;
        
        let tile = i - index;
        
        let row = Math.ceil(tile / 8);
        let column = tile % 8 + 1;
        
        if (depthBoards[i] === PIECES.EMPTY) {
            continue;
        }
        
        if (color === FLAGS.BLACK) {
            if (turn !== FLAGS.BLACK) {
                continue;
            }
            
            if (type === PIECES.PAWN) {}
            if (type === PIECES.KNIGHT) {}
            if (type === PIECES.BISHOP) {}
            if (type === PIECES.ROOK) {}
            if (type === PIECES.QUEEN) {}  
            if (type === PIECES.KING) {}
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
