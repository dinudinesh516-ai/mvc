// Mongoose Configure //
const mongoose = require('mongoose');

// Schema-Model-Creation //
const StudentSchema = new mongoose.Schema(
    {
        name: String,
        age: Number,
        phone_no: String,
        email: String,
        Gender: String,
        qualificaion: String,
        year_of_passedOut: String
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model("Student", StudentSchema);

module.exports = Student;