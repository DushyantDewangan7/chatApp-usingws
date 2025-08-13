import React, { useState, useEffect, useRef } from "react";
import  "bootstrap/dist/css/bootstrap.min.css";
import usesocket from "../connections/usesocket.js";
import ChatService from "../utils/chatService.js";

export default function Chat({ currentUserId }) {
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  

  const wsRef = useRef(null);

  useEffect(() => {
    const socket = new usesocket(currentUserId);
    const chatService = new ChatService(socket, currentUserId);
    
    
    socket.connect();
    chatService.identifyAndFetchUsers();
    
    socket.on("usersList", (users) => {
      setAllUsers(users);
    });
    
    socket.on("messagesList", (messages) => {
      setMessages(messages);
    });
    
    socket.on("newMessage", (msg) => {
      setMessages((prevMessages) => [...prevMessages, msg]);
    });

    socket.on("disconnected", () => {
      console.log("Disconnected from WebSocket");
    });
    
    wsRef.current = { socket, chatService };
    return () => {
      // if(wsRef.current?.ws && wsRef.current.ws.readyState === WebSocket.OPEN){
      //   wsRef.current.ws.close();
      // }
        socket.disconnect();
      // socket.ws.close();

    };
  },[currentUserId]);

  // useEffect(() => {
  //   const socket = new WebSocket("ws://localhost:5001");
  //   socket.onmessage = (e) => {
  //     console.log("reading file data",e.data);
  //   }

  // });
  

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setMessages([]);
    wsRef.current.chatService.selectUser(user);

  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    const msgData = {
      type: "sendMessage",
      senderId: currentUserId,
      receiverId: selectedUser._id,
      content: newMessage,
    };

    // wsRef.current?.sendMessage(currentUserId,selectedUser._id,newMessage);
    wsRef.current.chatService.sendMessage(selectedUser._id, newMessage);
    setNewMessage("");
  };

  return (
    <div className="d-flex vh-100">
      <div className="bg-white border-end p-3" style={{ width: "250px" }}>
        <h5 className="mb-3">Users</h5>
        {allUsers.length === 0 ? (
          <p className="text-muted">No other users</p>
        ) : (
          allUsers.map((user) => (
            <div
              key={user._id}
              className={`p-2 mb-2 rounded ${
                selectedUser?._id === user._id
                  ? "bg-primary text-white"
                  : "bg-light"
              }`}
              onClick={() => {
                handleUserSelect(user);
              }}
              style={{ cursor: "pointer" }}
            >
              {user.username}
            </div>
          ))
        )}
      </div>
      <div className="flex-grow-1 d-flex flex-column">
        {selectedUser ? (
          <>
            <div className="bg-primary text-white p-3">
              <h5>Chat with {selectedUser.username}</h5>
            </div>

            <div
              className="flex-grow-1 overflow-auto p-3"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              {messages.length === 0 ? (
                <p className="text-muted text-center">No messages yet.</p>
              ) : (
                messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`d-flex mb-3 ${
                      msg.senderId === currentUserId
                        ? "justify-content-end"
                        : "justify-content-start"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-3 shadow-sm ${
                        msg.senderId === currentUserId
                          ? "bg-primary text-white"
                          : "bg-white text-dark border"
                      }`}
                      style={{ maxWidth: "70%" }}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={sendMessage}
              className="d-flex p-3 bg-white border-top"
            >
              <input
                type="text"
                className="form-control me-2"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                autoComplete="off"
              />
              <button type="submit" className="btn btn-primary">
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="flex-grow-1 d-flex align-items-center justify-content-center text-muted">
            Select a user to start chatting
          </div>
        )}
      </div>
    </div>
  );
}
