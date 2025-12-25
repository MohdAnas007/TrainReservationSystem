const axios=require('axios');

const getTrainByClass=async (train_no,className)=>{

    try{
        const res=await axios.get(`http://localhost:3000/train/${train_no}/${className}`);
        console.log(res);
        
    }
    catch(err){
      if(err.response){
                console.log(err.response.data);
            }
            else{
                console.log(err);
            }
    }

}