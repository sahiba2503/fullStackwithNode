
const express = require("express");
const {
  getAllUsers,signupUser,loginUser} = require("../controllers/auth");

const router = express.Router();


router.get("/all_users", getAllUsers);
// GET API
// SIGNUP POST API
router.post("/signup", signupUser);
//updateRoll
router.post("/login", loginUser);

module.exports = router;
