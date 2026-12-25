const express = require("express");
//used Router method of express b/c we are writing route in other file instead sem file.

const router = express.Router(); //we need to export this because we will import in main file
const User = require("../model/user");

router.get("/", (req, res) => {
  res.send("success get request");
  console.log("success get request");
});

router.post("/signup", (req, res) => {
  const { username, password } = req.body;
  
  if (username && password) {
    console.log("username : ", username);
    console.log("password:", password);
    //we use send method to send txt to the client.
    const newUser = new User({ name: username, password: password });
     newUser.save()//we need to wait while data save in the data base or reject
    .then((savedUser) => {

            console.log("User saved successfully");

            res.status(201).json({
                message: "Signup successful",
                user: {
                    id: savedUser._id,
                    name: savedUser.name
                }
            });

        })
        .catch((error) => {

            console.log("Database error:", error);

            res.status(500).json({
                message: "Unable to save user",
                error: error.message
            });
        });
   
    //Express allows only one response for a request. Therefore, remove res.send().->   res.send("request is success");
  } else {
    console.log("something wrong");
    res.status(400).send("Username and password are required"); // or res.status(400).json({   message: "Username and password are required" });
  }
});

module.exports = router;





