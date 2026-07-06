import React, { useEffect } from 'react'
import { useChatStore } from '../store/useChatStore'
import { User } from 'lucide-react';


function Friends({ setIsSidebarOpen, isSidebarOpen }) {

    const { friends, setSelectedChat, getMessagesById } = useChatStore()

    useEffect(() => {

    }, [])
    // console.log(friends)

    return (
        <div className="space-y-2 animate-in fade-in duration-300">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Your Contacts</h3>
            {
                friends.length > 0 ? friends.map((friend) => (
                    <div onClick={() => {
                        // setSelectedChat(friend)
                        getMessagesById(friend)
                        setIsSidebarOpen(!isSidebarOpen)
                    }} key={friend._id} className="py-1 px-4 flex items-center justify-between rounded-lg border border-cyan-800  text-cyan-400 text-sm  font-light md:text-md md:font-medium cursor-pointer hover:bg-gray-600">
                        {friend.profilePic ? (<img src={friend.profilePic} alt="profile"
                            className='rounded-full w-[40px] h-[40px] border-2 border-slate-50 object-cover' />) :
                            (<div className='w-[40px] h-[40px] rounded-full bg-slate-500 flex items-center justify-center'>
                                <User />
                            </div>)}
                        <div className=''>
                            <h3>
                                {friend.fullName.toUpperCase()}
                            </h3>
                        </div>
                    </div>

                )) : (
                    <div className="p-3  rounded-lg border border-cyan-800 text-cyan-400 font-medium">
                        No contacts found. Start adding friends to see them here!
                    </div>
                )
            }

        </div>
    )
}

export default Friends