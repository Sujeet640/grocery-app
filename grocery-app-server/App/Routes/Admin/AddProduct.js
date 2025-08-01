let express = require('express');
const { addProducts, getAllProducts, deleteProduct, updateAvailability, updatedProduct } = require('../../Contoller/Admin/addProductController');
const multer = require('multer');

let addProduct = express.Router();
// 
// const multer = require('multer');

// Setup for disk storage
let productUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'productUploads'); // ✅ Folder where images will be saved
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname); // ✅ Unique filename
    }
  })
});


addProduct.post(
  '/add-product',
  productUpload.array("productImage", 4), // ✅ Key must match frontend and allow up to 4 images
  addProducts
);

addProduct.get('/get-all-products', getAllProducts);
addProduct.get('/delete-products/:id', deleteProduct);
addProduct.put('/update-product/:id', updateAvailability);
addProduct.put("/update-product-detail/:id", productUpload.array("productImage", 4),updatedProduct);


module.exports = addProduct;