const { addProductService } = require("../services/productService");
const responseApi = require("../helper/responseApi.ts");
const { getDefaultApiResponse } = require("../utils/globalutils");

exports.addProduct = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const createProduct = await addProductService(req);

    response.status = 200;
    response.success = true;
    response.data = createProduct;
    response.message = "Product successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in addProduct:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Fetching product failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };

    return responseApi.errorResponse(res, response);
  }
};
