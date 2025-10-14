import { Server, Socket } from "socket.io";
import { ChatMessage } from "../types/message.type";
export function registerChatHandlers(io: Server, socket: Socket) {
    // Saat user kirim pesan
    socket.on("sendMessage", (message: ChatMessage) => {
        console.log("📨 New message:", message);
        // Broadcast ke semua client
        io.emit("receiveMessage", message);
    });
}
