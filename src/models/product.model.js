const mongoose = require('mongoose')
const { Schema } = mongoose

const ImageSchema = new Schema({
	url: String,
	fileName: String,
	mimetype: String,
	size: Number,
})

const ProductSchema = new Schema(
	{
		name: { type: String, required: true, minLength: 2, maxLength: 120 },
		description: { type: String, maxLength: 200 },
		image: [ImageSchema],
		price: { type: Number, default: 0 },
		telegramId: { type: String, unique: true },
		category: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: 'Category',
				required: true,
			},
		],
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
