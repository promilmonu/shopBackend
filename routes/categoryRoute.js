const category = require("../controllers/categoryController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const categoryRoute = require("express").Router();

categoryRoute.post("/add-category", category.addCategory);

categoryRoute.post(
  "/add-category-image",
  upload.single("category-image"),
  category.createCategoryImage
);

categoryRoute.get("/", category.getCategory);
categoryRoute.put("/:id", authenticateToken, category.updateCategory);
categoryRoute.get("/:id", authenticateToken, category.getByIdCategory);
categoryRoute.delete("/:id", authenticateToken, category.deleteCategory);

module.exports = categoryRoute;
