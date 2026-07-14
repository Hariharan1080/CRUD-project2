const productServ = require('../repository/productrepo.js');

const create = async (data)=>{
    try{
    const result = await productServ.createProduct(data);
    return result;
    }
    catch(error){
        console.log(error);
        
    }
}

const update = async (id,payload)=>{
    try{
    const result = await productServ.updateProduct(id,payload);
    return result;
    }
    catch(error){
        console.log(error);
        
    }
};

const del = async (id)=>{
    try{
    const result = await productServ.deleteProduct(id);
    return result;
    }catch(error){
        console.log(error);
        
    }
}

const read = async (id) =>{
    try{
        const result = await productServ.getProduct(id);
        return result;
    }catch(error){
        console.log(error);
        
    }
}

module.exports  = {
    create,
    update,
    read,
    del
}