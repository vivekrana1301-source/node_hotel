const mongoose = require('mongoose');

const mongoURL = "mongodb://127.0.0.1:27017/hotels"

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