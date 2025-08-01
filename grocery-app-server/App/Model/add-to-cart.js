// models/CartModel.js
const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  productId: mongoose.Schema.Types.ObjectId,
  productName: String,
  productImage: String,
  productPrice: Number,
  offerPrice: Number,
  quantity: Number,
});

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "signUp", // reference to User model
      required: true,
    },
    cartItems: [cartItemSchema],
  },
  { timestamps: true }
);

const cartCollection = mongoose.model("Cart", cartSchema);

module.exports = cartCollection;
