const defaultApiResponse = {
  status: null,
  success: false,
  data: null,
  error: null,
  message: null,
  meta: null,
};

exports.getDefaultApiResponse = () => {
  return {
    ...defaultApiResponse,
    meta: { timestamp: new Date().toUTCString() },
  };
};
