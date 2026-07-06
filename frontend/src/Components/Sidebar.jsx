import React, { useEffect, useState } from 'react'
import { UsersRound, Contact, User } from 'lucide-react';
import Friends from './Friends';
import Groups from './Groups';
import { useChatStore } from '../store/useChatStore';

function Sidebar({ setIsSidebarOpen, isSidebarOpen }) {

    const { friends, groups, getAllContacts, activeTab, setActiveTab, setCreateGroupOpen } = useChatStore()


    useEffect(() => {
        getAllContacts()

    }, [getAllContacts])



    return (
        <div className='w-full h-full flex flex-col items-center justify-center text-cyan-300 bg-slate-900'>
            <div className='w-full h-10 md:h-15 bg-slate-700 flex items-center border-b ' >
                <div className='tabs w-1/3 flex items-center justify-center h-full tabs-boxed bg-transparent border-r ' >
                    <button onClick={() => {
                        // document.getElementById("create_group").showModal()
                        setIsSidebarOpen(false)
                        setCreateGroupOpen(true)
                    }} className='tab text-cyan-400 p-0 w-full text-[10px] md:text-[12px] lg:text-[15px] '>Create Group</button>
                </div>
                <div onClick={() => setActiveTab("group")} className={`cursor-pointer tabs w-1/3 h-full flex justify-center items-center tabs-boxed text-center border-r  bg-transparent
                 `} title='Your Groups'>
                    <button className={`tab text-xs w-full h-full text-cyan-500 ${activeTab === "group" ? "tab-active bg-gray-800" : "text-cyan-400"
                        } `}>
                        <UsersRound className="sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </button>
                </div>
                <div onClick={() => setActiveTab("friends")} className='cursor-pointer tabs w-1/3 h-full flex justify-center items-center tabs-boxed bg-transparent' title='Your Contacts'>
                    <button className={`tab text-xs w-full h-full text-cyan-500 ${activeTab === "friends" ? "tab-active bg-gray-800" : "text-cyan-400"
                        } `}><Contact /></button>
                </div>
            </div>
            <div className='w-full h-full bg-gray-700 overflow-y-auto p-4' >

                {
                    <>
                        <div className={activeTab === "friends" ? "block" : "hidden"}>
                            <Friends setIsSidebarOpen={setIsSidebarOpen} isSidebarOpen={isSidebarOpen} />
                        </div>
                        <div className={activeTab === "group" ? "block" : "hidden"}  >
                            <Groups setIsSidebarOpen={setIsSidebarOpen} isSidebarOpen={isSidebarOpen} />
                        </div>
                    </>

                }
            </div>

        </div>
    )
}

export default Sidebar