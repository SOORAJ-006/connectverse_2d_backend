"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userPositions = exports.roomMembers = exports.userRoomMap = exports.onlineUsers = void 0;
exports.initWebSocket = initWebSocket;
const ws_1 = require("ws");
const socketErrorHandler_helpers_1 = require("./helpers/socketErrorHandler.helpers");
const dotenv_1 = __importDefault(require("dotenv"));
const socketTokenValidation_middleware_1 = require("./middleware/socketTokenValidation.middleware");
const messageHandling_helper_1 = require("./helpers/messageHandling.helper");
const broadcast_helper_1 = __importDefault(require("./helpers/broadcast.helper"));
dotenv_1.default.config();
exports.onlineUsers = new Map();
exports.userRoomMap = new Map();
exports.roomMembers = new Map();
exports.userPositions = new Map();
function initWebSocket(server) {
    const wss = new ws_1.WebSocketServer({ noServer: true });
    server.on("upgrade", (req, socket, head) => {
        socket.on("error", socketErrorHandler_helpers_1.onSocketPreError);
        const payload = (0, socketTokenValidation_middleware_1.validateToken)(socket, req);
        if (!payload)
            return;
        req.user = payload;
        wss.handleUpgrade(req, socket, head, (ws) => {
            socket.removeListener("error", socketErrorHandler_helpers_1.onSocketPreError);
            wss.emit("connection", ws, req);
        });
    });
    wss.on("connection", (ws, req) => {
        if (!req.user) {
            ws.close();
            return;
        }
        ws.userId = req.user.id;
        exports.onlineUsers.set(req.user.id, ws);
        ws.on("error", socketErrorHandler_helpers_1.onSocketPostError);
        ws.on("message", (message, isBinary) => {
            let data;
            try {
                data = JSON.parse(message.toString());
            }
            catch (err) {
                console.warn(`Invalid JSON from user ${ws.userId}:`, message.toString());
                return;
            }
            (0, messageHandling_helper_1.handleSocketMessage)(ws, data);
        });
        ws.on("close", () => {
            console.log(`Connection closed for user ${ws.userId}`);
            const roomId = exports.userRoomMap.get(ws.userId);
            if (roomId) {
                exports.roomMembers.get(roomId)?.delete(ws.userId);
                (0, broadcast_helper_1.default)(roomId, {
                    type: "user_left",
                    userId: ws.userId
                });
            }
            exports.onlineUsers.delete(ws.userId);
            exports.userRoomMap.delete(ws.userId);
            exports.userPositions.delete(ws.userId);
        });
    });
}
