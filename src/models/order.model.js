const mongoose = require('mongoose')
const { Schema } = mongoose

const OrderItemsSchema = new Schema({
	product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
	name: String,
	price: Number,
	quantity: Number,
})

const LocationSchema = new Schema(
	{
		lat: { type: Number, required: true },
		lang: { type: Number, required: true },
	},
	{ _id: false },
)

const OrderSchema = new Schema(
	{
		orderNumber: { type: String, unique: true },
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
		items: [OrderItemsSchema],
		totalAmount: { type: Number, required: true },
		location: { type: LocationSchema }, //required: true
		status: {
			type: String,
			enum: [
				'NEW',
				'CONFIRMED',
				'ASSIGNED',
				'ON_THE_WAY',
				'DELIVERED',
				'CANCELLED',
			],
			default: 'NEW',
		},
		courier: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Courier',
		},
	},
	{ timestamps: true, autoSearchIndex: true },
)

module.exports = new mongoose.model('Order', OrderSchema)
