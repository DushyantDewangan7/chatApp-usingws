const fs = require("fs");
const WebSocket = require("ws");

const FILE_PATH = "./files.txt";
const ws = new WebSocket("ws://localhost:5002");

ws.on("open", () => {
    console.log("Connected to server");

    
    fs.watch(FILE_PATH, (eventType) => {
        if (eventType === "change") {
            fs.readFile(FILE_PATH, "utf8", (err, data) => {
                if (err) return console.error(" Error reading file:", err);
                ws.send(data);
                console.log(" Sent file content to server:", data);
            });
        }
    });
});

ws.on("message", (message) => {
message.toString()
});

ws.on("close", () => {
    console.log(" Disconnected from server");
});

ws.on("error", (err) => {
    console.error("WebSocket error:", err.message);
});
