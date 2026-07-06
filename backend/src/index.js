import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import { app, server } from "./lib/socket.js"

import authRoute from "./routes/auth.route.js"
import friendsRoute from "./routes/friends.route.js"
import messageRoute from "./routes/message.route.js"
import { connectDB } from "./lib/db.js"

dotenv.config()

// const app = express()

const PORT = process.env.PORT || 3000

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: "5mb" })) // req body
app.use(cookieParser()) // cookies 

app.use("/api/auth", authRoute)
app.use("/api/friends", friendsRoute)
app.use("/api/messages", messageRoute)



server.listen(PORT, () => {
    console.log("server started on port: " + PORT)
    connectDB()  // database connection 
})