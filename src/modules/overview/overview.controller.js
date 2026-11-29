class OverviewController {
	async getOverviewInfo(req, res) {
		// const result = new Promise.all([])

		res.render('overview', {
			layout: 'main',
			pageTitle: 'Hi, Adham! Welcome back.',
			pageDescription:
				'Manage inventory, analyze data, and track orders with ease.',
			pageCss: 'overview',
		})
	}
}

module.exports = new OverviewController()
