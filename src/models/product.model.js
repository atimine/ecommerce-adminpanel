const mongoose = require('mongoose')
const { Schema } = mongoose

const ImageSchema = new Schema({
	url: { type: String, required: true },
	fileName: String,
	mimetype: String,
	size: Number,
})

const ProductSchema = new Schema(
	{
		name: { type: String, required: true, minLength: 2, maxLength: 120 },
		description: { type: String, maxLength: 200 },
		image: ImageSchema, // should be array later
		price: { type: Number, default: 0 },
		category: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Category',
			required: true,
		}, // make it array later N:M
		inStock: {
			type: Boolean,
			default: true,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
	},
	{ timestamps: true, autoSearchIndex: true },
)

module.exports = new mongoose.model('Product', ProductSchema)
