const {display , create} = require('../controllers/product')
const express = require('express')

const router = express()

router.get('/display',display)
router.post('/create',create)


module.exports = router