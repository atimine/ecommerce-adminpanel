const express = require('express')
const orderController = require('./order.controller')
const router = express.Router()

router.get('/', orderController.getOrders)
router.get('/edit', orderController.renderUpdateOrder)

router.post('/', orderController.createOrder)

module.exports = router
