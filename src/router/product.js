const productRoute = require('../controller/productcont.js');

const express = require('express');

const routers = express.Router();

routers.get("/:id" ,productRoute.productGet);
routers.delete("/:id",productRoute.productDelete);
routers.put("/:id",productRoute.productUpdate);
routers.post("/create",productRoute.productCreate);

module.exports = routers;