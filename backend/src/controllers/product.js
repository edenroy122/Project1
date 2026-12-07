const { mongo } = require('mongoose')
const productModel = require('../models/products')

const display = async(req,res)=>{
    try{

        const product = productModel.findOne()

        if (!product){
            return res.status(400).json({
                message : "NO PRODUCT"
            })
        }

        res.status(200).json({
            product 
        })

    }
    catch(err){
        return res.status(400).json({
            message : "Display Failed"
        })
    }
}


module.exports = display