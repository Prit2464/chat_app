import React, { useState, useEffect } from 'react'
import { Handshake, User } from 'lucide-react'
import { useFriendsStore } from '../store/useFriendsStore.js'

function FriendRequest({ isMenu, setIsMenu }) {

    const { friendRequest, getFriendRequests, acceptFriendRequest } = useFriendsStore()


    useEffect(() => {

        getFriendRequests()

    }, [isMenu, getFriendRequests])

    return (
        <div className='relative'>
            <div onClick={() => setIsMenu("notifications")} className=" relative btn btn-sm bg-slate-800 shadow-none border-none p-2 py-0">
                <Handshake className='text-cyan-400 p-0 w-[15px] h-[15px] md:w-[25px] md:h-[25px] ' />
                <span className="absolute top-0 right-0 badge badge-xs badge-error indicator-item">
                    {friendRequest.length}
                </span>
            </div>
            {isMenu == "notifications" && (
                <ul className='absolute rounded-2xl right-0 mt-2 p-4 z-50 w-[60vw] h-[300px] bg-slate-400 shadow-sm md:w-[500px] md:h-[500px]'>
                    {
                        friendRequest.length === 0 ? (
                            <div className='w-full h-full flex items-center justify-center'>
                                <h1 className='text-slate-950 text-sm md:text-xl text-cyan-200'>
                                    No Friend Requests
                                </h1>
                            </div>) :
                            friendRequest.map((item) => (
                                <li key={item._id} className='w-full h-[50px]  rounded flex items-center justify-between gap-2 p-2'>
                                    {item.sender.profilePic ? <img src={item.sender.profilePic}
                                        className='w-[25px] h-[25px] md:w-[45px] md:h-[45px]  object-cover rounded-full' /> : <div className='w-[40px] h-[40px] rounded-full bg-slate-500 flex items-center justify-center'> <User />
                                    </div>}
                                    <h1 className='text-slate-950 text-sm md:text-xl text-cyan-200'>
                                        {item.sender.fullName.toUpperCase()}
                                    </h1>
                                    <button onClick={(e) => { acceptFriendRequest(item._id) }} className='btn btn-xs btn-info md:btn-sm shadow-none border-none'>
                                        Accept
                                    </button>
                                </li>
                            ))
                    }
                </ul>)}


        </div>
    )
}

export default FriendRequest