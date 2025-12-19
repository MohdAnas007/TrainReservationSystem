const axios=require('axios');
const { train } = require('../Server/model/train');
const getdata=process.argv[2];
const train_no=process.argv[3];
if(getdata=='getTrainData' && train_no>=1000 && train_no<=1030){
    (async ()=>{
    try{
        const res=await axios.get(`http://localhost:3000/train/${train_no}`);
        const a=Number(res.data.train_details.classA);
        const b=Number(res.data.train_details.classB);
        const c=Number(res.data.train_details.classC);
        const x=a+b+c;
        console.log(`
                      Railways
              ------------------------------
              Details of train no ${train_no}
              -------------------------------
              AC :- Available seats ${a}
              General :- Available seats ${b}
              Sleeper :- Available seats ${c}
             --------------------------------
              Total available seats :-${x}
            `)
    }
    catch(err){
        if(err.response){
            console.log(err.response.data);
        }
        else{
        console.log(err.message);

        }
    }
})();
}
else{
    console.log(`Enter valid command example :-
        node index.js getTraindata Train_no 
        ------------------------------------
        caution-train no should be 4 digits only 
        and train no starts from 1000 and goes up to 1030
        `);
}

