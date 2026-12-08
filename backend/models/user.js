const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true
    },

    password:{
        type:String,
        required:true,
        trim:true
    } ,
    age: {
        type:Number,
        required:true
    },
    role:{
        type:String,
        role:"user",
        default:"user"
    },

    profilePhotoKey:{
        type:String,
        default:null
    }
})


module.exports = mongoose.model("User", userSchema);