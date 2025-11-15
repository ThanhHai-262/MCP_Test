import { Server } from "@modelcontext/server";
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 3001 });

const server = new Server();

server.tool("hello", {
  description: "Trả về tin nhắn Hello",
  parameters: {
    type: "object",
    properties: {
      name: { type: "string" }
    }
  },
  execute: async ({ name }) => {
    return { message: `Xin chào ${name}! MCP server đang hoạt động!` };
  }
});

console.log("MCP server is running on ws://localhost:3001");

wss.on("connection", (socket) => {
  server.connectWebSocket(socket);
});
