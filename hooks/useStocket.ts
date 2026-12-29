"use client";

import { API_BASE_URL } from "@/lib/api";
import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(`${API_BASE_URL}`, {
      transports: ["websocket"],
    });

    socket.on("connect", () => {
      console.log("✅ Connected", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.log("❌ Socket Error", err.message);
    });
  }

  return socket;
};
export const useSocket = () => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    socketRef.current = getSocket();

    return () => {
      // لا نغلق الاتصال لأنه Shared
    };
  }, []);

  return socketRef.current;
};