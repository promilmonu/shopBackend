const { createSubCategoryService } = require("../services/subCategoryService.js");
const responseApi = require("../helper/responseApi.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
let response = getDefaultApiResponse();
exports.addSubCategory = async (req, res) => {
  try {
    const createSubCategory = await createSubCategoryService(req);
    response.status = 200;
    response.success = true;
    response.data = createSubCategory;
    response.message = "Category successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in addSubCateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Create Sub Category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.createSubCategoryImage = async (req, res) => {
  try {
    const addSubCategoryImage = { files: req.file };
    const files = await uploadResult(
      addSubCategoryImage.files.path,
      "category"
    );
    response.status = 200;
    response.success = true;
    response.data = files;
    response.message = "SubCategory Images successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add Sub Category Image Controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Adding Sub Category image failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};
