import { createContext, useContext } from "react";
import socketio from "socket.io-client";

const SocketContext = createContext<{
  socket: ReturnType<typeof socketio> | null;
}>({
  socket: null,
});

const useSocket = () => useContext(SocketContext);

export { SocketContext, useSocket };
