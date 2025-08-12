"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleSocketMessage = handleSocketMessage;
const socketServer_1 = require("../socketServer");
const broadcast_helper_1 = __importDefault(require("./broadcast.helper"));
function handleSocketMessage(ws, data) {
    const { type } = data;
    switch (type) {
        case "join_room":
            joinRoom(ws.userId, data.roomId);
            break;
        case "leave_room":
            leaveRoom(ws.userId);
            break;
        case "update_position":
            updatePosition(ws.userId, data.x, data.y);
            break;
        default:
            console.warn(`Unknown message type from ${ws.userId}:`, type);
    }
}
function joinRoom(userId, roomId) {
    // Leave previous room if any
    leaveRoom(userId);
    socketServer_1.userRoomMap.set(userId, roomId);
    if (!socketServer_1.roomMembers.has(roomId)) {
        socketServer_1.roomMembers.set(roomId, new Set());
    }
    socketServer_1.roomMembers.get(roomId).add(userId);
    // Notify room members
    (0, broadcast_helper_1.default)(roomId, {
        type: "user_joined",
        userId
    }, userId);
}
function leaveRoom(userId) {
    const roomId = socketServer_1.userRoomMap.get(userId);
    if (!roomId)
        return;
    socketServer_1.roomMembers.get(roomId)?.delete(userId);
    socketServer_1.userRoomMap.delete(userId);
    (0, broadcast_helper_1.default)(roomId, {
        type: "user_left",
        userId
    }, userId);
}
function updatePosition(userId, x, y) {
    socketServer_1.userPositions.set(userId, { x, y });
    const roomId = socketServer_1.userRoomMap.get(userId);
    if (!roomId)
        return;
    (0, broadcast_helper_1.default)(roomId, {
        type: "user_position_update",
        userId,
        x,
        y
    }, userId);
    // Optional: check proximity with other users
    checkProximity(userId, roomId);
}
function checkProximity(userId, roomId) {
    const senderPos = socketServer_1.userPositions.get(userId);
    if (!senderPos)
        return;
    for (const otherId of socketServer_1.roomMembers.get(roomId) || []) {
        if (otherId === userId)
            continue;
        const otherPos = socketServer_1.userPositions.get(otherId);
        if (!otherPos)
            continue;
        const dist = Math.sqrt((senderPos.x - otherPos.x) ** 2 +
            (senderPos.y - otherPos.y) ** 2);
        if (dist < 50) {
            // Notify both users
            const wsSender = socketServer_1.onlineUsers.get(userId);
            const wsOther = socketServer_1.onlineUsers.get(otherId);
            const event = {
                type: "proximity_detected",
                userId: otherId,
                distance: dist
            };
            wsSender?.send(JSON.stringify(event));
            wsOther?.send(JSON.stringify({
                type: "proximity_detected",
                userId: userId,
                distance: dist
            }));
        }
    }
}
