const WebSocket = require("ws");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 5002;
const wss = new WebSocket.Server({ port: PORT });

const filePath = path.join(__dirname, "./files.txt");


let lastFileSize = 0;

let clients = [];
function sendFullFile(ws) {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) return console.error(err);
    if (data.trim()) {
      ws.send(data);
    }
  });
}

wss.on("connection", (ws) => {
  console.log("Client connected");
  clients.push(ws);
  sendFullFile(ws);

  ws.on("close", () => {
    console.log("Client disconnected");
    clients = clients.filter((client) => client !== ws);
  });
});

fs.watch(filePath, (eventType) => {
  if (eventType === "change") {
    fs.stat(filePath, (err, stats) => {
      if (err) return console.error(err);

      if (stats.size > lastFileSize) {
        const stream = fs.createReadStream(filePath, {
          start: lastFileSize,
          end: stats.size
        });

        let newData = "";
        stream.on("data", (chunk) => {
          newData += chunk;
        });

        stream.on("end", () => {
          lastFileSize = stats.size;
          if (newData.trim()) {
            clients.forEach((client) => {
              if (client.readyState === WebSocket.OPEN) {
                client.send(newData);
              }
            });
          }
        });
      } else {
        lastFileSize = stats.size;
      }
    });
  }
});
fs.stat(filePath, (err, stats) => {
  if (!err) {
    lastFileSize = stats.size;
  }
});

console.log(`WebSocket server listening on port ${PORT}`);
