//imported express and other
const express = require("express");
const mongoose = require("mongoose");
const routes = require("./controller/routes");

//server or app created using express frameword;
const app = express();

//built in express middle ware used
app.use(express.json());
//connect rout whith parent
app.use("/", routes);

//mongo db connected with server using mongoose library.
mongoose
  .connect("mongodb://127.0.0.1:27017/studentdatabase") ///need to memorise

  //if db connected print connected
  .then(() => {
    console.log("mogodb is connected");
  })
  //if not connected db then print err
  .catch((error) => {
    console.log("something wrong", error);
  });

//server start
app.listen(3000, () => {
  console.log("server is running");
});

//second now we want to write router and middle ware
