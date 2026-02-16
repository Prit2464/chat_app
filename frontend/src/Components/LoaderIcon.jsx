import { Loader } from 'lucide-react'
import React from 'react'

function LoaderIcon() {

    return (
        <div className='flex items-center justify-center h-screen bg-black'>
            <Loader className='animate-spin text-cyan-200 w-[50px] h-[50px]' />
        </div>
    )
}

export default LoaderIcon