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

exports.getProductService = async () => {
  try {
    const getProduct = await productModal.find();

    return getProduct;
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
    const { value, text } = req.body;

    const updatedData = await productModal.findByIdAndUpdate(
      id,
      {
        text: text,
        value: value?.trim(),
      },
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
