const productModel = require('../../models/product.model')
const categoryModel = require('../../models/category.model')
class ProductController {
	async getProducts(req, res) {
		const categories = await categoryModel.find()
		const products = await productModel.find().populate('category', 'name')
		const modifiedProducts = products.map(product => {
			return {
				id: product._id.toString(),
				name: product.name,
				description: product.description,
				price: product.price,
				image: product.image?.url,
			}
		})
		const modifiedCategories = categories.map(category => {
			return { id: category._id.toString(), name: category.name }
		})

		res.render('products', {
			pageTitle: 'Products',
			pageDescription: 'View and manage all listed products easily.',
			pageCss: 'products',
			pageJs: 'products',
			total: products.length,
			filterLabel: 'All Price', // optional breadcrumb text
			q: '', // current search text
			categories: modifiedCategories,
			priceMin: 0,
			priceMax: 1000, // optional, current custom range
			products: modifiedProducts,
		})
	}

	async renderProductForm(req, res) {
		const categories = await categoryModel.find()
		const modifiedCategories = categories.map(category => {
			return { id: category._id.toString(), name: category.name }
		})

		res.render('product-form', {
			pageTitle: 'Create Product',
			pageDescription: 'View and manage all listed products easily.',
			pageCss: 'product-form',
			pageJs: 'product-form',
			submitLabel: 'Create Product',
			formAction: '/products',
			method: 'POST',
			categories: modifiedCategories,
		})

		// 		{{!--
		//   CREATE:

		// 	  EDIT: same view, add  product: { name, description, price, category, image }
		// 	  and mark the current category with  selected: true  inside categories.
		// The form posts multipart/form-data: fields name, category, price, description, images (file, multiple).
	}

	async createProduct(req, res) {
		const { category } = req.body
		const { filename, mimetype, size } = req.file

		const existingCategory = await categoryModel.findOne({ _id: category })

		if (!existingCategory) return res.render('product-form')

		const result = await productModel.create({
			...req.body,
			image: { url: `/uploads/${filename}`, mimetype, filename, size },
		})

		console.log(result)

		res.redirect('/products/create')
	}

	async renderUpdateProduct(req, res) {
		const id = req.params.id
		const categories = await categoryModel.find()
		const product = await productModel.findOne({ _id: id })
		const modifiedCategories = categories.map(category => {
			if (product.category?.toString() === category?._id.toString()) {
				return {
					id: category?._id.toString(),
					name: category.name,
					selected: true,
				}
			}

			return {
				id: category?._id.toString(),
				name: category.name,
			}
		})

		res.render('product-form', {
			pageTitle: 'Update Product',
			pageDescription: 'View and manage all listed products easily.',
			pageCss: 'product-form',
			pageJs: 'product-form',
			submitLabel: 'Update Product',
			categories: modifiedCategories,
			formAction: `/products/${id}/edit`,
			product: {
				id,
				name: product.name,
				description: product.description,
				price: product.price,
				category: modifiedCategories,
				image: product.image?.url,
			},
		})
	}

	async updateProduct(req, res) {
		const id = req.params.id
		// const { category } = req.body
		// const { filename, mimetype, size } = req.file

		const existingProduct = await productModel.findOne({ _id: id })

		if (!existingProduct) return res.render('product-form')

		// const result = await productModel.create({
		// 	...req.body,
		// 	image: { url: `/uploads/${filename}`, mimetype, filename, size },
		// })

		// console.log(existingCategory)

		res.redirect('/products')
	}

	async deleteProduct(req, res) {
		const id = req.params.id

		const existingProduct = await productModel.findOne({ _id: id })

		if (!existingProduct) return res.render('product-form')

		const result = await productModel.findByIdAndDelete({ _id: id })

		console.log(result)

		res.redirect('/products')
	}
}

module.exports = new ProductController()
