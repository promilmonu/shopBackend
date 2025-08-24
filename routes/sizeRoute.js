const size = require("../controllers/sizeController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const sizeRoute = require("express").Router();

sizeRoute.post("/add-size", authenticateToken, size.addSize);
sizeRoute.get("/", size.getSize);
sizeRoute.put("/:id", authenticateToken, size.updateSize);
sizeRoute.get("/:id", size.getByIdSize);
sizeRoute.delete("/:id", authenticateToken, size.deleteSize);

sizeRoute.get(
  "/subcategoryId/:id",
  authenticateToken,
  size.getSizeBySubCategoryId
);

module.exports = sizeRoute;
