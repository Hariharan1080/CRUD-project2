const {Sequelize} = require('sequelize');

const sequelize  = new Sequelize(
    "company",
    "root",
    "#Hari2205",
    {
        host : "localhost",
        dialect :  "mysql",
        logging : false
    }
);

const dbconnection = async ()=>{
    try{
    await sequelize.authenticate();
    await sequelize.sync({alter : true});
    console.log("database connected successfully");
    
    }catch(err){
        console.log(err.message);
        
    }
}

module.exports = 
{
    sequelize,
    dbconnection,
};