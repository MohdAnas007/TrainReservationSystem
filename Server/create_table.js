const {sequelize}=require('./Db/db');
const {Seat}=require('./model/Train_Seat');
const {train}=require('./model/train');

(
async function createTable(){
    try{
        await sequelize.authenticate();
        console.log("Database connection succesfull");

        await sequelize.sync({force:true});
        console.log("Table created succesfully");

    }
    catch(err){
        console.log(err);
    }
    finally{
        await sequelize.close();

    }
})();
