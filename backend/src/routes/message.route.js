import express from "express";
import { protectedRoute } from "../middleware/auth.middleware.js";
import { chatAccess, getChatId, sendMessage } from "../controllers/message.controller.js";
import limiter from "../lib/rateLimiter.js"


const router = express.Router()

router.use(limiter , protectedRoute)

router.post("/getChatId", getChatId)
router.get("/getMessages/:chatId", chatAccess)
router.post("/sendMessage", sendMessage)


export default router;