import product from "../models/product.model"

 export const createdproduct = async (req,res) => {
    try {
        const{name,price,photo, isStock} =req.body

        const Product =await product.create({
            name,
            price,
            photo, 
            isStock
        })
        res.status(201).json({
            success : true,
            message:"product created",
            data:Product
        })
    }
    catch(error){
        res.status(400).json({
            success : false,
            message : "",
        })

    }
}