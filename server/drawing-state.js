class DrawingState {
  constructor() {
    this.history = [];    // done strokes
    this.redoStack = [];  // undone strokes
  }

  addStroke(stroke) {
    this.history.push(stroke);
    this.redoStack = [];
  }

  undo() {
    if (this.history.length === 0) return;
    this.redoStack.push(this.history.pop());
  }

  redo() {
    if (this.redoStack.length === 0) return;
    this.history.push(this.redoStack.pop());
  }
}

module.exports = DrawingState;
