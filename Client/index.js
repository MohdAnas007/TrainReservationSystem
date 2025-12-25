// index.js
const axios=require('axios');

const {getTrainData}=require('./getTrainData')
const {bookTicket}=require('./book');

/* commands 
node index.js getTrainData train_no
node index.js bookTciket train_no class date noofSeats
*/

const command=process.argv[2];// command
const train_no=process.argv[3];// trainno
let classToBook=process.argv[4];// class 
const journey_date=process.argv[5];// date 
const seat=process.argv[6];// seat




if(command==='getTrainData' && train_no>=1000 && train_no<=1030){
    // / // call function getTraindata
    (async ()=>{
        try{
            const res=await getTrainData(train_no);
            const a = Number(res.data.train_details.classA);
            const b = Number(res.data.train_details.classB);
            const c = Number(res.data.train_details.classC);
            const x = a + b + c;
            console.log(`
                        Railways
                ------------------------------
                Details of train no ${argv3}
                -------------------------------
                AC :- Available seats ${a}
                General :- Available seats ${b}
                Sleeper :- Available seats ${c}
                --------------------------------
                Total available seats :-${x}
                `);

        }
        catch(err){
            if(err.response){
                console.log(err.response.data);
            }
            else{
                console.log(err);
            }
        }
    })()
    
}
else if(command==='bookTicket'){

    
    (async ()=>{
        try{

        const userData={
            train_no,classToBook,journey_date,seat,
            }
              const res=await axios.post('http://localhost:3000/train/bookticket/',userData);
              console.log(res.data);

        }
        catch(err){ 
             if(err.response){
                console.log(err.response.data);
            }
            else{
                console.log(err);
            }
        }
    })();


}
else{
    console.log("Wrong command");

}

