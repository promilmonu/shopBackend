exports.successResponse = (res, response) => {
  return res.status(response.status).json(response);
};

exports.errorResponse = (res, response) => {
  return res.status(response.status || 500).json(response);
};
