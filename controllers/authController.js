const UserModel = require("../models/userModels");
const { registerService, loginService } = require("../services/authServices");
const { successResponse, errorResponse } = require("../helper/responseApi.ts");
const bcrypt = require("bcrypt");
const jwtUtils = require("../utils/jwtUtils.js");
const jwt = require("jsonwebtoken");
const { getDefaultApiResponse } = require("../utils/globalutils");
exports.registerUsers = async (req, res) => {
  let response = getDefaultApiResponse();

  try {
    const { userName, email, password, role } = req.body;

    if (!userName || !email || !password || !role) {
      response.status = 400;
      response.success = false;
      response.message = "All fields are required";
      response.meta = { timestamp: new Date().toUTCString() };
      return errorResponse(res, response);
    }

    const userExists = await UserModel.findOne({ email });

    if (userExists) {
      response.status = 400;
      response.success = false;
      response.message = "User already exists";
      response.meta = { timestamp: new Date().toUTCString() };
      errorResponse(res, response);
      return;
    }

    // Hash the password

    const salt = await bcrypt.genSalt(10);

    const hashPassword = await bcrypt.hash(password, salt);
    // Create user payload
    const userPayload = {
      userName,
      email,
      role,
      password: hashPassword,
    };

    const createUser = await registerService(userPayload);

    const { password: userPassword, ...data } = createUser.toJSON();
    response.status = 201;
    response.success = true;
    response.data = data;
    response.message = "User registered successfully";
    response.meta = { timestamp: new Date().toUTCString() };

    successResponse(res, response);
  } catch (error) {
    response.status = 500;
    response.success = false;
    response.error = error.message;
    response.message = "User registration failed";
    response.meta = { timestamp: new Date().toUTCString() };
    errorResponse(res, response);
  }
};

exports.loginUser = async (req, res) => {
  let response = getDefaultApiResponse();
  try {
    const { password } = req.body;
    const loginUser = await loginService(req);

    if (!loginUser) {
      response.status = 404;
      response.success = false;
      response.message = "User does not exist";
      response.meta = { timestamp: new Date().toUTCString() };
      return errorResponse(res, response);
    }

    if (!(await bcrypt.compare(password, loginUser.password))) {
      response.status = 401;
      response.success = false;
      response.message = "Password is incorrect";
      response.meta = { timestamp: new Date().toUTCString() };
      return errorResponse(res, response);
    }

    const token = jwtUtils.generateToken(loginUser);
    const refreshToken = jwtUtils.generateRefreshToken(loginUser);

    // Ensure refresh tokens array exists
    if (!loginUser.refreshToken) {
      loginUser.refreshToken = [];
    }

    // Push new refresh token and save user
    loginUser.refreshToken.push(refreshToken);
    await loginUser.save();

    const { userName, email, role } = loginUser;

    const user = { userName, email, role };

    const data = { token, refreshToken, user };

    response.status = 200;
    response.success = true;
    response.data = data;
    response.message = "User login success";
    response.meta = { timestamp: new Date().toUTCString() };
    return successResponse(res, response);
  } catch (error) {
    response.status = 500;
    response.success = false;
    response.error = error.message;
    response.message = "User login failed";
    response.meta = {
      timestamp: new Date().toUTCString(),
    };
    return errorResponse(res, response);
  }
};

exports.refreshToken = async (req, res) => {
  let response = getDefaultApiResponse();
  const { refreshToken } = req.body;
  if (!refreshToken) {
    response.status = 400;
    response.success = false;
    response.message = "Refresh token is required";
    response.meta = { timestamp: new Date().toUTCString() };
    return errorResponse(res, response);
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await UserModel.findById(decoded.id);
    if (!user || !user.refreshToken.includes(refreshToken)) {
      response.status = 403;
      response.success = false;
      response.message = "Invalid refresh token";
      response.meta = { timestamp: new Date().toUTCString() };
      return errorResponse(res, response);
    }

    const newAccessToken = jwtUtils.generateToken(user);
    const newRefreshToken = jwtUtils.generateRefreshToken(user);

    // Replace the old refresh token with the new one
    user.refreshToken = user.refreshToken.filter(
      (token) => token !== refreshToken
    );
    user.refreshToken.push(newRefreshToken);
    await user.save();

    const data = { accessToken: newAccessToken, refreshToken: newRefreshToken };
    response.status = 200;
    response.success = true;
    response.data = data;
    response.message = "Token refreshed successfully";
    response.meta = { timestamp: new Date().toUTCString() };
    return successResponse(res, response);
  } catch (error) {
    response.status = 500;
    response.success = false;
    response.error = error.message;
    response.message = "Token refresh failed";
    response.meta = { timestamp: new Date().toUTCString() };
    return errorResponse(res, response);
  }
};
