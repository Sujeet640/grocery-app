const Category = require("../../Model/CategoreyModel");

exports.addCategorey = async (req, res) => {
  try {
    const { categoryName, categoryDesc } = req.body;

    // ✅ Validate required fields
    if (!categoryName || !categoryDesc || !req.file) {
      return res.status(400).json({
        status: false,
        message: "All fields and image are required.",
      });
    }

    // ✅ Check if category already exists
    const existingCategory = await Category.findOne({ categoryName });
    if (existingCategory) {
      return res.status(400).json({
        status: false,
        message: "Category already exists",
      });
    }

    // ✅ Create new category
    const newCategory = new Category({
      categoryName,
      categoryDesc,
      categoryImage: req.file.filename,
    });

    await newCategory.save();

    res.status(200).json({
      status: true,
      message: "Category added successfully.",
    });

  } catch (error) {
    console.error("❌ Error adding category:", error.message);
    res.status(500).json({
      status: false,
      message: "Category not added.",
      error: error.message,
    });
  }
};

exports.getCategory = async (req, res) => {
  const db = await Category.find();

  const baseUrl = `${req.protocol}://${req.get("host")}`;

  const formattedData = db.map((item) => ({
    ...item._doc,
    categoryImage: `${baseUrl}/uploads/${item.categoryImage}`,
  }));

  res.status(200).json(formattedData);
};


exports.deleteCategory = async (req, res) => {
  // let id = req.params.id;
  let db = await Category.deleteOne({_id: req.params.id});
  res.send(db)
}

exports.updateCategory = async (req, res) => {
  try {
    const { categoryName, categoryDesc } = req.body;
    const categoryId = req.params.id;

    // ✅ Validate required fields
    if (!categoryName || !categoryDesc) {
      return res.status(400).json({
        status: false,
        message: "Category name and description are required.",
      });
    }

    // ✅ Find and update the category
    const updatedCategory = await Category.findByIdAndUpdate(
      categoryId,
      {
        categoryName,
        categoryDesc,
        ...(req.file && { categoryImage: req.file.filename }), // Update image only if provided
      },
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({
        status: false,
        message: "Category not found.",
      });
    }
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    updatedCategory._doc.categoryImage = `${baseUrl}/uploads/${updatedCategory.categoryImage}`;

    res.status(200).json({
      status: true,
      message: "Category updated successfully.",
      data: updatedCategory,
    });

  } catch (error) {
    console.error("❌ Error updating category:", error.message);
    res.status(500).json({
      status: false,
      message: "Category not updated.",
      error: error.message,
    });
  }
};