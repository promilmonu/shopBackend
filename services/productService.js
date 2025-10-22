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

exports.searchProductsService = async (queryParams, skip, limit) => {
  try {
    const { search, minPrice, maxPrice, category, brand } = queryParams || {};

    const filter = {};

    if (search) {
      const regex = new RegExp(search, "i");
      filter.$or = [{ name: regex }, { description: regex }];
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined && minPrice !== null && minPrice !== "") {
        const min = Number(minPrice);
        if (!Number.isNaN(min)) filter.price.$gte = min;
      }
      if (maxPrice !== undefined && maxPrice !== null && maxPrice !== "") {
        const max = Number(maxPrice);
        if (!Number.isNaN(max)) filter.price.$lte = max;
      }
      if (Object.keys(filter.price).length === 0) delete filter.price;
    }

    if (category) filter.category = category;
    if (brand) filter.brand = brand;

    let query = productModal.find(filter);

    if (skip !== undefined && skip !== null) query = query.skip(Number(skip));
    if (limit !== undefined && limit !== null) query = query.limit(Number(limit));

    const products = await query;
    const totalCount = await productModal.countDocuments(filter);
    return { products, totalCount };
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
