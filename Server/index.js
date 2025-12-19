const express=require('express');
const Router=require('./Services/Router');
const {train} =require('./model/train');

const PORT=3000;
const app=express();

app.use(express.json());

// for getting all the trains

// (async ()=>{
//     const trains=await train.findAll();
//     const x=trains.map(t=>t.toJSON());
//     console.log(x);
// })();





app.use('/',Router);

app.listen(PORT,()=>{console.log(`Server started at port ${PORT}`);});
