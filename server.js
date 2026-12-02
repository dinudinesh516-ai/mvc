const express = require("express");
const cors = require("cors");
require('dotenv').config()

// DB configure //
const connectDB = require("./config/db_config");

// Routes Configure //
const StudentRoute = require("./routes/studentRoute");
const TrainerRoute = require("./routes/trainerRoute");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/student", StudentRoute);
app.use("/trainer", TrainerRoute);

app.listen(process.env.PORT, () => {
    console.log("Server running at the port ", process.env.PORT);
});