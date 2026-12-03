const express = require('express')
const productController = require('./product.controller')
const upload = require('../../middlewares/upload')
const router = express.Router()

router.get('/', productController.getProducts)
router.get('/create', productController.renderProductForm)
router.get('/:id/edit', productController.renderUpdateProduct)

router.post('/', upload, productController.createProduct)

router.post('/:id/edit', upload, productController.updateProduct)

router.delete('/:id/delete', upload, productController.deleteProduct)

module.exports = router
