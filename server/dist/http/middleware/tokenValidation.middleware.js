"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const statusCode_constants_1 = require("../constants/statusCode.constants");
const handleResponse_utils_1 = __importDefault(require("../utils/handleResponse.utils"));
dotenv_1.default.config();
const tokenValidation = async (req, res, next) => {
    try {
        const token = req.headers['authorization']?.split(' ')[1];
        if (!token)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED, "Token not found", null);
        const secret = process.env.PRODUCTION_SECRET;
        const decoded = jsonwebtoken_1.default.verify(token, secret);
        // req.user = decoded ;
        req.user = decoded;
        next();
    }
    catch (err) {
        return res.status(statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED).json({ statusCode: statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED, message: "Invalid or expired token", error: err.message });
    }
};
exports.default = tokenValidation;
