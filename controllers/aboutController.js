const {
  aboutUpdateService,
  aboutDeleteService,
  aboutCreateService,
  getAboutService,
  getByIdAboutService,
} = require("../services/aboutService");
const responseApi = require("../helper/responseApi.ts");
const { uploadResult } = require("../helper/cloudinaryUpload.js");
const cloudinary = require("cloudinary").v2;

exports.createAbout = async (req, res) => {
  try {
    const createAbout = await aboutCreateService(req);
    responseApi.successResponseWithDataBase(
      res,
      "header data successfull added",
      createAbout
    );
  } catch (error) {
    return responseApi.errorResponse(res, error.message);
  }
};

exports.createAboutImage = async (req, res) => {
  try {
    const addAboutImage = { files: req.file };
    const files= await uploadResult(addAboutImage.files.path, "about");
   
    res.status(201).json({ data: files.secure_url, status: "Success" });
  } catch (error) {
    res.status(500).json({ error: error, status: error.message });
  }
};



exports.getAbout = async (req, res) => {
  try {
    const getAbout = await getAboutService();
    responseApi.successResponseWithDataBase(
      res,
      "about data successfull fetched",
      getAbout
    );
  } catch (error) {
    return responseApi.errorResponse(res, error.message);
  }
};



exports.getByIdAbout = async (req, res) => {
  try {
    const singleAbout = await getByIdAboutService(req.params.id);
    if (!singleAbout) {
      throw new Error("data not found");
    }
    responseApi.successResponseWithDataBase(
      res,
      "about Data get by id Successfull",
      [singleAbout]
    );
  } catch (error) {
    responseApi.errorResponse(res, error.message);
  }
};

exports.updateAbout = async (req, res) => {
  try {
    const updateData = await aboutUpdateService(req);

    responseApi.successResponseWithDataBase(
      res,
      "about Data updated Successfull",
      updateData
    );
  } catch (error) {
    responseApi.errorResponse(res, error.message);
  }
};

exports.deleteAbout = async (req, res) => {
  try {
    const deleteAbout = await aboutDeleteService(req);

    responseApi.successResponseWithDataBase(res, "deleted", deleteAbout);
  } catch (error) {
    responseApi.errorResponse(res, error.message);
  }
};
