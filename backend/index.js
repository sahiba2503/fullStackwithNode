
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const app = require("./src/app");

dotenv.config();

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)

.then(() => {
    console.log("MongoDB connected successfully");
})

.catch((error) => {
    console.log(error);
});

// Start Node.js server separately
app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running");
});