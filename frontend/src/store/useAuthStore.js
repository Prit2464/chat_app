import { create } from "zustand"
import { axiosInstance } from "../lib/axios"

export const useAuthStore = create((set, get) => ({
    userAuth: null,
    isCheckingAuth: true,
    isLogingIn: false,
    isSigningUp: false,


    checkAuth: async () => {

        try {
            const res = await axiosInstance.get("/auth/check")
            console.log(res)
            set({ userAuth: res.data })

        } catch (error) {
            console.log("error in auth check", error)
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

        } catch (error) {
            console.log("error in signing up", error)

        } finally {
            set({ isSigningUp: false })
        }
    },

    login: async (data) => {
        set({ isLogingIn: true })
        try {
            const res = await axiosInstance.post("/auth/login", data)
            console.log(res.data)
            set({ userAuth: res.data })

        } catch (error) {
            console.log("error in login ", error)
        } finally {
            set({ isLogingIn: false })
        }
    }

}))