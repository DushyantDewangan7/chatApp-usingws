const {connctToDB} = require('../connections/db.js');
const {ObjectId} = require('mongodb');
// const {insertMessage, fetchMessages, existingUser, insertUser, loginUser, getUsers} = require('../collections/query.js');


// async function getMessages(req,res){
//     const db = await connctToDB();
//     const messages = await fetchMessages(req.params.senderId, req.params.receiverId);
//     res.send(messages);
// }

// async function sendMessage(req,res){
//     const db = await connctToDB();
//     const message = await insertMessage(req.body);
//     res.send(message);
// }

// async function getAllUsers(req,res){
//     const db = await connctToDB();
//     const users = await getUsers();
//     res.send(users);
// }


// module.exports = {
//     getMessages,
//     sendMessage,
//     getAllUsers
// }

const {getUsers, insertMessage, fetchMessages, existingUser, insertUser, loginUser} = require('../collections/query.js');
async function getAllUsersFromDB() {
    return await getUsers();
}
// if not work rewrite the code

// async function sendMessageToDB(data) {
//     const message = {
//         senderId: data.senderId,
//         receiverId: data.receiverId,
//         content: data.content,
//         createdAt: new Date(),
//     };
//     console.log(message);
//     await insertMessage(message);
//     return message;
// }
async function sendMessageToDB(data) {
  const message = {
    senderId: data.senderId,
    receiverId: data.receiverId,
    content: data.content,
    createdAt: new Date(),
  };

//   const result = await insertMessage(message);

//   // Return with string IDs for frontend
//   return {
//     ...message,
//     senderId: data.senderId,
//     receiverId: data.receiverId,
//   };
const result = await insertMessage(message); // returns { acknowledged: true, insertedId }
console.log("db send message",result);

  
  const db = await connctToDB();
  const insertedMessage = await db.collection("messages").findOne({ _id: result.insertedId });

  // Convert ObjectIds to strings for frontend
  return {
    ...insertedMessage,
    senderId: insertedMessage.senderId.toString(),
    receiverId: insertedMessage.receiverId.toString(),
    _id: insertedMessage._id.toString()
  };
}

async function getMessages(senderId, receiverId) {
    return await fetchMessages(senderId, receiverId);
}

module.exports = {
    getAllUsersFromDB,
    sendMessageToDB,
    getMessages
}