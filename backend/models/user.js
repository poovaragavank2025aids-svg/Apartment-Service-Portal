const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    adminname: String,
    email: String,
    password: String,
    apartmentname: String,
    totalblocks: Number,
    totalflats: Number

})

module.exports = mongoose.model("User", userSchema);