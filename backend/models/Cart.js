import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  plantId: { type: String, required: true },
  name: String,
  price: Number,
  quantity: { type: Number, default: 1 }
});

const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [cartItemSchema]
});

export default mongoose.model('Cart', cartSchema);