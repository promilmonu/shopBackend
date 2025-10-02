const { addOrderService } = require("../services/orderService.js");
const responseApi = require("../helper/responseApi.ts");

const { getDefaultApiResponse } = require("../utils/globalutils.js");

exports.placeOrder = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const createOrder = await addOrderService(req);
    const result = createOrder ? createOrder : null;

    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Place Order successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add order:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Fetching order failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };

    return responseApi.errorResponse(res, response);
  }
};
