const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type : String,
        required : [true,"Name is required"],
        minlength : [3,"Name must contain minimum 3 letters"],
        trim : true
    },
    email: {
        type : String,
        required : [true,"email is required"],
        unique: true,
        lowercase: true,
        trim : true
    },
    password: {
        type:String,
        required:[true,"password is required"],
        minlength:[8,"Password must contain atleast 8 characters"],
        trim:true
    },
    age: {
        type:Number,
        required:[true,"Age is required"],
        min:[18,"Age must be above 18"]
    },
    role:{
        type: String,
        default: "user"
    },
    profilePhotoKey:{
        type: String,
        default: null
    }
})

module.exports = mongoose.model("User", userSchema);