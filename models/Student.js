const mongoose = require("mongoose")

const Student = new mongoose.Schema({
    first: String,
    last: String,
    email: String,
    department: String
})

const MongooseStudent = mongoose.model("students", Student)

module.exports = MongooseStudent