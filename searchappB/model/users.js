const mongoose = require("mongoose");
const users = mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    price:{
        type:Number,
        require:true
    }
})

mongoose.Model("users",users);
exports.module = users;