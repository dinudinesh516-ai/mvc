const Trainer = require("../models/trainerModel")

const getTrainer = async (req, res) => {
    try {

        let result = {}
        result = await Trainer.find();
        res.send({
            data: result,
        });

    } catch (err) {
        res.send(err);
    }
}
const addTrainer = async (req, res) => {
    try {

        let TrainerData = req.body;
        let postTrainer = new Trainer(TrainerData);
        let result = await postTrainer.save();
        res.status(200).json({
            message:"Trainer Details Regsitered",
            data: result,
        });

    } catch (err) {
        res.send(err);
    }
}

const updateTrainer = async (req, res) => {
    try {
        let Trainer_Id = req.params.id;
        let update_Trainer_Data = req.body;
        let result = await Trainer.findByIdAndUpdate(Trainer_Id,update_Trainer_Data,{new:true});
        res.send({
            data: result,
            message:"Trainer data updated"
        });

    } catch (err) {
        res.send(err);
    }
}

const deleteTrainer = async (req, res) => {
    try {
        let Trainer_Id = req.params.id;
        let Trainer_Data = req.body;
        let result = await Trainer.findByIdAndDelete(Trainer_Id);

        if (result) {
             res.send({
            data: result,
            message:" Deleted Trainer Data"
        });


        }else{

            res.send({
                message:"Id not found to delete"
            })
        }
       
    } catch (err) {
        res.send(err);
    }
}
module.exports = {getTrainer,addTrainer,updateTrainer,deleteTrainer}
