const axios=require('axios');


const getTrainData=async (train_no)=>{

    const res= await axios.get(`http://localhost:3000/train/${train_no}`);
    return res;

}

module.exports={
    getTrainData
}