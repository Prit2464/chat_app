import User from "../models/User.js";
import Chat from "../models/Chat.js"
import Message from "../models/Message.js"
import claudinary from "../lib/claudinary.js";
import { io } from "../lib/socket.js";


export const getChatId = async (req, res) => {
    try {
        const { userId } = req.body
        console.log(userId)

        if (!userId) return res.status(400).json({ message: "Please provide a user id" })
        // we find the existing chat with both the users and not group chat
        const isChat = await Chat.find({
            isGroupChat: false,
            $and: [
                { users: { $elemMatch: { $eq: req.user._id } } }, // me
                { users: { $elemMatch: { $eq: userId } } } // friend
            ]
        }).populate("users", "-password -friends")

        // console.log(isChat)
        // if we find the chat return it 
        if (isChat.length > 0) {
            return res.status(200).json(isChat[0])
        } else {

            const createdChat = await Chat.create({
                chatName: "sender",
                isGroupChat: false,
                users: [userId, req.user._id]
            })

            const fullChat = await Chat.findOne({ _id: createdChat._id }).populate("users", "-password")

            return res.status(200).json(fullChat)
        }
    } catch (error) {
        console.log("Error in getchatid controller", error)
        res.status(501).json({ message: "Internal server error" })
    }
}

export const chatAccess = async (req, res) => {

    try {
        const { chatId } = req.params
        // console.log(chatId , "req come to chat access")

        if (!chatId) return res.status(400).json({ message: "Invalid chatID" })

        const messages = await Message.find({ chat: chatId }).populate("sender", "fullName profilePic").sort({ createdcreatedAt: -1 })

        if (messages.length < 1) return res.status(200).json({ message: "you dont Have any messages" })

        res.status(200).json(messages)

    } catch (error) {
        console.log("Error in chatAccess controller", error)
        res.status(501).json({ message: " Internal server error" })

    }

}


export const sendMessage = async (req, res) => {
    try {
        const { chatId, content, image } = req.body

        if (!chatId && (!content || !image)) {
            return res.status(400).send({ message: "Invalid data passed into request" });
        }

        let imageUrl = ""

        if (image) {
            const uploadResponse = await claudinary.uploader.upload(image, {
                folder: "chat-app"
            })
            imageUrl = uploadResponse.secure_url
        }

        const newMessage = new Message({
            sender: req.user._id,
            content: content,
            chat: chatId,
            image: imageUrl
        })
        let message = await Message.create(newMessage)


        message = await message.populate("sender", "fullName , profilePic")
        message = await  message.populate("chat", "users")
        console.log(message)
        // todo realtime message sending
        message.chat.users.forEach((user) => {
           


            if (user.toString() === req.user._id.toString()) {
                console.log("Match Skipping sender")
                return
            }
            console.log("NO match sending to this user")
            io.in(user.toString()).emit("newMessage", message)
        })

        res.status(201).json(message)


    } catch (error) {
        console.log("Error in send message controller", error)
        res.status(501).json({ message: " Internal server error" })
    }
}