const brand = require("../controllers/brandController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const brandRoute = require("express").Router();

brandRoute.post("/add-brand", brand.addBrand);
brandRoute.get("/", brand.getBrand);
brandRoute.put("/:id", authenticateToken, brand.updateBrand);
brandRoute.get("/:id", authenticateToken, brand.getByIdBrand);
brandRoute.delete("/:id", authenticateToken, brand.deleteBrand);

module.exports = brandRoute;
