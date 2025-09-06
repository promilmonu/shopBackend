const { createBrandervice, getBrandService, getByIdBrandService, brandUpdateService, deleteBrandService } = require("../services/brandService.js");
const responseApi = require("../helper/responseApi.ts");
const {paging} = require("../helper/paging.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
let response = getDefaultApiResponse();
exports.addBrand = async (req, res) => {
  try {
    const createBrand = await createBrandervice(req);
    const result= createBrand?createBrand:null
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Brand successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add brand", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Create brand failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};


exports.getBrand = async (req, res) => {
  try {
const { page, limit, skip } = await paging(req);
    const {getBrand, totalCounts} = await getBrandService(skip, limit);
    const result = getBrand ? getBrand : [];
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get brand successfull";
    response.meta = { timestamp: new Date().toUTCString(), page, limit, skip, totalCounts };
    return responseApi.successResponse(res, response);
    
  } catch (error) {
    console.error("Error in get brand controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get brand failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteBrand = async (req, res) => {
  try {
    const deleteBrand = await deleteBrandService(req);
    const result = deleteBrand ? deleteBrand : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Brand successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in delete Brand:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Deleting brand failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getByIdBrand = async (req, res) => {
  try {
    const singleBrand = await getByIdBrandService(req.params.id);
    if(!singleBrand){
      throw new Error('Data not found')
    }

    const result = singleBrand ? singleBrand : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by id Brand successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id Brand:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id brand failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.updateBrand = async (req, res) => {
  try {
    const updateBrand = await brandUpdateService(req);
    const result = updateBrand ? updateBrand :null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Update brand successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in Update Brand:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Update brand failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

