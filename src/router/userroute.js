const uRoute = require('../controller/usercont.js');
const express = require('express');
const authMiddle = require('../middleware/auth.js');

const router = express.Router();

router.post("/create", uRoute.uCreate);
router.put("/:id" ,uRoute.update);
router.delete("/:id",uRoute.deletee);
router.get("/:id",authMiddle,uRoute.read);
router.post("/register",uRoute.registUser);
router.post("/login",uRoute.logUser);

module.exports = router;
