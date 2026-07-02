const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    country: String,
    state: String,
    district: String,
    password: String
})

module.exports = mongoose.model("User", UserSchema)