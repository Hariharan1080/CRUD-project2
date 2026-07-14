const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const authMiddle = (req ,res, next)=>{
    
    try{
        const authHeader = req.headers.authorization;
        
        if(!authHeader){
            res.status(401).send("Access denied");
        }
        
        const token = authHeader.split(" ") [1];

        if(!token){
            res.status(401).json({
                message : "invalid token",
            });
        }
        
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        
        req.user = decoded;

        next();
    }
        catch(err){
            res.status(401).json({
            message : err,
            success : false,
            });
    }
};

module.exports = authMiddle;