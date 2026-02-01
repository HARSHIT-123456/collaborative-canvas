const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { getRoom } = require("./rooms");

const app = express();
const server = http.createServer(app);
const io = new Server(server);


app.use(express.static("client"));

io.on("connection", (socket) => {

  socket.on("join-room", (roomId) => {
    const room = getRoom(roomId);
    socket.join(roomId);

    // Send full canvas state to new user
    socket.emit("state-sync", room.state.history);

    socket.on("draw-progress", (data) => {
      socket.to(roomId).emit("draw-progress", data);
    });

    socket.on("draw-end", (stroke) => {
      room.state.addStroke(stroke);
      io.to(roomId).emit("draw-end", stroke);
    });

    socket.on("undo", () => {
      room.state.undo();
      io.to(roomId).emit("state-sync", room.state.history);
    });

    socket.on("redo", () => {
      room.state.redo();
      io.to(roomId).emit("state-sync", room.state.history);
    });

    socket.on("cursor", (cursor) => {
      socket.to(roomId).emit("cursor", cursor);
    });
  });
});

server.listen(3000, () =>
  console.log("✅ Server running at http://localhost:3000")
);
