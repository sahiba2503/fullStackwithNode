const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");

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

app.use("/", productRoutes);

app.listen(3000, function() {
    console.log("Server started");
});