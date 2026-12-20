const express = require("express");
const { logger } = require("./utils");
const authRoutes = require("./view/urls");
exports.dotenv = require("dotenv").config(); 


const app = express();



app.use(express.json());
app.use(logger);


app.get("/", (req, res) => {
  res.json({
    success: true,message:"welcome to you"
  });
});

app.use("/auth", authRoutes);
//app.use(authRoutes);

module.exports = app;


