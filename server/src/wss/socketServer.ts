import { WebSocketServer, WebSocket } from "ws";
import {onSocketPostError,onSocketPreError,} from "./helpers/socketErrorHandler.helpers";
import dotenv from "dotenv";
import { validateToken } from "./middleware/socketTokenValidation.middleware";
import { ExtendedWebSocket, SocketRequest } from "./types/custom.type";
import { Socket } from "net";
import { handleSocketMessage } from "./helpers/messageHandling.helper";
import broadcastToRoom from "./helpers/broadcast.helper";

dotenv.config();
export const onlineUsers = new Map<string, ExtendedWebSocket>();
export const userRoomMap = new Map<string, string>();
export const roomMembers = new Map<string, Set<string>>();
export const userPositions = new Map<string, {x:number, y:number}>();


export function initWebSocket(server: any) {
  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (req: SocketRequest, socket: any, head: Buffer) => {
    socket.on("error", onSocketPreError);

    const payload = validateToken(socket as unknown as Socket, req);
    if (!payload) return;

    req.user = payload;
    wss.handleUpgrade(req, socket, head, (ws) => {
      socket.removeListener("error", onSocketPreError);
      wss.emit("connection", ws, req);
    });
  });

  wss.on("connection", (ws: ExtendedWebSocket, req: SocketRequest) => {
    if (!req.user) {
      ws.close();
      return;
    }

    ws.userId = req.user.id;
    onlineUsers.set(req.user.id, ws);

    ws.on("error", onSocketPostError);

    ws.on("message", (message, isBinary: boolean) => {
      let data: any;

      try {
        data = JSON.parse(message.toString());
      } catch (err) {
        console.warn(`Invalid JSON from user ${ws.userId}:`,message.toString());
        return;
      }

      handleSocketMessage(ws, data);

    });

    ws.on("close", () => {
      console.log(`Connection closed for user ${ws.userId}`);
      const roomId = userRoomMap.get(ws.userId);
      if(roomId) {
        roomMembers.get(roomId)?.delete(ws.userId);
        broadcastToRoom(roomId, {
          type: "user_left",
          userId: ws.userId
        });
      }
      onlineUsers.delete(ws.userId);
      userRoomMap.delete(ws.userId);
      userPositions.delete(ws.userId);
    });
  });
}

