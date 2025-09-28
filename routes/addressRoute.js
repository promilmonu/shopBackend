const address = require("../controllers/addressController");
const addressRoute = require("express").Router();

const { authenticateToken } = require("../middlewares/authmiddleware");


addressRoute.post("/add-address", authenticateToken, address.addAddress);
addressRoute.get("/", address.getAddress);
addressRoute.get("/:id", address.getByIdAddress);
addressRoute.put("/:id", authenticateToken, address.updateAddress);
addressRoute.delete("/:id", authenticateToken, address.deleteAddress);

module.exports = addressRoute;
