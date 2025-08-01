let express = require("express");
const { addCategorey, getCategory, updateCategory, deleteCategory } = require("../../Contoller/Admin/CategoreyController");
const multer = require("multer");
let CatRouter = express.Router();

let upload = multer({
  storage: multer.diskStorage({
    destination: function(req, file, cb){
      cb(null, "uploads");
    },
    filename:function(req, file, cb) {
      cb(null, Date.now() + file.originalname);
    },
  }),
});

CatRouter.post("/add-categorey", upload.single("categoryImage"), addCategorey);
CatRouter.get("/get-categorey",  getCategory);
CatRouter.get("/delete-category/:id", deleteCategory);
CatRouter.put("/update-category/:id", upload.single("categoryImage"), updateCategory);



module.exports = CatRouter;
