const {
  createSizeService,
  getSizeService,
  sizeUpdateService,
  getByIdSizeService,
  deleteSizeService,
  getSizeBySubCategoryIdService
} = require("../services/sizeService.js");
const responseApi = require("../helper/responseApi.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const {paging} = require("../helper/paging.ts");
let response = getDefaultApiResponse();
exports.addSize = async (req, res) => {
  try {
    const createSize = await createSizeService(req);
    const result = createSize ? createSize : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Size successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add size:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Create Size Category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getSize = async (req, res) => {
  try {
    const { page, limit, skip } = await paging(req);
    const {getSize, totalCounts} = await getSizeService(skip, limit);
    const result = getSize ? getSize : [];

    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Size successfully added";
    response.meta = { timestamp: new Date().toUTCString(), page, limit, skip, totalCounts  };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get size:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get size failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteSize = async (req, res) => {
  try {
    const deleteSize = await deleteSizeService(req);
    const result = deleteSize ? deleteSize : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Size successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in deleting size:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Deleting Size failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getByIdSize = async (req, res) => {
  try {
    const singleSize = await getByIdSizeService(req.params.id);
    if (!singleSize) {
      throw new Error("Data not found");
    }

    const result = singleSize ? singleSize : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by id size successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id size:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id size failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.updateSize = async (req, res) => {
  try {
    const updateSize = await sizeUpdateService(req);
    const result = updateSize ? updateSize : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Update size successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in Update size:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Update size failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};


exports.getSizeBySubCategoryId = async (req, res) => {
   
  try {
      
    const subCategories = await getSizeBySubCategoryIdService(
      req.params.id
    );

    if (!subCategories || subCategories.length === 0) {
      response.status = 500;
      response.success = false;
      response.data = [];
      response.error = "Subcategories not found for the given categoryId";
      response.message = "Subcategories not found for the given categoryId";
      return responseApi.errorResponse(res, response);
    }

    const result = subCategories;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Subcategories fetched successfully";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error fetching subcategories by categoryId:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Fetching subcategories failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: { stackTrace: error.stack },
    };
    return responseApi.errorResponse(res, response);
  }
};
