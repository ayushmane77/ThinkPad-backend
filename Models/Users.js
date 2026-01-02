const mongoose = require('mongoose');

const newUser = new mongoose.Schema({

    userName:{
        type:String,
        required: true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    Timestamps:{
        type:Date,
        default:Date.now
    }
});
module.exports = mongoose.model('users',newUser,'Users');