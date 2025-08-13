const { createCategoryService, getByIdCategoryService, deleteCategoryService, getCategoryService, categoryUpdateService } = require("../services/categoryService");
const responseApi = require("../helper/responseApi.ts");
const { getDefaultApiResponse } = require("../utils/globalutils");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
let response = getDefaultApiResponse();
exports.addCategory = async (req, res) => {
  try {
    const createCategory = await createCategoryService(req);
    response.status = 200;
    response.success = true;
    response.data = createCategory;
    response.message = "Category successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in addCateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Create category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.createCategoryImage = async (req, res) => {
  try {
    const addCategoryImage = { files: req.file };
    const files = await uploadResult(addCategoryImage.files.path, "category");
    response.status = 200;
    response.success = true;
    response.data = files;
    response.message = "Category Images successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in addProductImageController:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Adding category image failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getCategory = async (req, res) => {
  try {
    const getCategory = await getCategoryService();

    response.status = 200;
    response.success = true;
    response.data = getCategory;
    response.message = "Category Images successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
    
  } catch (error) {
    
    console.error("Error in get category controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const deleteCategory = await deleteCategoryService(req);
    response.status = 200;
    response.success = true;
    response.data = deleteCategory;
    response.message = "Category successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in delete Cateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Create category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getByIdCategory = async (req, res) => {
  try {
    const singleCategory = await getByIdCategoryService(req.params.id);
    if(!singleCategory){
      throw new Error('Data not found')
    }
    response.status = 200;
    response.success = true;
    response.data = singleCategory;
    response.message = "Get by id Category successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id Cateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const updateCategory = await categoryUpdateService(req);
    
    response.status = 200;
    response.success = true;
    response.data = updateCategory;
    response.message = "Update Category successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in Update Cateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Update category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

