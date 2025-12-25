const {DataTypes}=require('sequelize');

const {sequelize}=require('../Db/db');


const Seat=sequelize.define('train_seat',{
    seat_id:{
        type:DataTypes.INTEGER,
        allowNull:false,
        unique:true,
        autoIncrement:true,
        primaryKey:true,

    },
    seat_no:{
        type:DataTypes.INTEGER,
        allowNull:false,

    },
    train_no:{
        type:DataTypes.INTEGER,
        allowNull:false,

    },
    journey_date:{
        type:DataTypes.DATEONLY,
        allowNull:false,
    },
    class:{
        type:DataTypes.STRING,
        allowNull:false,

    },
    coach_no:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    status:{
        type:DataTypes.BOOLEAN,
        allowNull:false,
        defaultValue:false,


    },
    booking_id:{
        type:DataTypes.STRING,
        allowNull:true,
    }
    



},
{
    tableName:'train_seat',
    timestamps:false,
    indexes:[
        {
            unique:true,
            fields:['train_no','seat_no','journey_date','class','coach_no']
        }
    ]
}

)


module.exports={Seat};
