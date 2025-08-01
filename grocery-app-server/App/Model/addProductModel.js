const { default: mongoose } = require("mongoose");

let addProductModel = new mongoose.Schema(
  {
    productName: {
      type: String,
      // required: true
    },
    productPrice: {
      type: Number,
      // required: true
    },
    offerPrice: {
      type: Number,
      // required: true
    },
    productImage: {
      type: [String], // ✅ Corrected: array of strings
      // required: true
    },
    productDescription: {
      type: String,
      // required: true
    },
    productCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const addProductModels = mongoose.model("addProduct", addProductModel);

module.exports = addProductModels;
