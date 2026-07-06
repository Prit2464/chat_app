import React, { useRef, useState, useEffect } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import Header from '../Components/Header'
import Sidebar from '../Components/Sidebar'
import ChatBox from '../Components/ChatBox'
import { PanelRightClose } from 'lucide-react';
import CreateGroup from '../Components/CreateGroup'
import ChatContainer from '../Components/ChatContainer'
import { useChatStore } from '../store/useChatStore'


function ChatPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


  const { userAuth } = useAuthStore()

  const { selectedChat } = useChatStore()
  const drawerRef = useRef(null)

  if (drawerRef.current) {
    drawerRef.current.checked = false;
  }


  return (
    <div className="w-screen h-screen px-2 bg-slate-800 flex flex-col  items-center gap-1">
      {userAuth && <Header setIsSidebarOpen={setIsSidebarOpen} isSidebarOpen={isSidebarOpen} />}

      <div className="flex relative border rounded-2xl
       border-cyan-700 overflow-hidden w-[95%] h-[95%] m-1.5">
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black bg-opacity-50 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* left side */}
        <aside
          className={`
            absolute inset-y-0 left-0 z-30 h-full bg-white border-r border-gray-400 transform transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            w-4/5 sm:w-80 md:w-1/3 md:translate-x-0 md:relative md:shadow-none
          `}
        >
          <Sidebar setIsSidebarOpen={setIsSidebarOpen} isSidebarOpen={isSidebarOpen}  />
        </aside>

        {/* right side  */}
        <div className='flex-1 flex flex-col '>
          {
            selectedChat ? <ChatContainer /> : <div className='w-full h-full flex items-center justify-center  text-slate-200 justify-center'> <h4 className=' sm:text-sm' > Select a chat to start a conversation</h4>
            </div>
          }
        </div>


      </div>
      {/* <CreateGroup /> */}
      <CreateGroup />
    </div>

  )
}

export default ChatPage