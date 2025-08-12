"use strict";
// import { Request } from "express";
// import { WebSocket } from "ws";
// import jwt from "jsonwebtoken";
// import { IncomingMessage } from "http";
// import { Socket } from "net";
// import { CustomJwtPayload } from "../types/custom.type";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const validateToken = (socket, req) => {
    try {
        // Parse query from req.url
        const urlObj = new URL(req.url || "", "http://localhost"); // base needed for URL parsing
        const token = urlObj.searchParams.get("token");
        if (!token) {
            socket.emit("error", new Error("Unauthorized: Missing token in query"));
            socket.destroy();
            return null;
        }
        if (!process.env.PRODUCTION_SECRET) {
            throw new Error("PRODUCTION_SECRET is not set in env");
        }
        const payload = jsonwebtoken_1.default.verify(token, process.env.PRODUCTION_SECRET);
        if (typeof payload === "string") {
            throw new Error("Invalid token payload format");
        }
        return payload;
    }
    catch (err) {
        console.error("WebSocket token verification failed:", err.message);
        socket.emit("error", new Error("Unauthorized: Token verification failed"));
        socket.destroy();
        return null;
    }
};
exports.validateToken = validateToken;
