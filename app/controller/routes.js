const express = require("express");
const User = require("../model/users");
const {signupuser,loginuser,deleteuser} = require("../controller/auth.js");

const route = express.Router();

route.get("/", (req, res) => {
  res.send("Welcome to you");
});
route.post("/signup",signupuser)

route.post("/login",loginuser)

route.delete("/delete",deleteuser)

module.exports = route;

 