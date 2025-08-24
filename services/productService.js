const productModal = require("../models/product.js");
exports.addProductService = async (req) => {
  try {
    const aboutProduct = req.body;
    const saveProduct = await productModal.create(aboutProduct);
    return saveProduct;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getProductService = async (skip, limit) => {
  try {
    const getProduct = await productModal.find().skip(skip).limit(limit);
    const totalCount = await productModal.countDocuments();
    return {getProduct, totalCount};
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdProductService = async (id) => {
  try {
    return await productModal.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.productUpdateService = async (req) => {
  try {
    const { id } = req.params;
    

    const updatedData = await productModal.findByIdAndUpdate(
      id,
    req.body,  
      { new: true, runValidators: true }
    );

    if (!updatedData) throw new Error("Data not found");

    return updatedData;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteProductService = async (res) => {
  try {
    const deleteProduct = await productModal.findByIdAndDelete(res.params.id);
    if (!deleteProduct) {
      throw new Error("about Data not found");
    }
    return deleteProduct;
  } catch (error) {
    throw new Error(error.message);
  }
};
