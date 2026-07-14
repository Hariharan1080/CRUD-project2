
const productrepo = require('../models/product.js');

const createProduct = async (data)=>{
    try{
    const result = await productrepo.create(data);
    return result;
    }catch(error){
        console.log(error);
        
    }
};

const updateProduct = async (id,payload)=>{
    try{
        const result = await productrepo.update(payload,{
         where : {
            id:id
         }
        });
        return result;
    }catch(error){
        console.log(error);
        
    }
}

const deleteProduct = async (id)=>{
    try{
        const result = await productrepo.destroy({
            where : {
                id : id            
            }
        });
        return result;
    }catch(error){
        console.log(error);
        
    }
}

const getProduct = async (id)=>{
    try{
    const result = await productrepo.read(id);
    return result;
}catch(err){
    console.loge(err);
    
}
};

module.exports = {
    createProduct,
    deleteProduct,
    getProduct,
    updateProduct
}