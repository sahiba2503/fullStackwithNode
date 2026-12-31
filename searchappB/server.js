const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/smartSearch")
.then(function() {
    console.log("Database connected");
})
.catch(function(error) {
    console.log(error);
});

// const productRoutes = require("./routes/productRoutes");
// app.use("/products", productRoutes);

app.listen(3000, function() {
    console.log("Server started");
});