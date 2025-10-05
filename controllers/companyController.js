const {
  addCompanyService,
  getCompanyService,
  deleteCompanyService,
  getByIdCompanyService,
  companyUpdateService,
  
} = require("../services/companyService.js");
const responseApi = require("../helper/responseApi.ts");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const { uploadResult } = require("../helper/cloudinaryUpload.js");

exports.addCompany = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const createCompany = await addCompanyService(req);
    const result = createCompany ? createCompany : null;

    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Company successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add Company:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Fetching company failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };

    return responseApi.errorResponse(res, response);
  }
};

exports.addCompanyLogoController = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    
       const addCompanyLogo = { files: req.file };
    const files = await uploadResult(addCompanyLogo.files.path, "companyLogo");
    const result = files ? files : null;
    
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "company Logo successfully added";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in add company logo:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Adding comapny image failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getCompany = async (req, res) => {
  
  let response = getDefaultApiResponse();
  try {
    const {getCompany} = await getCompanyService();
    const result = getCompany ? getCompany : [];
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get Company successfull";
    response.meta = {   timestamp: new Date().toUTCString(), };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get company controller:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "get company failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.deleteCompany = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const deleteCompany = await deleteCompanyService(req);
    const result = deleteCompany ? deleteCompany : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Company successfully deleted";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in company Product:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Deleting company failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};

exports.getByIdCompany = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const singleCompany = await getByIdCompanyService(req.params.id);
    if (!singleCompany) {
      throw new Error("Company not found");
    }

    const result = singleCompany ? singleCompany : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Get by id Company successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in get by id Company:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Get by id Company failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};


exports.companyUpdate = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const updateCompany = await companyUpdateService(req);
    const result = updateCompany ? updateCompany : null;
    response.status = 200;
    response.success = true;
    response.data = result;
    response.message = "Update Company successfull";
    response.meta = { timestamp: new Date().toUTCString() };
    return responseApi.successResponse(res, response);
  } catch (error) {
    console.error("Error in Update Company:", error);
    response.status = 500;
    response.success = false;
    response.data = null;
    response.error = error.message;
    response.message = "Update Company failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
      errorData: {
        stackTrace: error.stack,
      },
    };
    return responseApi.errorResponse(res, response);
  }
};
