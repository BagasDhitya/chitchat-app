import http from "http";
import { Server } from "socket.io";
import app from "./app";
import { registerChatHandlers } from "./socket/chat.socket";
import dotenv from 'dotenv'

dotenv.config()
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
    },
});

io.on("connection", (socket) => {
    console.log(`🔌 User connected: ${socket.id}`);
    registerChatHandlers(io, socket);

    socket.on("disconnect", () => {
        console.log(`❌ User disconnected: ${socket.id}`);
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
