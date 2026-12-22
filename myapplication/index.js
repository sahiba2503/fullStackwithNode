//imported express and other
const express = require("express")
const mongoose = require("mongoose");

//server or app created using express frameword;
const app = express();

//mongo db connected with server using mongoose library.
mongoose.connect("mongodb://127.0.0.1:27017/mydatabase")///need to memorise

//if db connected print connected 
.then(()=>{
    console.log("mogodb is connected")
})
//if not connected db then print err 
.catch((error)=>{
  console.log("something wrong",error);
})

//server start
app.listen(3000,()=>{
    console.log("server is running");
})