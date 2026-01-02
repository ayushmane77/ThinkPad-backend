const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    content:{
        type:String,
        required:true
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    
},{timestamps:true});

module.exports = mongoose.model('notes',noteSchema,'Notes');