joinRoom();

undo.onclick = () => socket.emit("undo");
redo.onclick = () => socket.emit("redo");
