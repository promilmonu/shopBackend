const products = require("../controllers/productsController");
const productRoute = require("express").Router();
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");

productRoute.post(
  "/add-product-image",
  upload.array("product-image", 4),
  authenticateToken,
  products.addProductImageController
);
productRoute.post("/add-product", authenticateToken, products.addProduct);
productRoute.get("/", products.getProduct);
productRoute.get("/search", products.searchProduct);
productRoute.put("/:id", authenticateToken, products.updateProduct);
productRoute.get("/subcategoryID/:id",  products.getProductBySubCategory);
productRoute.get("/:id", products.getByIdProduct);
productRoute.delete("/:id", authenticateToken, products.deleteProduct);

module.exports = productRoute;
