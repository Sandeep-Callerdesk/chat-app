const { io } = require("socket.io-client");

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("✅ Connected:", socket.id);

  socket.emit("send_message", {
    message: "Testing websocket",
  });
});

socket.on("receive_message", (data) => {
  console.log("📩 Message:", data);
});

socket.on("disconnect", () => {
  console.log("❌ Disconnected");
});