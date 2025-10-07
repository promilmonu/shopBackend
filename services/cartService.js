const cartModal = require("../models/cartModel.js");
const productModal = require("../models/product.js");
exports.addCartService = async (req) => {
  try {
    const cart = req.body;
    const saveCart = await cartModal.create(cart);
    return saveCart;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getCartService = async (skip, limit) => {
  try {
    let query = cartModal.find().populate("product");

     if (skip !== undefined && skip !== null) {
      query = query.skip(Number(skip));
    }
    if (limit !== undefined && limit !== null) {
      query = query.limit(Number(limit));
    }

    const getCart = await query;
    const totalCount = await cartModal.countDocuments();

    return { getCart, totalCount };
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdCartService = async (id) => {
  try {
    return await cartModal.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.cartUpdateService = async (req) => {
  try {
    const { id } = req.params;

    const updatedData = await cartModal.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedData) throw new Error("Data not found");

    return updatedData;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteCartService = async (res) => {
  try {
    const deleteCart = await cartModal.findByIdAndDelete(res.params.id);

    const totalDocs=await cartModal.countDocuments()
    if (!deleteCart) {
      throw new Error("cart Data not found");
    }
    return {deleteCart, totalDocs};
  } catch (error) {
    throw new Error(error.message);
  }
};
