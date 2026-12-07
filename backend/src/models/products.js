const { default: mongoose, model } = require("mongoose")

const productSchema = new mongoose.Schema({

    name : {
        type : String,
        require : true
    },
    price : {
        type : Number,
        require : true
    },
    decription : {
        type : String,
        require : true
    }

})

const productModel = mongoose.model("Product",productSchema)

module.exports = productModel