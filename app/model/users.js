const mongoose = require("mongoose");
//mongoose.Schema,mongoose.model

const schema = mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    userpassword:{
        type:Number,
        required:true
    }
})
const User = mongoose.model("user",schema);
module.exports = User;
