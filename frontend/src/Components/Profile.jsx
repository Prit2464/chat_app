import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { User } from 'lucide-react';
import EditProfileModal from './EditProfileModal';
import { LogOut, UserPen } from 'lucide-react';

function Profile({ isMenu, setIsMenu }) {

    const { userAuth, logout } = useAuthStore()

    return (
        <>
            <div className='relative'>
                <div onClick={() => setIsMenu("profile")} className='btn btn-sm bg-slate-800 shadow-none border-none p-2 py-0'>
                    {
                        userAuth.profilePic ? (
                            <img src={userAuth.profilePic} className='w-[35px] h-[35px] rounded-full object-cover' alt="profilepic" />
                        ) : (<User className='text-cyan-400' />)
                    }
                </div>
                {
                    isMenu === "profile" && (
                        <ul className='absolute right-0 mt-2 p-4 rounded
                         z-50 w-[150px] bg-slate-400 shadow-sm '>
                            <li className='h-[30px]'>
                                <button onClick={() => {
                                    document.getElementById("edit_profile").showModal()
                                    setIsMenu("")
                                }} className='btn btn-sm w-full'>
                                    Edit Profile <UserPen size={17} />
                                </button>

                            </li>
                            <li className='h-[30px]'>
                                <button onClick={() => logout()} className='mt-1 mb-0.5 btn btn-sm btn-warning w-full'>
                                    logout <LogOut className='ml-2' />
                                </button>

                            </li>
                        </ul>
                    )
                }

            </div>
            <EditProfileModal />
        </>


    )
}

export default Profile