// const { default: mongoose } = require("mongoose");

// const OrderSchema = new mongoose.Schema({
//     userId: {
//       type: String,
//       required: true,
//       ref:'SignUp'
//     },
//     items:[{
//         product:{type:String, required:true , ref:'Cart'},
//         quantity:{type:String, required:true },
//     }],
//     amount:{type:Number, required:true },
//     address:{type:String, required:true,ref:"address" },
//     status:{type:String, default:'Order Placed' },
//     paymentType:{type:String, required:true },
//     isPaid:{type:Boolean, required:true },
// }, { timestamps: true });

// let orderCollection = mongoose.model("Order", OrderSchema);

// module.exports = orderCollection;
const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "SignUp",
    },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Cart" },
        productName: { type: String, required: true },
        // ProductPrice: { type: String, required: true },
        offerPrice: { type: String, required: true },
        productImage: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }, // ✅ must be included
      },
    ],
    amount: {
      type: Number,
      required: true,
    },
    address: {
      type: Object,
      required: true,
    },
    paymentType: {
      type: String,
      enum: ["COD", "Online"],
      required: true,
    },
    status: {
      type: String,
      default: "Order Placed",
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

let orderCollection = mongoose.model("Order", OrderSchema);
module.exports = orderCollection;