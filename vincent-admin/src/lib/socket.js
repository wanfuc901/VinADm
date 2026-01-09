import { io } from "socket.io-client";

export const socket = io(
  "https://vincent-realtime-node.onrender.com",
  {
    transports: ["websocket"],
    autoConnect: true,
  }
);