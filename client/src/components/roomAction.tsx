"use client";

import api from "@/lib/api.lib";
import { useState, useEffect, useRef } from "react";

export default function RoomActions() {
  const [createRoom, setCreateRoom] = useState("");
  const [joinRoomId, setJoinRoomId] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  // Initialize WebSocket connection once
  useEffect(() => {
    const token = localStorage.getItem("token");

    const ws = new WebSocket(`ws://localhost:5001?token=${token}`);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("✅ WebSocket connected");
    };

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log("📩 WS Message:", message);
    };

    ws.onclose = () => {
      console.log("❌ WebSocket disconnected");
    };

    return () => {
      ws.close();
    };
  }, []);

  const handleCreateRoom = async () => {
    // Create room via REST
    const res = await api.post("/rooms", { roomName: createRoom });
    const roomId = res.data.roomId;
    console.log("Created room:", roomId);

    // Join the new room via WS
    wsRef.current?.send(
      JSON.stringify({
        type: "join_room",
        roomId,
      })
    );
  };

  const handleJoinRoom = () => {
    if (!joinRoomId) return;
    wsRef.current?.send(
      JSON.stringify({
        type: "join_room",
        roomId: joinRoomId,
      })
    );
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
      <h2 className="text-lg font-bold text-white">Room Actions</h2>

      {/* Create Room */}
      <div>
        <input
          type="text"
          placeholder="Enter Room Name"
          value={createRoom}
          onChange={(e) => setCreateRoom(e.target.value)}
          className="p-2 rounded w-full bg-gray-700 text-white border border-gray-600"
        />
        <button
          onClick={handleCreateRoom}
          className="mt-2 w-full bg-blue-600 hover:bg-blue-500 p-2 rounded text-white"
        >
          Create Room
        </button>
      </div>

      {/* Join Room */}
      <div>
        <input
          type="text"
          placeholder="Enter Room ID"
          value={joinRoomId}
          onChange={(e) => setJoinRoomId(e.target.value)}
          className="p-2 rounded w-full bg-gray-700 text-white border border-gray-600"
        />
        <button
          onClick={handleJoinRoom}
          className="mt-2 w-full bg-green-600 hover:bg-green-500 p-2 rounded text-white"
        >
          Join Room
        </button>
      </div>
    </div>
  );
}
