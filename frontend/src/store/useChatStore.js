import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
    friends: [],
    groups: [],
    messages: [],
    activeTab: "friends",
    isCreateGroupOpen: false,
    selectedChat: null,

    setActiveTab: (tab) => {
        if (get().activeTab === tab) return
        set({ activeTab: tab })
    },

    setSelectedChat: (chat) => {
        set({ selectedChat: chat })
        console.log(chat)
    },
    getAllContacts: async () => {
        try {
            const res = await axiosInstance.get("/friends/contacts")
            set({ friends: [...res.data.friends] })
            set({ groups: [...res.data.groups] })

        } catch (error) {
            console.log(error)
        }
    },
    getMessagesById: async (chatId) => {
        // console.log("isGroupChat" in chatId)
        if ("isGroupChat" in chatId) {
            set({ selectedChat: chatId })
            // console.log(get().selectedChat)
            const res = await axiosInstance.get(`/messages/getMessages/${chatId._id}`)
            console.log(res)
            const fetchedMessages = Array.isArray(res.data) ? res.data : []
            set({ messages: [...fetchedMessages] })



        } else {
            const { data } = await axiosInstance.post("/messages/getChatId", { userId: chatId._id })
            set({ selectedChat: data })
            // console.log(get().selectedChat)
            const res = await axiosInstance.get(`/messages/getMessages/${data._id}`)
            const fetchedMessages = Array.isArray(res.data) ? res.data : []

            set({ messages: [...fetchedMessages] })
        }

    },

    createGroup: async (users, groupName) => {
        try {
            const res = await axiosInstance.post("/friends/createGroup", { users, groupName })
            toast.success("Group Created succesfully")
            console.log(res.data.fullGroupChat)
            // set({ groups: [...groups, res] })

        } catch (error) {
            console.log(error, "error in creating group")
            toast.error("Error in creating group")
        }
    },
    setCreateGroupOpen: (isopen) => {
        set({ isCreateGroupOpen: isopen })
    },

    sendMessage: async (messageData) => {
        const { userAuth } = useAuthStore.getState()
        // console.log(userAuth)

        const optimisticMessage = {
            // Generate a temporary unique ID so React doesn't throw a 'key' warning in your .map()
            _id: `temp-${Date.now()}`,

            // Inject the logged-in user's details directly from your Zustand store
            sender: {
                _id: userAuth._id,
                fullName: userAuth.fullName,
                profilePic: userAuth.profilePic
            },

            // Inject the active chat ID from your Zustand store
            chat: get().selectedChat._id,

            content: messageData.content,
            image: messageData.image, // Add local image preview URL here if they attached an image

            // Generate an ISO timestamp for the exact millisecond they clicked send
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            __v: 0,

            // OPTIONAL BONUS: Add a custom flag so your UI knows this isn't confirmed yet
            isOptimistic: true
        };
        set({ messages: [...get().messages, optimisticMessage,] })
        // console.log(get().messages)
        try {
            const res = await axiosInstance.post("/messages/sendMessage", messageData)
            // console.log(res)
            set({ messages: [...get().messages, res.data] });

        } catch (error) {
            console.log(error)
            set({ messages: [...get().messages] })
        }

    },
    subscribeToMessage: async () => {
        const { selectedChat } = get()
        // console.log(selectedChat)
        const { socket } = useAuthStore.getState()
        // console.log(socket)
        socket.off("newMessage")


        socket.on("newMessage", (newMessage) => {

            if (selectedChat && selectedChat._id === newMessage.chat._id) {
                set({ messages: [...get().messages, newMessage] })
            }

            console.log(newMessage)
        })
    },
    unsubscribeTomessage: async () => {

        const { socket } = useAuthStore.getState()
        if (socket) {
            socket.off("newMessage")
        }

    }
}))