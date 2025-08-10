const productModal = require("../models/product.js");
exports.addProductService = async (req) => {
  try {
    const aboutData = req.body;
    const saveProduct = await productModal.create(aboutData);
    return saveProduct;
  } catch (error) {
    throw new Error(error.message);
  }
};
