"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onlineUsers = exports.wss = void 0;
const ws_1 = require("ws");
exports.wss = new ws_1.WebSocketServer({ noServer: true });
exports.onlineUsers = new Map();
// export const handlerSocketUpgrade = (server) => {
// }
