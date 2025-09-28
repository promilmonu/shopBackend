const {
  addAddressService,
  getAddressService,
  getByIdAddressService,
  addressUpdateService,
  deleteAddressService,
  deleteAddresService,
  addresUpdateService,
} = require("../services/addressService.js");
const responseApi = require("../helper/responseApi.ts");
const { paging } = require("../helper/paging.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const { uploadResult } = require("../helper/cloudinaryUpload.js");

exports.addAddress = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const createAddress = await addAddressService(req);
    const result = createAddress ? createAddress : null;

    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Address successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add address:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Fetching address failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };

    return responseApi.errorResponse(res, response);
  }
};


exports.getAddress = async (req, res) => {
  
  let response = getDefaultApiResponse();
  try {
    const {getAddress} = await getAddressService();
    const result = getAddress ? getAddress : [];
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get address successfull";
    response.meta = {  };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get address controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get address failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};
exports.getByIdAddress = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const singleProduct = await getByIdAddressService(req.params.id);
    if (!singleProduct) {
      throw new Error("product not found");
    }

    const result = singleProduct ? singleProduct : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by id address successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id addresss:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id addresss failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.updateAddress = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const updateProduct = await addressUpdateService(req);
    const result = updateProduct ? updateProduct : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Update product successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in Update product:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Update product failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteAddress = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const deleteAddress = await deleteAddressService(req);
    const result = deleteAddress ? deleteAddress : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Address successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in delete address:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Deleting address failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};