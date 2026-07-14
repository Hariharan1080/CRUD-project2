const {dbconnection} = require("../project2/config/database.js");

const express = require("express");

const router = require('../project2/src/router/userroute.js');
const routers = require('../project2/src/router/product.js');

const app = express();

try {
    dbconnection();
    
}
catch(err){
    console.log(err);
    
}

app.use(express.json());

app.use("/api/user" , router );

app.use("/api/products" , routers);





app.listen(3000 , ()=>{
    console.log("project is running on port :3000");
    
});