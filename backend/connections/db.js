const {MongoClient} = require('mongodb');
const url = "mongodb://localhost:27017/chatDB";

let db;
async function connctToDB() {
    const client = new MongoClient(url);
    try{
        await client.connect();
        console.log("Connected to DB");
        return client.db();
    }catch(e){
        console.log(e);
    }
}

module.exports = {
    connctToDB
};