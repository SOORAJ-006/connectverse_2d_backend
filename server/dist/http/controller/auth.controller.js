"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.resgistration = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const user_model_1 = __importDefault(require("../models/user.model"));
const validation_utils_1 = require("../utils/validation.utils");
const handleResponse_utils_1 = __importDefault(require("../utils/handleResponse.utils"));
const statusCode_constants_1 = require("../constants/statusCode.constants");
const response_constants_1 = require("../constants/response.constants");
const resgistration = async (req, res, next) => {
    try {
        const { error, value } = validation_utils_1.userRegistrationValidation.validate(req.body, { abortEarly: true });
        if (error)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, error.message);
        const { email, userName, password } = value;
        //check for exisisting email and username
        const existingUser = await user_model_1.default.findOne({ $or: [{ email }, { user_name: userName }] });
        if (existingUser) {
            if (existingUser.email === email)
                return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CONFLICT, response_constants_1.rejectResponse.emailExist);
            if (existingUser.user_name === userName)
                return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CONFLICT, response_constants_1.rejectResponse.userNameExist);
        }
        //hash the password
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        //create new user
        const createdUser = await user_model_1.default.create({ email, user_name: userName, password: hashedPassword });
        //send success response
        return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.CREATED, response_constants_1.successResponse.userCreated, { id: createdUser._id.toString() });
    }
    catch (error) {
        next(error);
    }
};
exports.resgistration = resgistration;
const login = async (req, res, next) => {
    try {
        const { userName, password } = req.body;
        if (!userName)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, response_constants_1.rejectResponse.userNameRequired);
        if (!password)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, response_constants_1.rejectResponse.passwordRequired);
        const existingUser = await user_model_1.default.findOne({ user_name: userName });
        if (!existingUser)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.NOT_FOUND, response_constants_1.rejectResponse.userNotFound);
        //compare password 
        const isCorrectPass = await bcryptjs_1.default.compare(password, existingUser.password);
        if (!isCorrectPass)
            return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.BAD_REQUEST, 'Incorrect password');
        //verify the secret from env
        if (!process.env.PRODUCTION_SECRET)
            throw new Error("PRODUCTION_SECRET is not loaded from the env");
        //create token
        const token = await jsonwebtoken_1.default.sign({ id: existingUser._id, name: existingUser.user_name, email: existingUser.email }, process.env.PRODUCTION_SECRET, { expiresIn: '1d' });
        const resData = {
            token,
            user: {
                id: existingUser._id,
                email: existingUser.email,
                userName: existingUser.user_name
            }
        };
        //success response
        return (0, handleResponse_utils_1.default)(res, statusCode_constants_1.HttpStatusCodes.OK, response_constants_1.successResponse.loginSuccessfull, resData);
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
