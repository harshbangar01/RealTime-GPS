const express = require("express");
const app = express();
const path = require("path");
const http = require("http");
const socketio = require("socket.io");

const server = http.createServer(app);
const io = socketio(server);

// Set EJS as view engine
app.set("view engine", "ejs");

// Serve static files (public/css, public/js, etc.)
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", function (socket) {
  console.log("A user connected");

  // Receive location from client
  socket.on("sendLocation", function (data) {
    console.log("Location received:", data);

    // Send to all clients
    io.emit("receiveLocation", data);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

// Route for index.ejs
app.get("/", function (req, res) {
  res.render("index");
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
