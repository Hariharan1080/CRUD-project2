const uService = require('../repository/userrepo.js');
const bcrypt = require('bcrypt')

const createUser = async (data)=>{
    
    try{
        const result = await uService.userCreate(data);
        return result
    }catch(error){
        console.log(error);
        
    }
   
};
const updateUser = async (id,payload)=>{
    try{
        const result = await uService.userUpdate(id,payload);
        res.status(200).json({
            message : "user updated successfully",
            data: result,
        });
    }catch(error){
        console.log(error);
    }
};
const getUser = async (id)=>{
    try{
     const result = await uService.userget(id);

     res.status(201).json({
        message : "user fetched sucessfully",
        data : result
     });
    } catch(error){
        console.log(error);
        
    }
};
const deleteUser = async (id)=> {
    try{
     const out = await uService.userdelete(id);

     res.status(200).json({
        message : "user deleted successfully",
        data : out,
     });
    }catch(error){
        console.log(error);
    }
}
 
const register = async (data)=>{
    const hashpassword = await bcrypt.hash(data.password,10);
    data.password = hashpassword;

    const userresult = await uService.createUser(data);
    return userresult;
}


const login = async (email,password)=>{
   
    const user = await uService.loginUser(email);

    if(!user){
        throw new Error("invalid user");

    }

    const match = await bcrypt.compare(password,user.password);

    if(!match){
        throw new Error("invlalid password");
    }
    return user;
    
}

module.exports = {
    createUser,
    updateUser,
    getUser,
    deleteUser,
    register,
    login
};