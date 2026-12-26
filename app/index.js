const express = require("express");
const mongoose = require("mongoose");
const routes = require("./controller/routes");
const logger = require("./utils");


const app = express();
app.use(express.json());
app.use(logger);

app.use("/", routes);// "/" is the base path.- routes is the router middleware.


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