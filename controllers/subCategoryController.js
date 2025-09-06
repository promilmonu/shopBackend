const {
  createSubCategoryService,
  getSubCategoryService,
  getSubCategoriesByCategoryIdService,
  SubCategoryUpdateService,
  getByIdSubCategoryService,
  deleteSubCategoryService,
} = require("../services/subCategoryService.js");
const responseApi = require("../helper/responseApi.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const {paging} = require("../helper/paging.ts");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
let response = getDefaultApiResponse();
exports.addSubCategory = async (req, res) => {
  try {
    const createSubCategory = await createSubCategoryService(req);
    const result = createSubCategory ? createSubCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Sub Category successfully added";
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
      "subcategory"
    );
    const result = files ? files : null;
    response.status = 200;
    response.success = true;
    response.data = result;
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
// /////////

exports.getSubCategory = async (req, res) => {
  try {
    const { page, limit, skip } = await paging(req);
     const {getsubCategory, totalCounts} = await getSubCategoryService(skip, limit);
    const result = getsubCategory ? getsubCategory : [];
 
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Sub Category Images successfully added";
    response.meta = { timestamp: new Date().toUTCString(), page, limit, skip, totalCounts};
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get sub category controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get sub category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteSubCategory = async (req, res) => {
  try {
    const deleteSubCategory = await deleteSubCategoryService(req);
    const result = deleteSubCategory ? deleteSubCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Sub Category successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in delete Sub Cateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Create Sub category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getByIdSubCategory = async (req, res) => {
  try {
    const singleSubCategory = await getByIdSubCategoryService(req.params.id);
    if (!singleSubCategory) {
      throw new Error("Data not found");
    }

    const result = singleSubCategory ? singleSubCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by id Sub Category successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id Sub Cateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id Sub category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getSubCategoriesByCategoryId = async (req, res) => {
   
  try {
      
    const subCategories = await getSubCategoriesByCategoryIdService(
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

exports.updateSubCategory = async (req, res) => {
  try {
    const updateSubCategory = await SubCategoryUpdateService(req);
    const result = updateSubCategory ? updateSubCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Update Sub Category successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in Update Sub Cateogory:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Update Sub category failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};
