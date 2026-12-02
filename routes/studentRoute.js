const {
    getStudent,
    addStudent,
    updateStudent,
    deleteStudent
} = require("../controller/studentController");


const express = require("express");
const StudentRouter = express.Router();

StudentRouter.get("/", getStudent);
StudentRouter.post("/", addStudent);
StudentRouter.put("/:id", updateStudent);
StudentRouter.delete("/:id", deleteStudent);

module.exports = StudentRouter;