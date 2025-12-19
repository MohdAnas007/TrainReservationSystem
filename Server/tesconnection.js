const {sequelize}=require('./Db/db');
const {train}=require('./model/train');
const { filldatabase } = require('./filldatabase');
(async function test(){
    try{
        await sequelize.authenticate();
        await sequelize.sync();


        //await train.create({ train_no: 101, classA: "AC Chair Car", classB: "Sleeper", classC: "General", });
        // await filldatabase();

        console.log("Connection succesfull");

    }
    catch(err){
        console.log(err,"some error occured");
    }
    finally{
        await sequelize.close();

    }
})();


