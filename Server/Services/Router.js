const express=require('express');
const Router=express.Router();
const {train}=require('..//model/train')
const {getTrainData}=require('../Methods/getTraindata')
Router.get('/train/:train_no',async (req,res)=>{
    const x=req.params;
    // console.log(x.train_no);
    const data=await getTrainData(x.train_no);
    // console.log(data);
    res.status(201).json({
        train_details:data
    })
    return ;
    

})

module.exports=Router;


