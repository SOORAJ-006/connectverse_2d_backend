"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_2 = __importDefault(require("express"));
const app = (0, express_2.default)();
const user_routes_1 = __importDefault(require("./user.routes"));
app.use('/user', user_routes_1.default);
const router = (0, express_1.Router)();
exports.default = router;
