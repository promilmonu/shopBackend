const UserModel = require("../models/userModels");
const responseApi = require("../helper/responseApi.ts");
const jwtUtils = require("../utils/jwtUtils.js");

exports.registerService = async (userPayload) => {
  try {
    const saveUser = await UserModel.create(userPayload);
    return saveUser;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.loginService = async (req) => {
  try {
    const { email } = req.body;
    const existingUser = await UserModel.findOne({ email });
     
    return existingUser;
  } catch (error) {
    throw new Error(error.message);
  }
};
