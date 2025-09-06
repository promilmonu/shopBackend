const {
  createCategoryService,
  getByIdCategoryService,
  deleteCategoryService,
  getCategoryService,
  categoryUpdateService,
} = require("../services/categoryService");
const responseApi = require("../helper/responseApi.ts");
const {paging} = require("../helper/paging.ts");
const { getDefaultApiResponse } = require("../utils/globalutils");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
let response = getDefaultApiResponse();
exports.addCategory = async (req, res) => {
  try {
    const createCategory = await createCategoryService(req);
    const result = createCategory ? createCategory : null;

    response.status = 200;
    response.success = true;
    response.data = result;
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
    const result = files ? files : null;
    response.status = 200;
    response.success = true;
    response.data = result;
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
    const { page, limit, skip } = await paging(req);
    const {getCategory, totalCounts} = await getCategoryService(skip, limit);
    const result = getCategory ? getCategory : [];

    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Category Images successfully added";
    response.meta = { timestamp: new Date().toUTCString(), page, limit, skip, totalCounts };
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
    const result = deleteCategory ? deleteCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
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
    if (!singleCategory) {
      throw new Error("Data not found");
    }

    const result = singleCategory ? singleCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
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
    const result = updateCategory ? updateCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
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
