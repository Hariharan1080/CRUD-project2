const {DataTypes} = require('sequelize');
const { sequelize } = require('../../config/database.js');

const User = sequelize.define("User",{
    id:{
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    name : {
        type : DataTypes.STRING,
    },

    email : {
        type : DataTypes.STRING,
    },
    password : {
        type : DataTypes.STRING,
    },
    role:{
        type : DataTypes.ENUM("user" , "admin"),
    },
});

module.exports = User;
