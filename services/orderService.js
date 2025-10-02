const orderModal = require("../models/orderModel.js");
const cartModal = require("../models/cartModel.js");  
exports.addOrderService = async (req) => {
  try {
    const placeOrder = req.body;
    const saveOrder = await orderModal.create(placeOrder);
        await cartModal.deleteMany({ userId: placeOrder.userId });
    return saveOrder;
  } catch (error) {
    throw new Error(error.message);
  }
};
