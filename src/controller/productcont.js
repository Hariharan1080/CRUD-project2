const productcont = require('../service/productser.js');

// create product  
const  productCreate = async (req , res)=>{
    try{

    const user = req.user;

    if(!user){
        return res.status(404).json({
            messsage : "unautherized"
        });
    }
    if(user.role!=="admin"){
        return res.status(403).json({
            messsage: "you are not authorized to create products"
        });
    }
    const payload = req.body;
    
    const result = await productcont.create(payload);

    res.status(200).json({
        message : "product created successfully",
        data : result,
    });

    }catch(error){
        console.log(error);
    }

}

// update product
const productUpdate = async (req,res)=>{
     try{
        const id = req.param.id;
        const payload = req.body;
        const result = await productcont.update(id,payload);

        res.status(201).json({
            message : "poducts updated sucessfully",
            success : true,
            data : result
        });
     }catch(error){
        console.log(error);
        
     }
}
 
// delete product
const productDelete = async (req,res)=>{
    try{
    const id = req.params.id;

    const resullt = await productcont.del(id);

    res.status.json({
        message : "product deleted successfully",
        success : true,
        data : resullt,
    });
}catch(error){
    console.log(error);
    
}
};

// get product
const productGet = async (req,res)=>{
    const id = req.params.id;

    const result = await productcont.read(id);

    res.status(200).json({
        message: "products fetched successfully",
        success : true,
        data : result
    });
};

module.exports = { 
    productCreate,
    productDelete,
    productGet,
    productUpdate
};