const  products = require('../controllers/productsController');
const product = require('../models/product');
const productRoute = require('express').Router();
const upload = require("../utils/upload");

productRoute.post("/add-product", products.addProduct);

productRoute.post('/add-product-image', upload.array('product-image', 4),  products.addProductImageController);

module.exports = productRoute;



