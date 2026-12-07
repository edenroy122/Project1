const display = require('../controllers/product')
const express = require('express')

const router = express()

router.get('/display',display)



module.exports = router