import React, { useEffect } from 'react'
import messageImg from './assets/message.png'
import { Routes, Route, Navigate } from 'react-router'
import ChatPage from './Pages/ChatPage'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import LoaderIcon from './Components/LoaderIcon'
import { useAuthStore } from './store/useAuthStore'
import { Toaster } from 'react-hot-toast'

function App() {


  const { userAuth, checkAuth, isCheckingAuth } = useAuthStore()


  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  if (isCheckingAuth) return <LoaderIcon />

  return (

    <div className='relative min-w-screen bg-black min-h-screen  flex items-center justify-center'>


      {/* toaster  */}
      <Toaster
        position='bottom-center'
        containerStyle={{
          zIndex: 99999999, // This forces the toasts to render above DaisyUI modals
        }}
        reverseOrder={true} toastOptions={{
          className: "z-[9999]"
        }} />


      <div className='absolute top-0 -m-12.5 blur-[100px] md:blur-[150px]  left-0 rotate-180  animate-pulse duration-150 '>
        <svg width="300" height="400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M200 200 H0 A200 200 0 0 1 200 0 V200 Z" fill="#21235d" />
        </svg>
      </div>


      <div className='absolute bottom-0 right-0 blur-[500px] md:blur-[170px] animate-pulse duration-150'>
        <svg width="400" height="400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M200 200 H0 A200 200 0 0 1 200 0 V200 Z" fill="#21235d" />
        </svg>
      </div>
      {/* <div className='absolute sm:blur-[2px] md:blur-[0px] top-5 right-15 rotate-45 w-[70px]  md:w-[100px] lg:w-[150px] '>
          <img src={messageImg} alt="message" />
        </div> */}

      {/* <div className='w-[80vw] rounded-[15px] h-[650px] bg-gray-900 backdrop-blur-[100px] '>app</div> */}
      <Routes>
        <Route path='/' element={userAuth ? <ChatPage /> : <Login />} />
        <Route path='/login' element={!userAuth ? <Login /> : <Navigate to={"/"} />} />
        <Route path='/signup' element={!userAuth ? <Signup /> : <Navigate to={"/"} />} />
      </Routes>

    </div>

  )
}

export default App