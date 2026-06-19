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
    files: [
        {
            filename: { type: String, required: true },
            originalname: { type: String, required: true },
            mimetype: { type: String, required: true },
            size: { type: Number, required: true }
        }
    ]
},{timestamps:true});

module.exports = mongoose.model('notes',noteSchema,'Notes');