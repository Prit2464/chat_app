import React from 'react'
import { useChatStore } from '../store/useChatStore'
import { User, Users, X } from 'lucide-react';
import avatar from "../assets/user.png"
import { useAuthStore } from '../store/useAuthStore';
import { getSenderName, getProfilePic } from "../utils/chatLogics.js"


function ChatHeader() {

    const { selectedChat, setSelectedChat } = useChatStore()
    const { userAuth } = useAuthStore()

    return (
        <div
            className="w-full px-4 flex justify-between items-center bg-slate-950/50 border-b-2 border-slate-500
             h-[60px] px-2 ">

            {
                selectedChat && selectedChat.isGroupChat ? <div className='w-full flex items-center justify-between'>
                    <div className='flex items-center space-x-3'>
                        <Users className='text-cyan-300' size={30} />
                    </div>
                    <div className='text-sm text-cyan-300'>
                        <h4 className='text-lg'>{selectedChat.chatName.toUpperCase()}</h4>
                    </div>
                    <div>
                        <button onClick={() => setSelectedChat(null)} className='btn btn-sm bg-transparent shadow-none border-none hover:bg-transparent
                         text-cyan-400'><X size={24} /></button>
                    </div>
                </div>
                    :
                    <div className='w-full flex items-center justify-between'>
                        <div className='flex items-center space-x-3'>
                            {
                                getProfilePic(userAuth, selectedChat.users) ? <img src={getProfilePic(userAuth, selectedChat.users)} alt="avatar" className='w-10 h-10 rounded-full object-cover' /> : <User className='text-cyan-300' size={30} />
                            }
                        </div>
                        <div className='text-sm text-cyan-300'>
                            <h4 className='text-lg'>{getSenderName(userAuth, selectedChat.users)}</h4>
                        </div>
                        <div>
                            <button onClick={() => setSelectedChat(null)} className='btn btn-sm bg-transparent shadow-none border-none hover:bg-transparent
                         text-cyan-400'><X size={24} /></button>
                        </div>
                    </div>
            }

        </div>
    )
}

export default ChatHeader