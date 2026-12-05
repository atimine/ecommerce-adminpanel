const courierModel = require('../../models/courier.model')

class CourierController {
	async getCouriers(req, res) {
		// {
		// 			location: 'Chilonzor, Tashkent',
		// 		},
		const couriers = await courierModel.find()
		const modifiedCouriers = couriers.map(courier => {
			const initialFirst = courier.name.charAt(0)
			const initialSecond = courier.name.charAt(courier.name.search(' ') + 1) // coming word shoulb be trim in the string method

			return {
				id: courier._id.toString(),
				name: courier.name,
				initials: `${initialFirst}${initialSecond}`,
				phone: courier.phone,
				telegramId: courier.telegramId,
				blocked: courier.isConnected,
			}
		})

		res.render('courier', {
			pageTitle: 'Couriers',
			pageDescription: 'View and manage all your couriers easily.',
			searchPlaceholder: 'Search courier...',
			searchAction: '/couriers',
			q: '',
			pageCss: 'people',
			pageJs: 'people',
			total: couriers.length,
			couriers: modifiedCouriers,
			pagination: {
				page: 1,
				pages: 3,
				firstUrl: '',
				prevUrl: '',
				nextUrl: '/couriers?page=2',
				lastUrl: '/couriers?page=3',
			},
		})
	}

	async getHistory(req, res) {
		res.render('courier-history', {
			pageTitle: 'Courier History',
			pageDescription: 'See how many orders each courier has completed.',
			searchPlaceholder: 'Search courier...',
			searchAction: '/couriers/history',
			q: '',
			pageCss: 'people',
			pageJs: 'orders', // orders.js only submits the period filter
			periodLast: false,
			periodAll: false, // both false = "This Month"
			totalCompleted: 1284,
			couriers: [
				{
					// sorted by completed, highest first
					rank: 1,
					top: true, // top: true highlights the first three
					name: 'Jasur Toshmatov',
					initials: 'JT',
					phone: '+998 90 123 45 67',
					completed: 214,
					percent: 100, // percent = completed / highest completed * 100
				},
			],
			pagination: {
				page: 1,
				pages: 2,
				firstUrl: '',
				prevUrl: '',
				nextUrl: '/couriers/history?page=2',
				lastUrl: '/couriers/history?page=2',
			},
		})
	}

	async registerCourier(req, res) {
		const { telegramId } = req.body

		const existingCourier = await courierModel.findOne({ telegramId })

		if (existingCourier) return res.render('courier')

		await courierModel.create({ ...req.body })

		res.redirect('courier')
	}
}

module.exports = new CourierController()
