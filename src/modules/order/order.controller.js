const orderModel = require('../../models/order.model')
const userModel = require('../../models/user.model')
class OrderController {
	async getOrders(req, res) {
		// {
		// 	uid: 1,
		// 	id: '#583488/80',
		// 	date: '29 April 2024',
		// 	customer: 'Gail C. Anderson',
		// 	priority: 'Normal',
		// 	total: '$1,230.00',
		// 	paymentStatus: 'Paid',
		// 	paymentClass: 'paid',
		// 	items: 4,
		// 	delivery: '#D-57837678', // or '--'
		// 	status: 'Draft',
		// 	statusClass: 'draft', // draft | packaging | completed | canceled | shipped | delivering | delivered | pending | progress
		// },

		const orders = await orderModel.find().populate('user', 'firstName')

		const modifiedOrders = orders.map(order => {
			return {
				id: order.orderNumber,
				uid: order._id.toString(),
				total: order.totalAmount,
				status: order.status,
				items: order.items.length,
				customer: order.user?.firstName,
				date: order.createdAt.toString().slice(10),
			}
		})

		res.render('orders', {
			pageTitle: 'Orders List',
			pageDescription: 'View and manage all customer orders easily.',
			pageCss: 'orders',
			pageJs: 'orders',
			monthLast: false, // true when "Last Month" is selected
			stats: {
				refund: 490,
				cancel: 241,
				shipped: 630,
				delivering: 170,
				review: 210,
				pendingPayment: 608,
				delivered: 200,
				inProgress: 656,
			},
			orders: modifiedOrders,
			pagination: {
				page: 1,
				pages: 10,
				firstUrl: '',
				prevUrl: '',
				nextUrl: '/orders?page=2',
				lastUrl: '/orders?page=10',
			},
		})
	}

	async renderUpdateOrder(req, res) {
		const orders = await orderModel.find().populate('user', 'firstName')

		res.render('orders-edit', {
			pageTitle: 'Edit Orders',
			pageDescription: 'View and manage all customer orders easily.',
			pageCss: 'orders',
			pageJs: 'orders',
			monthLast: false, // true when "Last Month" is selected
			stats: {
				refund: 490,
				cancel: 241,
				shipped: 630,
				delivering: 170,
				review: 210,
				pendingPayment: 608,
				delivered: 200,
				inProgress: 656,
			},
			orders: [
				{
					id: order.orderNumber,
					uid: order._id.toString(),
					total: order.totalAmount,
					status: order.status,
					items: order.items.length,
					customer: order.user?.firstName,
					date: order.createdAt.toString().slice(10),
				},
			],
			pagination: {
				page: 1,
				pages: 10,
				firstUrl: '',
				prevUrl: '',
				nextUrl: '/orders?page=2',
				lastUrl: '/orders?page=10',
			},
		})
	}

	async createOrder(req, res) {
		const { orderNumber, user } = req.body

		const result = await Promise.all([
			await orderModel.findOne({ orderNumber }),
			await userModel.findOne({ _id: user }),
		])

		if (result[0] !== null && result[1] !== null) return res.redirect('/orders')

		await orderModel.create({ ...req.body })

		res.redirect('/orders')
	}
}

module.exports = new OrderController()
