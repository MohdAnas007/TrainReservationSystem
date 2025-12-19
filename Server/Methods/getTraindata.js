const {train}=require('../model/train')

const getTrainData=async (Train_No)=>{

    const trainData=await train.findOne({
        where:{train_no:Train_No}
    });
    return trainData.toJSON();

}

module.exports={getTrainData};
