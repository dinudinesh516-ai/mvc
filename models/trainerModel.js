// Mongoose Configure //
const mongoose = require('mongoose');

// TrainerSchema-Model Creation //
const TrainerSchema = new mongoose.Schema(
    {
        name: String,
        age: Number,
        phone_no: String,
        email: String,
        Gender: String,
        Experience: String,
        TechStack: String
    },
    {
        timestamps: true
    }
);

const Trainer = mongoose.model("Trainer", TrainerSchema);
module.exports = Trainer;