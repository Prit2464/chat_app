import dotenv from "dotenv"
import User from "../models/User.js"
import jwt from "jsonwebtoken"

dotenv.config()

export const protectedRoute = async (req, res, next) => {
    try {
        const token = req.cookies.jwt
        if (!token) return res.status(401).json({ message: "Unauthorized - no token Provided" })

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (!decoded) return res.status(401).json({ message: "Unauthorized - invalid token" })

        const user = await User.findById(decoded.userID).select("-password")
        if (!user) return res.status(400).json({ message: "User not found" })

        req.user = user
        // console.log(user)

        next()

    } catch (error) {
        console.log("Error in protected route middleware", error)
        return res.status(500).json({ message: "Internal server error" })
    }

}