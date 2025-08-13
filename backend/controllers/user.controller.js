const {existingUser, insertUser,loginUser} = require("../collections/query.js");

async function login(req, res) {
  const { username, password } = req.body;
  const user = await loginUser(username, password);

  if (user) {
    res.json({ success: true, userId: user._id, username: user.username });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
}

async function userExists(req, res) {
  const { username } = req.body;
  const user = await existingUser(username);
  res.json({ exists: !!user });
}

async function createUser(req, res) {
  const { username, password } = req.body;
  const exists = await existingUser(username);

  if (exists) {
    return res.status(400).json({ success: false, message: "User already exists" });
  }

  const result = await insertUser({ username, password });
  res.json({ success: true, userId: result.insertedId, username });
}
module.exports = {
    login,
    userExists,
    createUser,
};