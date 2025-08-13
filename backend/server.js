const express = require("express");
const cors = require("cors");
const fs = require('fs');
const PORT = process.env.PORT || 5000;
const {
  getAllUsersFromDB,
  sendMessageToDB,
  getMessages,
} = require("./controllers/message.controllers.js");
const { connctToDB } = require("./connections/db");
const app = express();
const websocket = require("ws");
const http = require("http");
const {nmwf} = require("./utils/nmwf.js");


app.use(cors());
app.use(express.json());
connctToDB();
const server = http.createServer(app);

// app.use("/", messageRoutes);
app.use("/", require("./routes/message.route.js"));
const connectedUsers = new Map(); 

const wss = new websocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("Client connected");

  ws.on("message", async (message) => {
    try {
      const data = JSON.parse(message);

      if (data.type === "identify") {
        if (data.userId) {
            currentUserId = data.userId;
          connectedUsers.set(data.userId, ws);
          console.log(`User ${data.userId} connected`);
        }
        return;
      }
        //use else if error occurs
        
      if (data.type === "getUsers") {
        const users = await getAllUsersFromDB();
        ws.send(JSON.stringify({ type: "usersList", users }));
        return;
      } 
       if (data.type === "sendMessage") {
        // const savedMessage = await sendMessageToDB(data);
        // console.log(savedMessage);
        // wss.clients.forEach((client) => {
        //   if (client.readyState === websocket.OPEN) {
        //     client.send(JSON.stringify({ type: "newMessage", message: savedMessage }));
        //   }
        // }) if not works undo this line
        const savedMessage = await sendMessageToDB(data);
        // console.log("saved message",savedMessage);

        const senderWs = connectedUsers.get(data.senderId);
        const receiverWs = connectedUsers.get(data.receiverId);

        const messagePayload = JSON.stringify({
          type: "newMessage",
          message: savedMessage,
        });

        const dkd = nmwf(savedMessage.content);
        // console.log("dkd",dkd);
        // console.log(messagePayload);
            // yaha problem aa sakti hai
        if (data.senderId === data.receiverId) {
          if (senderWs && senderWs.readyState === websocket.OPEN) {
            senderWs.send(messagePayload);
          }
        } else {
          if (senderWs && senderWs.readyState === websocket.OPEN) {
            senderWs.send(messagePayload);
          }
          if (receiverWs && receiverWs.readyState === websocket.OPEN) {
            receiverWs.send(messagePayload);
          }
        }
        return;
      } 

        if (data.type === "getMessages") {
        const messages = await getMessages(data.senderId, data.receiverId);
        ws.send(JSON.stringify({ type: "messagesList", messages }));
      }
    } catch (err) {
      console.error("Invalid WS message:", err);
    }
  });

  ws.on("close", () => {console.log("Client disconnected")
    //remove this if not work
    if(currentUserId){
      connectedUsers.delete(currentUserId);
      console.log(`User ${currentUserId} disconnected`);
    }
  });
});

server.listen(PORT, () => console.log(`Listening on port ${PORT}`));
