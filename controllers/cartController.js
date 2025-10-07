const {
  addCartService,
  getCartService,
  getByIdCartService,
  cartUpdateService,
  deleteCartService,
} = require("../services/cartService.js");
const responseApi = require("../helper/responseApi.ts");
const { paging } = require("../helper/paging.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
let response = getDefaultApiResponse();

exports.addCart = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const createCart = await addCartService(req);
    const result = createCart ? createCart : null;

    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Cart successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add cart:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Fetching cart failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };

    return responseApi.errorResponse(res, response);
  }
};

exports.getCart = async (req, res) => {
  try {
    const { page, limit, skip } = await paging(req);
    const { getCart, totalCounts } = await getCartService(skip, limit);
    const result = getCart ? getCart : [];
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get cart successfull";
    response.meta = {
      timestamp: new Date().toUTCString(),
      page,
      limit,
      skip,
      totalCounts,
    };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get cart controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get cart failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteCart = async (req, res) => {
  try {
    const {deleteCart, cartItems} = await deleteCartService(req);
    const result = deleteCart ? deleteCart : null;
    response.status = 200;
    response.success = true;
    response.data = {result, cartItems};
    response.message = "Cart successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in delete Cart:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Deleting Cart failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getByIdCart = async (req, res) => {
  try {
    const singleBrand = await getByIdCartService(req.params.id);
    if (!singleBrand) {
      throw new Error("Data not found");
    }

    const result = singleBrand ? singleBrand : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by id Cart successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id Cart:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id Cart failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.updateCart = async (req, res) => {
  try {
    const updateBrand = await cartUpdateService(req);
    const result = updateBrand ? updateBrand : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Update cart successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in Update cart:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Update cart failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};
