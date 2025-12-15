const { createServer } = require("http");
const { Server } = require("socket.io");
const app = require("./src/app");
const main = require("./services/ai.service");

const httpServer = createServer(app);
const io = new Server(httpServer);

const chartHistory = []

io.on("connection", (socket) => {
  console.log("Client Connented");

  socket.on("disconnect", () => {
    console.log("Client Disconnected");
  });



  socket.on("message", async (data) => {
    console.log("Ai message received:", data);

    chartHistory.push({
      role: "user",
      parts: [{ text: data}]
    } )



    const response = await main(chartHistory);

    chartHistory.push({
      role: "model",
      parts: [{text: response}]
    })

    socket.emit("ai", response);
  });
});

httpServer.listen(3000, () => {
  console.log("Server is started on port 3000");
});
