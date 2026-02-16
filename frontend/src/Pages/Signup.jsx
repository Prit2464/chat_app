import React, { useState } from 'react'
import { LockIcon, MailIcon, MessageCircleIcon, UserIcon } from "lucide-react"
import { Link } from "react-router";
import signupImg from "../assets/signup.png"
import { useAuthStore } from '../store/useAuthStore';
import LoaderIcon from '../Components/LoaderIcon';

function Signup() {
  const { signUp, isSigningUp } = useAuthStore()
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" })

  const handleSubmit = (e) => {
    e.preventDefault();
    signUp(formData)
  }
  if (isSigningUp) return <LoaderIcon />

  return (
    <div className="w-screen flex items-center justify-center p-4 bg-slate-900 ">
      <div className='w-full max-w-6xl md:w-[800px] h-[650px] border-1 rounded-[10px] border-gray-500'>

        <div className='w-full flex flex-col md:flex-row ' >
          {/* left  */}
          <div className='md:w-1/2 p-8 flex items-center justify-center md:border-r border-slate-600/30'>
            {/* header */}
            <div className='w-full max-w-md'>
              <div className='text-center mb-12'>
                <MessageCircleIcon className='w-12 h-12 mx-auto text-slate-400 mb-4' />
                <h2 className="text-2xl font-bold text-slate-200 mb-2">Create Account</h2>
                <p className="text-slate-400">Sign up for a new account</p>
              </div>

              {/* Form */}

              <form onSubmit={handleSubmit} className='space-y-6'>
                {/* Full name */}
                <div>
                  <label htmlFor="" className='block text-sm text-slate-300 mb-2'>Full Name</label>
                  <div className='relative'>
                    <UserIcon className='absolute left-3 top-1/2 -translate-y-1/2 mb-2 text-slate-400 ' />
                    <input type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className='w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent'
                      placeholder='John Doe'
                    />
                  </div>
                </div>
                <div>
                  <label className='block text-sm text-slate-300 mb-2'>Email</label>
                  <div className='relative'>
                    <MailIcon className='absolute left-3 top-1/2 -translate-y-1/2 mb-2 text-slate-400 ' />
                    <input type="text"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className='w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent'
                      placeholder='johndoe123@gmail.com'
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="" className='block text-sm text-slate-300 mb-2'>Password</label>
                  <div className='relative'>
                    <LockIcon className='absolute left-3 top-1/2 -translate-y-1/2 mb-2 text-slate-400 ' />
                    <input type="text"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className='w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent '
                    />
                  </div>
                </div>
                <button type='submit' className='w-full text-white font-medium bg-cyan-500 text-slate-900 py-2 rounded-2xl hover:bg-cyan-600 focus:ring-2 focus:ring-cyan-500 '>Sign Up</button>
              </form>
              <div className="mt-6 text-center text-slate-100">
                <Link to="/login" className="auth-link">
                  Already have an account? Login
                </Link>
              </div>

            </div>
          </div>
          {/* right  */}
          <div className='hidden md:w-1/2 md:flex md:flex-col items-center justify-center p-6 bg-gradient-to-bl from-slate-800/20 to-transparent '>
            <div>
              <img src={signupImg} alt="" className='w-full h-auto object-contain' />
            </div>
            <div className='mt-6 text-center'>
              <h3 className='text-xl font-medium text-cyan-400'>Start your journey today</h3>
              <div className='mt-4 flex justify-center gap-4'>
                <span className='inline-flex bg-cyan-300 p-1  font-medium text-xs rounded-4xl px-3'>Easy</span>
                <span className='inline-flex bg-cyan-300 p-1 font-medium text-xs rounded-4xl px-3'>Free</span>
              </div>
            </div>

          </div>
        </div>
      </div>


    </div>
  )
}

export default Signup