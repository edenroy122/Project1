const express = require('express')
const app =  express()
const productroute = require('./routes/product')

app.use(express.json())
app.use('/api/product', productroute)



module.exports = app