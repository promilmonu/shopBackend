const {
  addProductService,
  
} = require("../services/productService.js");
const responseApi = require("../helper/responseApi.ts");
const {paging} = require("../helper/paging.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const { uploadResult } = require("../helper/cloudinaryUpload.js");

exports.placeOrder = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const createProduct = await addProductService(req);
    const result = createProduct ? createProduct : null;

    response.status = 200;
    response.success = true;
    response.data = result;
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
