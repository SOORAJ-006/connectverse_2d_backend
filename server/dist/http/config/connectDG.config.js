"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
async function connectDB() {
    try {
        if (!process.env.CONNECTION_STRING)
            throw new Error("CONNECTION_STRING is not defined in environment variables");
        const connect = await mongoose_1.default.connect(process.env.CONNECTION_STRING);
        console.log('DB Connected : ', connect.connection.name);
    }
    catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
}
