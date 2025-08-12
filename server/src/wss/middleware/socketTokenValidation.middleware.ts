// import { Request } from "express";
// import { WebSocket } from "ws";
// import jwt from "jsonwebtoken";
// import { IncomingMessage } from "http";
// import { Socket } from "net";
// import { CustomJwtPayload } from "../types/custom.type";

// export const validateToken = (socket: Socket, req:IncomingMessage): CustomJwtPayload | null => {
//   const authHeader = req.headers["authorization"];

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     socket.emit("error", new Error("Unauthorized: Missing or invalid Authorization header"));
//      socket.destroy();
//     return null;
//   }

//   let token = authHeader.split(" ")[1];
//   try {
//     if (!process.env.PRODUCTION_SECRET)
//       throw new Error("PRODUCTION_SECRET is not seen in env");

//     const payload = jwt.verify(token, process.env.PRODUCTION_SECRET);
//      if (typeof payload === "string") 
//       throw new Error("Invalid token payload format");
    
//     return payload as CustomJwtPayload
    
//   } catch (err: any) {
//     console.error("WebSocket token verification failed:", err.message);
//     socket.emit("error", new Error("Unauthorized: Token verification failed"));
//     socket.destroy();
//     return null;
//   }
// }

import { IncomingMessage } from "http";
import { Socket } from "net";
import jwt from "jsonwebtoken";
import { CustomJwtPayload } from "../types/custom.type";

export const validateToken = (
  socket: Socket,
  req: IncomingMessage
): CustomJwtPayload | null => {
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

    const payload = jwt.verify(token, process.env.PRODUCTION_SECRET);
    if (typeof payload === "string") {
      throw new Error("Invalid token payload format");
    }

    return payload as CustomJwtPayload;
  } catch (err: any) {
    console.error("WebSocket token verification failed:", err.message);
    socket.emit("error", new Error("Unauthorized: Token verification failed"));
    socket.destroy();
    return null;
  }
};
