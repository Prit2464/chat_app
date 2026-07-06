import React, { useState } from 'react'
import { useChatStore } from "../store/useChatStore.js"
import { Check, X } from "lucide-react"
import toast from 'react-hot-toast'

function CreateGroup() {

    const { friends, createGroup, isCreateGroupOpen, setCreateGroupOpen } = useChatStore()

    const [selectedFriends, setSelectedFriends] = useState([])

    // console.log(selectedFriends, " selected friends in create group")
    const [groupName, setGroupName] = useState("")

    const handleCreateGroup = () => {
        if (!groupName) {
            toast.error("Please enter a group name")
            return
        }
        if (selectedFriends.length < 2) {
            toast.error("Please select at least 2 friends to create a group")
            return
        }
        createGroup(selectedFriends, groupName)
        setSelectedFriends([])
        setGroupName()
        setCreateGroupOpen(false)
    }

    return (
        <div className={`modal ${isCreateGroupOpen ? "modal-open" : ""}`}>
            <div className="modal-box w-[80vw] h-[85vh] bg-slate-900 p-1 text-cyan-500 ">
                <h1 className='text-xl font-bold pl-2 text-center'>Create Group</h1>
                <div className=" w-full flex flex-col gap-2 p-2 justify-center items-center mt-1">
                    <input id='group-name' type="text" value={groupName} placeholder="Group Name" className="input input-bordered w-full max-w-xs bg-slate-700 text-cyan-500" onChange={(e) => setGroupName(e.target.value)} />
                    {
                        selectedFriends.length > 0 &&
                        (<div className="flex flex-wrap w-full  max-h-[75px] overflow-y-auto border border-cyan-800 rounded-2xl p-2 gap-2">
                            {
                                selectedFriends.map((friend) => (
                                    <div key={friend._id} className="flex   gap-1 items-center bg-slate-700 p-1 rounded-[8px]">
                                        <p className='text-xs md:text-sm'>
                                            {friend.fullName.toUpperCase()}
                                        </p>
                                        <button onClick={() => setSelectedFriends(selectedFriends.filter((f) => f._id !== friend._id))}
                                            className={`btn btn-xs btn-error`}>
                                            <X size={14} color='white' />
                                        </button>
                                    </div>
                                ))}
                        </div>)
                    }

                    <div className="flex flex-col gap-2 p-2 w-full max-h-[50vh] overflow-y-auto border-b">
                        {
                            friends.length > 0 && friends.map((friend) => (
                                <div key={friend._id} className="flex gap-2 items-center justify-between bg-slate-700 p-1 rounded cursor-pointer" onClick={() => { }} >
                                    <div>
                                        {friend.profilePic ? <img src={friend.profilePic} alt="profile" className='w-7 h-7 md:w-10 md:h-10 rounded-full object-cover' /> : <div className='w-7 h-7 md:w-10 md:h-10 rounded-full bg-slate-500 flex items-center justify-center text-sm text-slate-200'>{friend.fullName[0]}</div>}
                                    </div>
                                    <div>
                                        {friend.fullName}
                                    </div>
                                    <div>
                                        <button onClick={() => setSelectedFriends([...selectedFriends, friend])}
                                            className={`btn btn-xs md:btn-sm ${selectedFriends.find((f) => f._id === friend._id) ? "btn-disabled" : "btn-primary"}`}>
                                            <Check size={14} color='cyan' />
                                        </button>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
                <div className="w-full flex justify-center ">
                    <button onClick={() => handleCreateGroup()} className='btn btn-success text-center'>Create Group</button>
                </div>

            </div>
            <form method="dialog" className="modal-backdrop">
                <button onClick={() => {
                    setCreateGroupOpen(false)
                    setSelectedFriends([])
                    setGroupName("")
                }}>close</button>
            </form>
        </div>
    )
}

export default CreateGroup