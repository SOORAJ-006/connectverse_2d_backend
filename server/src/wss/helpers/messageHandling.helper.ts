import { onlineUsers, roomMembers, userPositions, userRoomMap } from "../socketServer";
import { ExtendedWebSocket } from "../types/custom.type";
import broadcastToRoom from "./broadcast.helper";

export function handleSocketMessage(ws: ExtendedWebSocket, data: any) {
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

function joinRoom(userId: string, roomId: string) {
  // Leave previous room if any
  leaveRoom(userId);

  userRoomMap.set(userId, roomId);

  if (!roomMembers.has(roomId)) {
    roomMembers.set(roomId, new Set());
  }
  roomMembers.get(roomId)!.add(userId);

  // Notify room members
  broadcastToRoom(roomId, {
    type: "user_joined",
    userId
  }, userId);
}

function leaveRoom(userId: string) {
  const roomId = userRoomMap.get(userId);
  if (!roomId) return;

  roomMembers.get(roomId)?.delete(userId);
  userRoomMap.delete(userId);

  broadcastToRoom(roomId, {
    type: "user_left",
    userId
  }, userId);
}

function updatePosition(userId: string, x: number, y: number) {
  userPositions.set(userId, { x, y });

  const roomId = userRoomMap.get(userId);
  if (!roomId) return;

  broadcastToRoom(roomId, {
    type: "user_position_update",
    userId,
    x,
    y
  }, userId);

  // Optional: check proximity with other users
  checkProximity(userId, roomId);
}

function checkProximity(userId: string, roomId: string) {
  const senderPos = userPositions.get(userId);
  if (!senderPos) return;

  for (const otherId of roomMembers.get(roomId) || []) {
    if (otherId === userId) continue;

    const otherPos = userPositions.get(otherId);
    if (!otherPos) continue;

    const dist = Math.sqrt(
      (senderPos.x - otherPos.x) ** 2 +
      (senderPos.y - otherPos.y) ** 2
    );

    if (dist < 50) {
      // Notify both users
      const wsSender = onlineUsers.get(userId);
      const wsOther = onlineUsers.get(otherId);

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




