import { create } from "zustand"
import { axiosInstance } from "../lib/axios"
import { useFriendsStore } from "./useFriendsStore"
import toast from "react-hot-toast"
import { io } from "socket.io-client"

const BASE_URL = "http://localhost:3000"


export const useAuthStore = create((set, get) => ({
    userAuth: null,
    isCheckingAuth: true,
    isLogingIn: false,
    isSigningUp: false,
    socket: null,


    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/auth/check")
            set({ userAuth: res.data })

            get().connectSocket()
            // console.log(get().socket)
        } catch (error) {
            console.log("error in auth check", error.message)
            set({ userAuth: null })
        } finally {
            set({ isCheckingAuth: false })
        }
    },

    signUp: async (data) => {
        set({ isSigningUp: true })
        try {
            const res = await axiosInstance.post("/auth/signup", data)
            console.log(res)
            set({ userAuth: res.data })
            toast.success("Signup success")
        } catch (error) {
            toast.error("")
            console.log("error in signing up", error.message)
        } finally {
            set({ isSigningUp: false })
        }
    },

    login: async (data) => {
        set({ isLogingIn: true })
        try {
            const res = await axiosInstance.post("/auth/login", data)

            set({ userAuth: res.data })
            get().connectSocket()
            toast.success("Logged In")


        } catch (error) {
            console.log("error in login ", error)
        } finally {
            set({ isLogingIn: false })
        }
    },
    updateProfile: async (data) => {
        try {
            const res = await axiosInstance.put("/auth/update-profile", data);
            set({ authUser: res.data });
            toast.success("Profile pic updated successfully")

        } catch (error) {
            toast.error("Error")
            console.log("Error in update profile:", error);

        }
    },
    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout")
            set({ userAuth: null })
            get().disconnectSocket()
            toast.success("Logged Out")
        } catch (error) {
            toast.error("Error")
            console.log("Error in logging out")

        }
    },
    connectSocket: async () => {
        const { userAuth } = get()

        if (!userAuth || get().socket?.connected) return

        const socket = io(BASE_URL, {
            autoConnect: false,
            withCredentials: true
        })
        socket.connect()

        set({ socket })
        // console.log(socket)
    },
    disconnectSocket: () => {
        if (get().socket?.connected) {
            get().socket.disconnect()
            set({ socket: null })
        }
    }

}))