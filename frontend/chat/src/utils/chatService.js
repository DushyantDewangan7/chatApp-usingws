import events from "../utils/events.js";

export default class ChatService {
  constructor(socket, currentUserId) {
    this.socket = socket;
    this.currentUserId = currentUserId;
    this.selectedUser = null;

    this.socket.on(events.MESSAGE, (data) => this.handleIncoming(data));
  }

  handleIncoming(data) {
    if (data.type === "usersList") {
      const filteredUsers = (data.users || []).filter(
        (user) => user._id !== this.currentUserId
      );
      this.socket.emit(events.USERS_LIST, filteredUsers);
    }

    else if (data.type === "messagesList") {
      const allMessages = data.messages?.length
        ? data.messages.sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
          )
        : [];
      this.socket.emit(events.MESSAGES_LIST, allMessages);
    }

    else if (data.type === "newMessage") {
      const msg = data.message;
      console.log(msg);
      const isInCurrentChat =
        (msg.senderId === this.selectedUser?._id &&
          msg.receiverId === this.currentUserId) ||
        (msg.senderId === this.currentUserId &&
          msg.receiverId === this.selectedUser?._id);

      if (isInCurrentChat) {
        this.socket.emit(events.NEW_MESSAGE, msg);
      }
    }
  }

  identifyAndFetchUsers() {
    this.socket.send({ type: "identify", userId: this.currentUserId });
    this.socket.send({ type: "getUsers" });
  }

  selectUser(user) {
    this.selectedUser = user;
    this.socket.send({
      type: "getMessages",
      senderId: this.currentUserId,
      receiverId: user._id,
    });
  }

  sendMessage(receiverId, content) {
    this.socket.send({
      type: "sendMessage",
      senderId: this.currentUserId,
      receiverId,
      content,
    });
  }
}
