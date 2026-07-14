const  user  = require('../models/user.js');

const userCreate = async (data)=>{
    try{
    const result = await user.create(data);
    return result;
    }catch(error){
        return error;
        
    }
};

const userUpdate = async (id,data)=>{
    console.log(id);
    try{
    const result = await user.update(data,{
        where : {id:id}
    });
    return result
}catch (err){
    console.log(err);
    
}
};

const userdelete = async (id)=>{
    const result = await user.destroy({
        where : {
            id:id
        }
    });
    return result;

} ;

const userget = async (id)=>{
    try{
    const result = await user.findByPk(id);
    return result;
    }catch(error){
        throw error;
    }
}

const createUser = async(data)=>{
    return await user.create(data);
};

const loginUser = async(email)=>{
    return await user.findOne({
        where : {email},
        raw: true,
     });
}


module.exports = {
    userCreate,
    userUpdate,
    userdelete,
    userget,
    createUser,
    loginUser
}