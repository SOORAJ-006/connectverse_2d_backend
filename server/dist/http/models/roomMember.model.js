"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const RoomMember = new mongoose_1.default.Schema({
    room_id: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
    },
    user_id: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
    },
    is_removed: {
        type: Boolean,
        default: false
    },
    joined_At: {
        type: Date,
        default: Date.now()
    }
}, { timestamps: true });
RoomMember.index({ room_id: 1, user_id: 1 });
exports.default = mongoose_1.default.model('room_member', RoomMember);
