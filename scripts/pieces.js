// Creates the piece data ids
const PIECES = Object.freeze({
    EMPTY: 0b0000, PAWN: 0b0001, KNIGHT: 0b0010, BISHOP: 0b0011, ROOK: 0b0100, QUEEN: 0b0101, KING: 0b0110
});

// Creates the flag data ids
const FLAGS = Object.freeze({
    TYPE: 0b0111, COLOR: 0b1000, WHITE: 0b0000, BLACK: 0b1000
});

// Creates the starting board
const START_POSITION = new Uint8Array ([
    12, 11, 10, 13, 14, 10, 11, 12,
    9 , 9 , 9 , 9 , 9 , 9 , 9 , 9 ,
    0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ,
    0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ,
    0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ,
    0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ,
    1 , 1 , 1 , 1 , 1 , 1 , 1 , 1 ,
    4 , 3 , 2 , 5 , 6 , 2 , 3 , 4
]);

// Generates the piece values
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
