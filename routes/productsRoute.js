const  products = require('../controllers/productsController')
const productRoute = require('express').Router();
productRoute.post("/add-product", products.addProduct);
module.exports = productRoute;