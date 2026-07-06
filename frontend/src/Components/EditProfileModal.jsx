import React, { useState, useRef } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { User } from 'lucide-react';

function EditProfileModal() {


    const { userAuth, updateProfile } = useAuthStore()
    const [selectedImg, setSelectedImg] = useState(null);

    const fileInputRef = useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onloadend = async () => {
            const base64Image = reader.result;
            setSelectedImg(base64Image);
            // console.log("Base64 Image:", base64Image)
            await updateProfile({ profilePic: base64Image });
        };

    };
    return (
        <dialog id="edit_profile" className="modal">
            <div className="modal-box w-[60%] h-[40%] bg-slate-800 text-cyan-400 flex flex-col items-center justify-center gap-2">
                <div className="avatar online w-[100px] h-[100px] md:w-[150px] md:h-[150px] felx items-center justify-center">
                    <button
                        className="w-[80%] h-[80%] rounded-full overflow-hidden relative group flex items-center justify-center"
                        onClick={() => fileInputRef.current.click()}
                    >
                        {
                            selectedImg || userAuth.profilePic ?
                                <img
                                    src={selectedImg || userAuth.profilePic || "/avatar.png"}
                                    alt="User image"
                                    className="size-full object-cover"
                                /> : <User strokeWidth={0.5}  className='w-full h-full' />

                        }
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <span className="text-white text-xs">Change</span>
                        </div>
                    </button>

                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        className="hidden"
                    />
                </div>
                <div className='w-full text-center'>
                    <h3 className="text-slate-200 font-medium text-md md:text-lg text-base w-full ">
                        {userAuth.fullName.toUpperCase()}
                    </h3>
                </div>
            </div>
            <form method="dialog" className="modal-backdrop">
                <button>close</button>
            </form>
        </dialog>
    )
}

export default EditProfileModal