"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
const auth_routes_1 = __importDefault(require("./auth.routes"));
const rooms_routes_1 = __importDefault(require("./rooms.routes"));
const tokenValidation_middleware_1 = __importDefault(require("../middleware/tokenValidation.middleware"));
router.use('/auth', auth_routes_1.default);
router.use('/rooms', tokenValidation_middleware_1.default, rooms_routes_1.default);
exports.default = router;
