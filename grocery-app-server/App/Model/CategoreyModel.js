const { default: mongoose } = require("mongoose");

let categoryModel =new mongoose.Schema({
    categoryName: {
        type: String,
        required: true,
        unique: true
    },
    categoryDesc: {
        type: String,
        required: true
    },
    categoryImage: {
        type: String,
        required: true
    }
}, { timestamps: true });

let Category = mongoose.model('Category', categoryModel);
module.exports = Category;