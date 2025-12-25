const axios=require('axios');

const bookTicket=async (train_no,classname,journey_date,seats)=>{
    const res=await axios.post(`http://localhost:3000/train/bookticket`,{
        trainNo:train_no,
        className:classname,
        jd:journey_date,
        seat:seats,


    });
    console.log(res.data);

}

module.exports={
    bookTicket
}