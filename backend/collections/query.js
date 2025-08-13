const { connctToDB } = require('../connections/db.js');
const { ObjectId } = require('mongodb');

async function connectToDatabase() {
    const db = await connctToDB();
    return db;
}
async function insertMessage(messageData) {
  const db = await connectToDatabase();
  const messagesCollection = db.collection("messages");
  return await messagesCollection.insertOne(messageData);
}

async function fetchMessages(senderId, receiverId) {
  const db = await connectToDatabase();
  const messagesCollection = db.collection("messages");
  const messages = await messagesCollection
    .find({
      $or: [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId },
      ],
    })
    .sort({ createdAt: -1 })
    .toArray();
  console.log("Fetched Messages:", messages);
  return messages;
}


async function existingUser(username) {
  const db = await connectToDatabase();
  const usersCollection = db.collection("users");
  return await usersCollection.findOne({ username });
}

async function insertUser(user) {
  const db = await connectToDatabase();
  const usersCollection = db.collection("users");
  return await usersCollection.insertOne(user);
}

async function loginUser(username, password) {
  const db = await connectToDatabase();
  const usersCollection = db.collection("users");
  return await usersCollection.findOne({ username, password }, { projection: { password: 0 } });
}

async function getUsers() {
  const db = await connectToDatabase();
  const usersCollection = db.collection("users");
  return await usersCollection.find().project({ password: 0 }).toArray();
}

module.exports = { insertMessage, fetchMessages, existingUser, insertUser, loginUser, getUsers };


