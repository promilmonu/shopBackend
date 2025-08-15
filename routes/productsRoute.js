const products = require("../controllers/productsController");
const productRoute = require("express").Router();
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");

productRoute.post(
  "/add-product-image",
  upload.array("product-image", 4),
  products.addProductImageController
);
productRoute.post("/add-product", products.addProduct);
productRoute.get("/", products.getProduct);
productRoute.put("/:id", authenticateToken, products.updateProduct);
productRoute.get("/:id", authenticateToken, products.getByIdProduct);
productRoute.delete("/:id", authenticateToken, products.deleteProduct);

module.exports = productRoute;
