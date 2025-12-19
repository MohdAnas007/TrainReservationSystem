const {train}=require('./model/train');



const  filldatabase=async ()=>{
    for(let i=1000;i<=1030;i++){

        await train.create({
            train_no:i,
            classA:300,
            classB:300,
            classC:200,

        })
        console.log(`train created ${i}`);
       
    }
}


module.exports={filldatabase};



