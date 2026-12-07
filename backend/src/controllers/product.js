const { mongo } = require('mongoose')
const productModel = require('../models/products')

const display = async (req, res) => {
    try {

        const product = await productModel.findOne()

        if (!product) {
            return res.status(400).json({
                message: "NO PRODUCT"
            })
        }

        res.status(200).json({
            product
        })

    }
    catch (err) {
        console.log(err)
        return res.status(400).json({
            message: "Display Failed",
            err: err
        })
    }
}


const create = async (req, res) => {

    try {

        const { name, price, description } = req.body

        if (!name || !price || !description) {
            return res.status(400).json({
                message: "All inputs can not be empty"
            })
        }

        const products = await productModel.create({
            name: name,
            price: price,
            descriptin: description
        })

        return res.status(200).json({
            message: "Product created "
        })


    }
    catch (err) {
        console.log(err)
        return res.status(400).json({
            message: "Creation Failed",
            err: err
        })
    }
}


module.exports = {display,create}