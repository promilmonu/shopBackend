const { addProductService } = require("../services/productService");
const responseApi = require("../helper/responseApi.ts");
const { getDefaultApiResponse } = require("../utils/globalutils");
const { uploadResult } = require("../helper/cloudinaryUpload.js");

exports.addProduct = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const createProduct = await addProductService(req);

    response.status = 200;
    response.success = true;
    response.data = createProduct;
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
    console.log(req);
    const addProductImage = { files: req.files };
    if (!addProductImage.files || addProductImage.files.length === 0) {
      throw new Error("No files uploaded");
    }

    // If req.files is an array, upload each file and collect results
    const uploadedFiles = [];
    for (const file of addProductImage.files) {
      const result = await uploadResult(file.path, "ProductImage");
      uploadedFiles.push({
        productImage: result.secure_url,
        cloudinaryProductImageId: result.public_id,
      });
    }

    // // Use the first file for backward compatibility (if needed)
    // const file = uploadedFiles[0];

    // const productData={
    //   productImage:file.secure_url,
    //   cloudinaryProductImageId:file.public_id
    // }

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
