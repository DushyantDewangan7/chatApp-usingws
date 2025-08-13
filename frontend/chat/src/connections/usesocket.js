import EventEmitter from "../utils/EventEmitter";
import events from "../utils/events";

class usesocket extends EventEmitter {
  constructor(currentUserId) {
    super();
    this.ws = null;
    this.currentUserId = currentUserId;
    this.selectedUser = null;
    this.connect();
  }

  connect() {
    this.ws = new WebSocket("ws://localhost:5000");
    
    this.ws.onopen = () => {
      console.log("Connected to WebSocket");
      this.send({ type: "identify", userId: this.currentUserId });
      this.send({ type: "getUsers" });
    };

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.emit(events.MESSAGE, data);

      // if (data.type === "usersList") {
      //   const filteredUsers = (data.users || []).filter(
      //     (user) => user._id !== this.currentUserId
      //   );
      //   this.emit(events.USERS_LIST, filteredUsers);
      // }

      // else if (data.type === "messagesList") {
      //   let allMessages = data.messages?.length
      //     ? data.messages.sort((a, b) =>
      //         new Date(a.createdAt) - new Date(b.createdAt)
      //       )
      //     : [];
      //   this.emit(events.MESSAGES_LIST, allMessages);
      // }

      // else if (data.type === "newMessage") {
      //   const msg = data.message;
      //   const isInCurrentChat =
      //     (msg.senderId === this.selectedUser?._id &&
      //       msg.receiverId === this.currentUserId) ||
      //     (msg.senderId === this.currentUserId &&
      //       msg.receiverId === this.selectedUser?._id);

      //   if (isInCurrentChat) {
      //     this.emit(events.NEW_MESSAGE, msg);
      //   }
      // }
    };

    this.ws.onclose = () => {
      console.log("WebSocket disconnected");
      this.emit("disconnected");
    };

  }
  disconnect() {
  if (this.ws && this.ws.readyState === WebSocket.OPEN) {
    this.ws.close();
  }
  this.ws = null;
}

  send(data) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.log("WebSocket not connected");
    }
  }

  // selectUser(user) {
  //   this.selectedUser = user;
  //   this.send({
  //     type: "getMessages",
  //     senderId: this.currentUserId,
  //     receiverId: user._id
  //   });
  // }

  // sendMessage(senderId,receiverId, content) {
  //   this.send({
  //     type: "sendMessage",
  //     senderId: this.currentUserId,
  //     receiverId,
  //     content
  //   });
  // }
}

export default usesocket;
