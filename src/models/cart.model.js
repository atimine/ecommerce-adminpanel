const mongoose = require('mongoose')
const { Schema } = mongoose

const ItemsSchema = new Schema({
	product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
	name: String,
	price: Number,
	quantity: Number,
})

const CartSchema = new Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User',
			unique: true,
			required: true,
		},
		items: [ItemsSchema],
	},
	{ timestamps: true, autoSearchIndex: true },
)

module.exports = new mongoose.model('Cart', CartSchema)
