"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handleResponse;
function handleResponse(res, status, message, data = null) {
    return res.status(status).json({ statusCode: status, message, data });
}
