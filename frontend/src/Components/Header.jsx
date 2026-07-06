import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router'
import Profile from './Profile'
import { Menu, X } from 'lucide-react';
import SearchFriends from './SearchFriends';
import FriendRequest from './FriendRequest'


function Header({ setIsSidebarOpen, isSidebarOpen }) {
    const [isMenu, setIsMenu] = useState(null)

    const headerRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                setIsMenu(null)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div className='h-[45px] md:h-[60px] w-[80%]  rounded-[15px] p-1 flex justify-between items-center z-49 bg-slate-800  border-1 mt-2 border-slate-700' ref={headerRef}>
            {/* left  */}
            <div className='flex flex-row items-center justify-center gap-2'>
                <div>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className='md:hidden btn-sm'>
                        {isSidebarOpen ? <X className='text-cyan-500 text-[50px]' /> : <Menu className='text-cyan-500 text-[7px] p-0' />}
                    </button>
                </div>
                <div>
                    <h3 className='text-[8px] md:text-lg  text-cyan-500'>
                        <Link to={"/"} className='hover:text-cyan-200'>Chat App</Link>
                    </h3>
                </div>

            </div>
            {/* middle search box */}
            <div>
                <button onClick={() => document.getElementById('Search_friend_modal').showModal()} className='input input-sm input-ghost text-[7px] h-[20px] md:text-[15px] md:h-[30px] bg-slate-800 hover:bg-slate-600 cursor-pointer  text-slate-400  hover:text-slate-950 border-1 border-slate-700 ml-1 md:ml-2'>
                    Search For Friends...
                </button>
            </div>
            {/* right */}
            <div className='flex items-center justify-between gap-1.5 md:gap-3'>
                <div className=''>
                    <FriendRequest isMenu={isMenu} setIsMenu={setIsMenu} />
                </div>
                <div className=''>
                    <Profile isMenu={isMenu} setIsMenu={setIsMenu} />
                </div>
            </div>
            <SearchFriends />
        </div>
    )
}

export default Header