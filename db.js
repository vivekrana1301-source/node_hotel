require('dotenv').config();
const mongoose = require('mongoose');

const mongoURL = process.env.MONGO_URL;

mongoose.connect(mongoURL);

const db = mongoose.connection;

db.on('connected',()=>{
    console.log("mongo Connected");
})

db.on('disconnected',()=>{
    console.log("mongo disconnected");
})

db.on('error',()=>{
    console.log("error is "+ error);
})

module.exports = db;