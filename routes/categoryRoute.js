const category = require("../controllers/categoryController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const categoryRoute = require("express").Router();

categoryRoute.post("/add-category", authenticateToken, category.addCategory);

categoryRoute.post(
  "/add-category-image",
  upload.single("category-image"),
  authenticateToken,
  category.createCategoryImage
);

categoryRoute.get("/", category.getCategory);
categoryRoute.put("/:id", authenticateToken, category.updateCategory);
categoryRoute.get("/:id", category.getByIdCategory);
categoryRoute.delete("/:id", authenticateToken, category.deleteCategory);

module.exports = categoryRoute;
