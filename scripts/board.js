//--------------------------------------------------------------------------------
// CLASS
//--------------------------------------------------------------------------------

class Board {
  constructor () {
    this.container = document.createElement("main");
    
    this.container.classList.add("chessboard");
    
    document.body.appendChild(this.container);
    
    this.tiles = [];
    
    for (let i = 0; i < 64; i++) {
      let tile = document.createElement("div");
      
      tile.setAttribute("data-index", i);
      tile.setAttribute("data-piece", PIECES.EMPTY);
      
      tile.classList.add("tile");
      
      this.tiles.push(tile);
      this.container.appendChild(tile);
    }
    
    this.ghost = document.createElement("div");
    
    this.ghost.setAttribute("data-piece", PIECES.EMPT);
    
    this.ghost.classList.add("ghost");
    
    document.body.appendChild(this.ghost);
    
    this.container.onpointermove = this.pointerMove.bind(this);
    
    this.selected = null;
    
    this.container.onpointerup = this.pointerUp.bind(this);
    this.container.onpointerdown = this.pointerDown.bind(this);
  }
  
  renderBoard (board) {
    for (let i = 0; i < 64; i++) {
      this.tiles[i].setAttribute("data-piece", board[i]);
    }
  }
  
  pointerUp (e) {
    if (!this.selected) { return; }
    
    let piece = this.ghost.dataset.piece;

    this.selected.dataset.piece = PIECES.EMPTY;

    e.target.dataset.piece = piece;

    this.ghost.dataset.piece = PIECES.EMPTY;

    this.selected = null;
  }
  
  pointerDown (e) {
    if (Number(e.target.dataset.piece) === PIECES.EMPTY) { return; }
    
    this.selected = e.target;

    this.ghost.dataset.piece = this.selected.dataset.piece;

    this.selected.dataset.piece = PIECES.EMPTY;
  }
  
  pointerMove (e) {
    this.ghost.style.translate = `${e.clientX}px ${e.clientY}px`;
  }
}

//--------------------------------------------------------------------------------
