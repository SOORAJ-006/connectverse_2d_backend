import { onlineUsers, roomMembers } from "../socketServer";

export default function broadcastToRoom(roomId: string, payload: any, excludeUserId?: string) {
  const members = roomMembers.get(roomId);
  if (!members) return;

  for (const memberId of members) {
    if (excludeUserId && memberId === excludeUserId) continue;

    const client = onlineUsers.get(memberId);
    if (client && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(payload));
    }
  }
}