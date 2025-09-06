const cart = require("../controllers/cartController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const cartRoute = require("express").Router();

cartRoute.post("/add-cart", cart.addCart);
cartRoute.get("/", cart.getCart);
cartRoute.put("/:id", authenticateToken, cart.updateCart);
cartRoute.get("/:id", cart.getByIdCart);
cartRoute.delete("/:id", authenticateToken, cart.deleteCart);

module.exports = cartRoute;