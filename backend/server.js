

//  read json requested data withought express middle ware.
const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const app = express();

// GET API
app.get("/me", (req, res) => {
  res.json({
    name: "john",
    city: "new york",
  });
});

// SIGNUP POST API
app.post("/signup",express.json(), (req, res) => {
  console.log({ body: req.body });

  res.json({
    success: true,
    message: "registered successfully",
  });
});

// LOGIN POST API
app.post("/login",express.json(), (req, res) => {
  console.log({ body: req.body });

  res.json({
    success: true,
    message: "logged in successfully",
  });
});

// SERVER
app.listen(process.env.PORT , () => {
  console.log("Server is running");
  
});

