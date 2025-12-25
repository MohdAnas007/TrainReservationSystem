const express=require('express');
const Router=express.Router();
const {train}=require('..//model/train');
const {Seat}=require('../model/Train_Seat')

const {sequelize}=require('../Db/db')
const {getTrainData}=require('../Methods/getTraindata')
Router.get('/train/:train_no',async (req,res)=>{
    const x=req.params;
    // console.log(x.train_no);
    // console.log(x);
    const data=await getTrainData(x.train_no);
    // console.log(data);
    res.status(201).json({
        train_details:data
    })
    return ;
    

})

Router.post('/train/bookticket',async (req,res)=>{

    //  train_no,classToBook,journey_date,seat,
    const {train_no,classToBook,journey_date,seat}=req.body;

    const t=await sequelize.transaction();
    try{

        // first check if the seats are available or not 
        // in train table

        const getrow=await train.findOne({
            where:{train_no},
            lock:t.LOCK.UPDATE,
            transaction:t,

        });;

        if(!getrow){
            await t.rollback();

            return res.status(400).json({message:"not available seats"});

        };
        let availableSeats;
        if(classToBook=='A') availableSeats=getrow.classA;
        else if(classToBook=='B')availableSeats=getrow.classB;
        else if(classToBook=='C')availableSeats=getrow.classC;
        else{
            await t.rollback();

            return res.status(401).json({message:"Invalid class"});

        }

        if(availableSeats<seat){
            await t.rollback();
            return res.status(201).json({message:"seats not available"});

        }


        // find already booked seats;

        const bookedseats=await Seat.findAll({// this will contain all the seats that are bookec
            where:{
                train_no:train_no,
                class:classToBook,
                status: true

            },
            attributes:["seat_no"],

        })


        const booked_seat_no=bookedseats.map(s=>s.seat_no);

        const seatsToallocate=[];// array that will contain all the seats that are not booked
        let counter=1;
        while(seatsToallocate.length<seat){
            if(!booked_seat_no.includes(counter)){
                seatsToallocate.push(counter);

            }
            counter+=1;

        }
        // genrate booking id
        const booking_id=`PNR${Date.now()}`;


        // generate rows 

        const rowsToInsert=seatsToallocate.map(seat_no=>({
            train_no,
            journey_date,
            class: classToBook,
            coach_no: classToBook + "1", // e.g., B1
            seat_no,
            status: true,
            booking_id: booking_id


        }))

        await Seat.bulkCreate(rowsToInsert,{transaction:t});
        if (classToBook === 'A') getrow.classA -= seat;
        else if (classToBook === 'B') getrow.classB -= seat;
        else if (classToBook === 'C') getrow.classC -= seat;

        await getrow.save({ transaction: t });


        await t.commit();

        return  res.status(201).json({
            message: "Ticket booked successfully",
            booking_id: booking_id,
            seats: seatsToallocate
        })
       





    }
    catch (err) {
        await t.rollback();
        res.status(500).json({ error: err.message });
    }
 

})




// get train details by class

// Router.get('/train/train_no/classname',(req,res)=>{
//     const train_no=req.params.train_no;
//     const classname=req.params.classname;

//     const seats=await getSeats(train_no,classname);


//     res.status(201).json({
//         data:seats
//     })

//     return ;

//     // make a method to get train seats by class


// })

module.exports=Router;


