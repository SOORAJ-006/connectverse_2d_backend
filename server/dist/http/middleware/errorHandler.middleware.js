"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handleError;
const statusCode_constants_1 = require("../constants/statusCode.constants");
const response_constants_1 = require("../constants/response.constants");
async function handleError(error, req, res, next) {
    console.error(error);
    return res.status(statusCode_constants_1.HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
        statusCode: statusCode_constants_1.HttpStatusCodes.INTERNAL_SERVER_ERROR,
        message: response_constants_1.rejectResponse.serverError,
        error: error.message
    });
}
