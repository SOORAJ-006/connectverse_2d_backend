"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const CallSession = new mongoose_1.default.Schema({
    initiator_id: {
        type: mongoose_1.default.Schema.ObjectId,
        required: true,
    },
    reciever_id: {
        type: mongoose_1.default.Schema.ObjectId,
        required: true,
    },
    room_id: {
        type: mongoose_1.default.Schema.ObjectId,
        required: false,
    },
    status: {
        type: String,
        enum: { values: ["pending", "accepted", "rejected", "ended"], message: "invalid status value" },
        default: "pending",
    }
}, { timestamps: true });
exports.default = mongoose_1.default.model('call_session', CallSession);
