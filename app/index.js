const express = require("express");
const mongoose = require("mongoose");


const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/mynewdatabase")
.then(()=>{
    console.log("mongodb data base is connected");
})
.catch((err)=>{
    console.log("somthing wrong");
})

app.listen(3000,()=>{
    console.log("server is running");
})