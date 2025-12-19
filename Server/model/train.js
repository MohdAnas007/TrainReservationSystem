const {DataTypes}=require('sequelize');
const {sequelize}=require('../Db/db');


const train=sequelize.define('train',{
    train_no:{
        type:DataTypes.INTEGER,
        allowNull:false,
        unique:true,
    },
     classA:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:0,
    },
     classB:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:0,
    }
    ,
     classC:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:0,
    }
},{
    tableName:'train',
    timestamps:false,
})

module.exports={train};
