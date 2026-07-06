import jwt from "jsonwebtoken"
import User from "../models/User.js"
import { config } from "dotenv"
config()


export const socketAuthMiddleware = async (socket, next) => {
    try {
        const token = socket.handshake.headers.cookie
            ?.split("; ")
            .find((row) => row.startsWith("jwt="))
            ?.split("=")[1];

        if (!token) {
            console.log("Socket connection rejected: no token provided")
            return next(new Error("Unauthorized : no token provided"))
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (!decoded) {
            console.log("Socket connection rejected: Invalid token");
            return next(new Error("Unauthorized - Invalid Token"));
        }

        const user = await User.findById(decoded.userID).select("-password")
        // console.log(user)
        if (!user) {
            console.log("Socket connection reject: No user found")
            return next(new Error("User not found "))
        }
        socket.user = user
        socket.userId = user._id.toString()

        // console.log(`Socket authenticated for user: ${user.fullName} (${user._id})`)

        next()
    } catch (error) {
        console.log("Error in socket authentication:", error.message);
        next(new Error("Unauthorized - Authentication failed"));

    }

}