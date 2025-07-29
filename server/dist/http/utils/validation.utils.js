"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRegistrationValidation = void 0;
const joi_1 = __importDefault(require("joi"));
exports.userRegistrationValidation = joi_1.default.object({
    userName: joi_1.default.string().required(),
    email: joi_1.default.string().email({ tlds: { allow: false } }).required(), // disables strict TLD check
    password: joi_1.default.string().min(4).max(30).required()
});
