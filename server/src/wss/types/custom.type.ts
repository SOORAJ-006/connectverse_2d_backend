import { JwtPayload } from "jsonwebtoken";
import { IncomingMessage } from "http";
import { WebSocket } from "ws";

// JWT payload interface
export interface CustomJwtPayload extends JwtPayload {
  id: string;
}

// IncomingMessage extended for Socket requests
export interface SocketRequest extends IncomingMessage {
  user?: CustomJwtPayload; // Optional until token is validated
}

// Extended WebSocket with userId
export interface ExtendedWebSocket extends WebSocket {
  userId: string;
}