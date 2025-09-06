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
    let query = productModal.find();

    if (skip !== undefined && skip !== null) {
      query = query.skip(Number(skip));
    }
    if (limit !== undefined && limit !== null) {
      query = query.limit(Number(limit));
    }

    const getProduct = await query;
    const totalCount = await productModal.countDocuments();

    return { getProduct, totalCount };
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
exports.getProductBySubCategoryService = async (id, skip, limit) => {
  try {
    let query = productModal.find({ subcategory: id });

    if (skip !== undefined && skip !== null) {
      query = query.skip(Number(skip));
    }

    if (limit !== undefined && limit !== null) {
      query = query.limit(Number(limit));
    }

    const getProductBySubCategory = await query;

    const totalCount = await productModal.countDocuments({ subcategory: id });

    return { getProductBySubCategory, totalCount };
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.productUpdateService = async (req) => {
  try {
    const { id } = req.params;

    const updatedData = await productModal.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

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
