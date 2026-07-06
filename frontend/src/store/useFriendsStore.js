import { create } from "zustand";
import { useAuthStore } from "./useAuthStore.js";
import { axiosInstance } from "../lib/axios";
import { useChatStore } from "./useChatStore.js"
import toast from "react-hot-toast";


export const useFriendsStore = create((set, get) => ({
    friendRequest: [],


    getFriendRequests: async () => {
        try {
            const res = await axiosInstance.get("/friends/getFriendRequests")
            set({ friendRequest: res.data })
        } catch (error) {
            console.log("error fetching friend requests", error)
        } finally {

        }
    },

    sendFriendRequest: async (receiverID) => {

        try {
            const res = await axiosInstance.post("/friends/sendFriendRequest", { receiverID })
            console.log(res)
            toast.success("Friend request sent")
            console.log(receiverID, " from send friend request")
        } catch (error) {
            toast.error("Can't send the request")
            console.log("error sending request", error)
        }

    },
    acceptFriendRequest: async (requestID) => {
        try {
            const res = await axiosInstance.post("/friends/acceptFriendRequest", { requestID })

            console.log(res.data)
            const existingFriends = useChatStore.getState().friends
            useChatStore.setState({ friends: [...existingFriends, res.data.newFriend] })
            set((state) => ({
                friendRequest: state.friendRequest.filter((req) => req._id != requestID)
            }))
            toast.success("Friend request accepted")

        } catch (error) {
            toast.error("error")
            console.log("error in accepting friend request", error)
        }
    }
}))