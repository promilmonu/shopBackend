const statusCodeEnum = Object.freeze({
    SUCCESS: 200, // successful response
    BAD_REQUEST: 400, // Parameters missing
    UNAUTHORIZED: 401, // invalid credentials or invalid jwt key
    FORBIDDEN: 403, // Access denied
    NOT_FOUND: 404, // URL, Record Not found
    UNSUPPORTED_MEDIA_TYPE: 415,
    UPGRADE_REQUIRED: 426, // JWT Expired and need to update
    TOO_MANY_REQUESTS: 429, // Too many requests
    INTERNAL_SERVER_ERROR: 500, // Internal Server Error
    BAD_GATEWAY: 502, // Bad Gateway
    INNSUFFICIENT_FUNDS: 424,  // Failed to process the request
    NOT_ACCEPTABLE: 406, // Not Acceptable
    SERVICE_UNAVAILABLE: 503, // Service Unavailable
    GATEWAY_TIMEOUT: 504, // Gateway Timeout
    NOT_IMPLEMENTED: 501, // Not Implemented
    PAYMENT_REQUIRED: 402, // Payment Required
})


module.exports={
    statusCodeEnum
}