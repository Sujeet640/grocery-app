const addProductModels = require("../../Model/addProductModel");

exports.addProducts = async (req, res) => {
  try {
    // req.files is an array of files (since you used .array() in multer)
    const images = req.files.map((file) => file.filename);

    let addProduct = new addProductModels({
      productName: req.body.productName,
      productPrice: Number(req.body.productPrice),
      offerPrice: Number(req.body.offerPrice),
      productImage: images, // array of filenames
      productDescription: req.body.productDescription,
      productCategory: req.body.productCategory,
      isAvailable: req.body.isAvailable === "true" || req.body.isAvailable === true ? true : false

    });

    let product = await addProduct.save();
    res.send({ message: "Product added successfully", product });
  } catch (error) {
    res.status(400).send({ message: error.message || "Validation failed" });
  }
};

exports.getAllProducts = async (req, res) => {
  let db = await addProductModels
    .find()
    .populate("productCategory", "categoryName");
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  db = db.map((item) => ({
    ...item._doc,
    productImage: item.productImage.map(
      (image) => `${baseUrl}/productUploads/${image}`
    ),
  }));
  if (!db) {
    return res.status(404).send({ message: "No products found" });
  }
  res.send(db);
};

exports.deleteProduct = async (req, res) => {
  let productId = req.params.id;
  let db = await addProductModels.deleteOne({ _id: productId });
  res.send(db);
};

// PATCH /api/product/update-availability/:id
exports.updateAvailability = async (req, res) => {
  try {
    let productId = req.params.id;
    let isAvailable = req.body.isAvailable === "true" || req.body.isAvailable === true ? true : false;

    // Find the product by ID and update its availability
    let updatedProduct = await addProductModels.findByIdAndUpdate(
      productId,
      { isAvailable: isAvailable },
      { new: true } // Return the updated document
    );

    if (!updatedProduct) {
      return res.status(404).send({ message: "Product not found" });
    }

    res.send({ message: "Product availability updated successfully", updatedProduct });
    
}catch(error) {
    res.status(400).send({ message: error.message || "Validation failed" });
  }

};

exports.updatedProduct = async (req, res) => {
  try {
    const id = req.params.id;

    // Build update data object
    const updateData = {
      productName: req.body.productName,
      productPrice: Number(req.body.productPrice),
      offerPrice: Number(req.body.offerPrice),
      productDescription: req.body.productDescription,
      productCategory: req.body.productCategory,
      isAvailable:
        req.body.isAvailable === "true" || req.body.isAvailable === true
          ? true
          : false,
    };

    // ✅ Only update images if files are uploaded
    if (req.files && req.files.length > 0) {
      updateData.productImage = req.files.map((file) => file.filename);
    }

    // Perform update
    const db = await addProductModels.findByIdAndUpdate(
      { _id: id },
      updateData,
      { new: true }
    );

    if (!db) {
      return res.status(404).send({ message: "Product not found" });
    }

    // Add full URL for product images
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    if (db.productImage) {
      db.productImage = db.productImage.map(
        (image) => `${baseUrl}/productUploads/${image}`
      );
    }

    res.send({ message: "Product updated successfully", product: db });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).send({ message: "Internal server error" });
  }
};



