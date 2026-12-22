//created ((mongoose Schema)) and ((mongoose model))
const mongoose = require("mongoose");
//need practice
const schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    require: true,
  },
});
const User = mongoose.model("user", schema);
module.exports = User;
