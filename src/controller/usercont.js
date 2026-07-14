const uController = require('../../src/service/userservice.js');
const bcrypt = require('bcrypt');
const generatetoken = require('../../config/jwt.js');

// create user
const uCreate = async(req , res)=>{
    try{
    const payload = req.body;
    const result = await uController.createUser(payload);

    res.status(201).json({
        message : "user created successfully",
        success : true,
        data : result,
    });
    }catch(error){
    console.log(error);
    
    }
}

// update user

const update = async (req,res)=>{
    try{
    const id = req.params.id;
    const payload = req.body;
    const result = await uController.updateUser(id , payload);

    res.status(201).json({
        message : "user updated succesfully",
        success : true,
        data : result
    })
    }catch(error){
        console.log(error);
        
    }
};

// delete user

const deletee = async (req, res)=>{
    try{
    const id = req.params.id;
    const result = await uController.deleteUser(id);

    res.status(200).json({
        message : "user deleted succesfully",
        success :true,
        data : result
    })
        }catch(error){
            console.log(error);
            
        }
};

const read = async (req , res)=>{
    try{
        console.log(req.user)
    const id = req.params.id;
    const result = await uController.getUser(id);

    res.status(200).json({
        message : "employee deleted successfully",
        success : true,
        data : result,
    })
}catch(error){
    console.log(error);
    
}
};

// register user with hashing password

const registUser = async (req,res)=>{
    try{
    const result = await uController.register(req.body);
    res.status(201).json(result);
    }catch(error){
       console.log(error);
       
    }
};

  //  login user with authentication

const logUser = async (req, res)=>{
    try{
    const {email,password} = req.body;

    const result = await uController.login(email,password);
    const token = generatetoken(result);
    console.log(token)

    res.status(200).json({
        message : "login successfully",
        result,
        token,
    });
    }catch(err){
        console.log(err);
        
    }
    
}

module.exports = {
    uCreate,
    update,
    deletee,
    read,
    registUser,
    logUser,
};