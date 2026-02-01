const socket = io();

function joinRoom() {
  socket.emit("join-room", "default-room");
}
