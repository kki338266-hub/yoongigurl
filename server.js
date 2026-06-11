const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let scores = {};

io.on("connection", (socket) => {
  scores[socket.id] = 0;

  console.log("User connected:", socket.id);

  socket.on("answer", (correct) => {
    if (correct) {
      scores[socket.id] += 1;
    }

    io.emit("update", scores);
  });

  socket.on("disconnect", () => {
    delete scores[socket.id];
    io.emit("update", scores);
  });
});

server.listen(process.env.PORT || 3000, () => {
  console.log("ARMYRANG running...");
});