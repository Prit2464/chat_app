import React, { useEffect, useRef } from 'react'
import { useChatStore } from '../store/useChatStore'
import ChatHeader from './ChatHeader'
import NoChatHistory from './NoChatHistory'
import MessageInput from './MessageInput'
import { useAuthStore } from '../store/useAuthStore'

function ChatContainer() {

    const { selectedChat, getMessagesById, messages, subscribeToMessage, unsubscribeTomessage } = useChatStore()
    const { userAuth } = useAuthStore()
    const messagesEndRef = useRef(null)

    useEffect(() => {
        // console.log(messages, "selected messages in chat container")
        subscribeToMessage()
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
        }
        return () => {

            unsubscribeTomessage()
        }

    }, [messages, subscribeToMessage, unsubscribeTomessage])



    return (
        <>
            <ChatHeader />
            <div className="flex-1 px-5 w-full  overflow-y-auto py-8">
                {
                    messages.length > 0 ? (<div className="max-w-6xl mx-auto space-y-4">
                        {
                            messages.map((msg) => (
                                <div key={msg._id} className={`chat ${msg.sender._id === userAuth._id ? "chat-end" : "chat-start"}`}>
                                    <div className={` chat-bubble relative ${msg.sender._id === userAuth._id
                                        ? "bg-cyan-600 text-white"
                                        : "bg-slate-800 text-slate-200"
                                        } `}>
                                        {msg.image && (<img src={msg.image} className='rounded-lg h-48 object-cover' />)}
                                        {msg.content && <p className='mt-2'>{msg.content}</p>}
                                        <p className="text-xs mt-1 opacity-75 flex items-center gap-1">
                                            {new Date(msg.createdAt).toLocaleTimeString(undefined, {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                        </p>
                                    </div>
                                </div>
                            ))
                        }
                        <div ref={messagesEndRef}></div>

                    </div>
                    ) : (<NoChatHistory name={selectedChat?.name} />)
                }

            </div>
            <MessageInput />
        </>

    )
}

export default ChatContainer