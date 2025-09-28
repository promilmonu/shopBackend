const express = require("express");
const { placeOrder } = require("../controllers/orderController");
const { authenticateToken } = require("../middlewares/authmiddleware");

const orderRoute = express.Router();

orderRoute.post("/place-order", authenticateToken, placeOrder);

module.exports = orderRoute;