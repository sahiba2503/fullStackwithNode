//we can get inf requested method and url seperately withought using  middle ware
const express = require("express");
const app = express();
app.use(express.json());
// GET API
app.get("/me", (req, res) => {
    console.log(req.method, req.url);////
    res.send("User details");
});
// POST API
app.post("/signup", (req, res) => {
    console.log(req.method, req.url);
    res.send("Signup successful");
});
// PUT API
app.put("/update", (req, res) => {
    console.log(req.method, req.url);
    res.send("User updated");
});
// DELETE API
app.delete("/delete", (req, res) => {
    console.log(req.method, req.url);
    res.send("User deleted");
});
app.listen(3000);

