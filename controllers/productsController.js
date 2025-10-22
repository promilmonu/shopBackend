const {
  addProductService,
  getProductService,
  deleteProductService,
  getByIdProductService,
  productUpdateService,
  getProductBySubCategoryService,
  searchProductsService
} = require("../services/productService");
const responseApi = require("../helper/responseApi.ts");
const {paging} = require("../helper/paging.ts");
const { getDefaultApiResponse } = require("../utils/globalutils");
const { uploadResult } = require("../helper/cloudinaryUpload.js");

exports.addProduct = async (req, res) => {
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

exports.addProductImageController = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const addProductImage = { files: req.files };
    if (!addProductImage.files || addProductImage.files.length === 0) {
      throw new Error("No files uploaded");
    }

    const uploadedFiles = [];
    for (const file of addProductImage.files) {
      const result = await uploadResult(file.path, "ProductImage");
      uploadedFiles.push({
        productImage: result.secure_url,
        cloudinaryProductImageId: result.public_id,
      });
    }

    response.status = 200;
    response.success = true;
    response.data = uploadedFiles;
    response.message = "Product Images successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in addProductImageController:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Adding product image failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getProduct = async (req, res) => {
  const { page, limit, skip } = await paging(req);
  let response = getDefaultApiResponse();
  try {
    const {getProduct, totalCount} = await getProductService(skip, limit);
    const result = getProduct ? getProduct : [];
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get Product successfull";
    response.meta = {   page, limit, skip, totalCount,timestamp: new Date().toUTCString(), };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get product controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get product failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteProduct = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const deleteProduct = await deleteProductService(req);
    const result = deleteProduct ? deleteProduct : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Product successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in delete Product:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Deleting product failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getByIdProduct = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const singleProduct = await getByIdProductService(req.params.id);
    if (!singleProduct) {
      throw new Error("product not found");
    }

    const result = singleProduct ? singleProduct : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by id product successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id Product:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id product failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getProductBySubCategory = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const { page, limit, skip } = await paging(req);
    const {getProductBySubCategory, totalCount} = await getProductBySubCategoryService(req.params.id, skip, limit);
    if (!getProductBySubCategory) {
      throw new Error("product not found");
    }

    const result = getProductBySubCategory ? getProductBySubCategory : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by subcategory product successfull";
    response.meta = {   page, limit, skip, totalCount,timestamp: new Date().toUTCString(), };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by subcategory Product:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by subcategory product failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.updateProduct = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const updateProduct = await productUpdateService(req);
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

exports.searchProduct = async (req, res) => {
  
  let response = getDefaultApiResponse();
  try {
    const { page, limit, skip } = await paging(req);
    const { products, totalCount } = await searchProductsService(req.query, skip, limit);
    const result = products ? products : [];
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Search products successful";
    response.meta = { page, limit, skip, totalCount, timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in search product:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Search product failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};
