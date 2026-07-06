import React from 'react'
import { useChatStore } from '../store/useChatStore'
import { UsersRound } from 'lucide-react';
import Friends from './Friends';

function Groups() {

    const { groups, setSelectedChat, getMessagesById } = useChatStore()

    // console.log(groups)

    return (
        <div className="space-y-2 animate-in fade-in duration-300">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Your Groups</h3>
            {/* You will map over your actual groups array here */}
            {groups.length > 0 ? groups.map((group) => (
                <div onClick={() => {
                    // setSelectedChat(group)
                    getMessagesById(group)
                }} key={group._id} className="p-3 px-4 flex items-center justify-between rounded-lg border  text-cyan-400 font-medium cursor-pointer hover:bg-gray-600">
                    <UsersRound />
                    <div className=''>
                        <h3>
                            {group.chatName.toUpperCase()}
                        </h3>
                    </div>
                </div>
            )) : (
                <div className="p-3  rounded-lg border border-cyan-800 text-cyan-400 font-medium">
                    No groups found. Create or join groups to see them here!
                </div>
            )}
        </div>
    )
}

export default Groups