const express = require('express')
const productController = require('./product.controller')
const upload = require('../../middlewares/upload')
const router = express.Router()

router.get('/', productController.getProducts)
router.get('/create', productController.renderProductForm)

router.post('/', upload, productController.createProduct)

module.exports = router
