const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    adminname: {
        type: String,
        required: [true, "Name is required"],
        minlength: [3, "Name must contain 3 letters"]
    },
    email: {
        type: String,
        unique:true,
        lowercase:true,
        required: [true, "Email is required"],
        },
    
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must have 8 characters"]
    },

    totalflats: {
        type: Number,
        required: [true, "Flat is required"],
        min: [18, "Flat must be minimum 2"]
    },
    role:{
        type: String,
        default:"admin"
    },
    profilephotokey: {
    type: String,
    default: null
    }
    

})
module.exports = mongoose.model("User", userSchema);