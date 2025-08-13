const subCategory = require("../controllers/subCategoryController");
const upload = require("../utils/upload");
const { authenticateToken } = require('../middlewares/authmiddleware');
const subCategoryRoute = require("express").Router();

subCategoryRoute.post("/add-subcategory", subCategory.addSubCategory);

subCategoryRoute.post(
  "/add-subcategory-image", 
  upload.single("subcategoryImage"), 
  subCategory.createSubCategoryImage
);

// aboutRoute.get("/", category.getAbout);
// aboutRoute.put("/:id", authenticateToken, about.updateAbout);

// aboutRoute.get("/:id", authenticateToken, about.getByIdAbout);
// aboutRoute.delete("/:id",authenticateToken, about.deleteAbout);
module.exports = subCategoryRoute;
