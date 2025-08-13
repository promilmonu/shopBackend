const {
  headerService,
  getHeaderService,
  headerUpdateService,
  getByIdHeaderService,
  headerDeleteService,
} = require("../services/headerService");
const responseApi = require("../helper/responseApi.ts");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
exports.createHeaderController = async (req, res) => {
  try {
    const header = await headerService(req);
    responseApi.successResponseWithDataBase(
      res,
      "header data successfull added",
      header
    );
  } catch (error) {
    return responseApi.errorResponse(res, error.message);
  }
};
exports.addHeaderImageController = async (req, res) => {
  try {
    const addHeaderImage = { files: req.file };
    const file = await uploadResult(addHeaderImage.files.path, "headerImage");

    const headerData = {
      headerImage: file.secure_url,
      cloudinaryHeaderImageId: file.public_id,
    };
    res.status(201).json({ data: headerData, status: "Success" });
  } catch (error) {
    res.status(500).json({ error: error, status: error.message });
  }
};
exports.getByIdHeader = async (req, res) => {
  try {
    const singleHeader = await getByIdHeaderService(req.params.id);
    if (!singleHeader) {
      throw new Error("Header not found");
    }
    responseApi.successResponseWithDataBase(
      res,
      "Header Data get by id Successfull",
      [singleHeader]
    );
  } catch (error) {
    responseApi.errorResponse(res, error.message);
  }
};

exports.getHeadersController = async (req, res) => {
  try {
    const headerData = await getHeaderService();
    responseApi.successResponseWithDataBase(
      res,
      "header data fetched successfull",
      headerData
    );
  } catch (error) {
    return responseApi.errorResponse(res, error.message);
  }
};

exports.updateHeaderController = async (req, res) => {
  try {
    const updateHeader = await headerUpdateService(req);
    if (!updateHeader)
      return responseApi.responseNotFound(res, "header data not found");
    responseApi.successResponseWithDataBase(
      res,
      "header data updated successfull",
      updateHeader
    );
  } catch (error) {
    return responseApi.errorResponse(res, error.message);
  }
};

exports.deleteHeaderController = async (req, res) => {
  try {
    const deleteHeader = await headerDeleteService(req);

    responseApi.successResponseWithDataBase(
      res,
      "Header deleted successfully",
      deleteHeader
    );
  } catch (error) {
    responseApi.errorResponse(res, error.message);
  }
};
