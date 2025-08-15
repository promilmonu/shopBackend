const subCategory = require("../controllers/subCategoryController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const subCategoryRoute = require("express").Router();

subCategoryRoute.post("/add-subcategory", subCategory.addSubCategory);

subCategoryRoute.post(
  "/add-subcategory-image",
  upload.single("subcategory-Image"),
  subCategory.createSubCategoryImage
);
subCategoryRoute.get("/", subCategory.getSubCategory);
subCategoryRoute.put("/:id", authenticateToken, subCategory.updateSubCategory);
subCategoryRoute.get("/:id", authenticateToken, subCategory.getByIdSubCategory);
subCategoryRoute.get("/categoryId/:id", authenticateToken, subCategory.getSubCategoriesByCategoryId);
subCategoryRoute.delete(
  "/:id",
  authenticateToken,
  subCategory.deleteSubCategory
);

module.exports = subCategoryRoute;
