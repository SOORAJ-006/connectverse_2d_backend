"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.registration = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_prisma_1 = __importDefault(require("../../prisma/client.prisma"));
const handleResponse_utils_1 = __importDefault(require("../utils/handleResponse.utils"));
const statusCode_constants_1 = require("../constants/statusCode.constants");
const response_constants_1 = require("../constants/response.constants");
const validation_utils_1 = require("../utils/validation.utils");
const registration = async (req, res, next) => {
    try {
        // console.log(req.body);
        const { error } = validation_utils_1.userRegistrationValidation.validate(req.body, { abortEarly: true });
        if (error) {
            console.log(error);
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, error.details[0].message, null);
        }
        const { userName, password, email } = req.body;
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const existingUser = await client_prisma_1.default.user.findUnique({ where: { email } });
        if (existingUser)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CONFLICT, response_constants_1.rejectResponse.userExists, null);
        const user = await client_prisma_1.default.user.create({
            data: { user_name: userName, email, password: hashedPassword }
        });
        return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CREATED, response_constants_1.successResponse.userCreated, user);
    }
    catch (error) {
        next(error);
    }
};
exports.registration = registration;
const login = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const user = await client_prisma_1.default.user.findUnique({ where: { email } });
        if (!user)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.NOT_FOUND, response_constants_1.rejectResponse.userNotFound, null);
        const verifiedUser = bcryptjs_1.default.compare(password, user.password);
        if (!verifiedUser)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.UNAUTHORIZED, response_constants_1.rejectResponse.invalidCredentials, null);
        const payload = { id: user.id, name: user.user_name, email: user.email };
        const token = jsonwebtoken_1.default.sign(payload, process.env.PRODUCTION_SECRET, {
            expiresIn: '1d'
        });
        const resData = { user, token };
        return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.OK, response_constants_1.successResponse.loginSuccessfull, resData);
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
