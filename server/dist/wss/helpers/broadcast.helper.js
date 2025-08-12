"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = broadcastToRoom;
const socketServer_1 = require("../socketServer");
function broadcastToRoom(roomId, payload, excludeUserId) {
    const members = socketServer_1.roomMembers.get(roomId);
    if (!members)
        return;
    for (const memberId of members) {
        if (excludeUserId && memberId === excludeUserId)
            continue;
        const client = socketServer_1.onlineUsers.get(memberId);
        if (client && client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(payload));
        }
    }
}
