const mongoose = require("mongoose");

const schm = mongoose.Schema({
    name: String,
    email: String,
    password: String
})

module.exports = mongoose.model("candidate", schm)