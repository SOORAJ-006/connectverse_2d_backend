"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Room = new mongoose_1.default.Schema({
    room_name: {
        type: String,
        required: true,
        unique: true
    },
    admin_id: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
    }
}, { timestamps: true });
exports.default = mongoose_1.default.model('room', Room);
