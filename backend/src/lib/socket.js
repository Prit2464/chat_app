import http from "http"
import express from "express"
import { Server } from "socket.io"
import { config } from "dotenv"
import { socketAuthMiddleware } from "../middleware/socket.auth.middleware.js"
config()

const url = process.env.CLIENT_URL

const app = express()

const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: url,
        credentials: true
    }
})
io.use(socketAuthMiddleware)

const userSocketMap = {}

io.on("connection", (socket) => {
    // console.log("A user Connected", socket.user.fullName)

    socket.join(socket.userId)
    

    userSocketMap[socket.userId] = socket.id

    socket.on("disconnect", () => {
        console.log("A user disconnected :", socket.user.fullName)
        delete userSocketMap[socket.userId]
    })



})


export { app, server, io }

