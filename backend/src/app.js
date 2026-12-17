const express = require("express");
const { logger } = require("./utils");
const authRoutes = require("./routes/auth");//imports the routes written in the auth.js file and stores them in a variable called authRoutes.

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({
    success: true,
  });
});

app.use("/auth", authRoutes);
//connects all the routes imported from authRoutes to the /auth URL path.
//Ye main application ko batata hai ki authRoutes ke andar jo routes banaye gaye hain, unhe bhi application mein use karna hai.  Ab hum Express application ko bata rahe hain ki /auth se start hone wali requests ko authRoutes ke through handle karna hai.  
//Express application doosri file mein declare kiye gaye routes ko sirf export karne se automatically recognize nahi karta. Router ko Express application ke saath connect karne ke liye app.use() likhna zaroori hota hai.

//- Base path dena ho → app.use("/auth", authRoutes);
//- Base path nahi dena ho → app.use(authRoutes);

module.exports = app;

// SERVER
