const stud = require("../models/studentModel")

const getStudent = async (req, res) => {
    try {

        let result = {}
        result = await stud.find();
        res.send({
            data: result,
        });

    } catch (err) {
        res.send(err);
    }
}
const addStudent = async (req, res) => {
    try {

        let StudentData = req.body;
        let postStudent = new stud(StudentData);
        let result = await postStudent.save();
        res.status(200).json({
            message: "Student Details Regsitered",
            data: result,
        });

    } catch (err) {
        res.send(err);
    }
}

const updateStudent = async (req, res) => {
    try {
        let Student_Id = req.params.id;
        let update_Student_Data = req.body;
        let result = await stud.findByIdAndUpdate(Student_Id, update_Student_Data, { new: true });
        res.send({
            data: result,
            message: "Student data updated"
        });

    } catch (err) {
        res.send(err);
    }
}

const deleteStudent = async (req, res) => {
    try {
        let Student_Id = req.params.id;

        let result = await stud.findByIdAndDelete(Student_Id);
        if (result) {
            res.send({
                data: result,
                message: " Student Data Deleted"
            });

        }

        else{

              res.send({
                
                message: "id not found to delete"
            });

        }


    } catch (err) {
        res.send(err);
    }
}
module.exports = { getStudent, addStudent, updateStudent, deleteStudent }
