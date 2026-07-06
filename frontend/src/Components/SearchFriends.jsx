import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import React from 'react'
import { axiosInstance } from '../lib/axios.js'
import { User } from 'lucide-react'
import { useFriendsStore } from '../store/useFriendsStore.js'

function SearchFriends() {

  const { sendFriendRequest, friendRequest } = useFriendsStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [data, setData] = useState([])

  // const debouncedSearchTerm = useDebounce(searchTerm, 2 * 1000)

  useEffect(() => {

    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        handleSearch(searchTerm)
      }
    }, 300)

    return () => clearTimeout(delayDebounceFn)

  }, [searchTerm])


  const handleSearch = async (value) => {
    // setLoading(true)
    try {
      const res = await axiosInstance.get(`/friends/searchFriends?search=${value}`)
      console.log(res.data, " from search result")
      setData(res.data)
      // setLoading(false)
    } catch (error) {
      console.log("error in search friend ", error)
      // setLoading(false)
    }
  }
  return (
    <dialog id="Search_friend_modal" className="modal">
      <div className="modal-box  shadow-none w-[80vw] h-[80vh] bg-slate-900 p-1 ">
        <div className='h-full w-full flex flex-col items-center justify-center'>
          <div className='w-full h-[30px] flex justify-center items-center  mt-1.5 '>
            <div className='w-[80%]'>
              <label className="input  bg-slate-900 w-[210px] h-[30px] border-1 border-slate-400 md:w-[80%]  ">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="#fff"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </g>
                </svg>
                <input onChange={(e) => setSearchTerm(e.target.value)} type="search" className="grow  bg-slate-700 text-cyan-100 pl-1" placeholder="Search For Friends..." />
              </label>
            </div>
            <div>
              {/* modal close button */}
              <form method="dialog" className='flex items-center justify-center'>
                {/* if there is a button in form, it will close the modal */}
                <button className="btn btn-sm border-none bg-slate-700 p-0 shadow-none"><X className='text-cyan-500 bg-slate-700' /></button>
              </form>
            </div>

          </div>
          <div className='w-full h-[80%]'>


            <div className='w-full h-full flex flex-col items-center justify-start gap-2 overflow-y-auto p-2'>
              {data.map((item) => {
                return (

                  <div key={item._id} className='w-full h-[50px] bg-slate-700 rounded flex items-center justify-start gap-6 p-2'>

                    {item.profilePic ? (<img src={item.profilePic} alt="profile" className='rounded-full w-[40px]
                    h-[40px] border-2 border-slate-50 object-cover' />) :
                      (<div className='w-[40px] h-[40px] rounded-full bg-slate-500 flex items-center justify-center'>
                        <User />
                      </div>)}
                    <div className='flex items-start justify-between w-full'>
                      <span className='inline-block text-cyan-100 text-sm'>{item.fullName}</span>
                      <button onClick={() => sendFriendRequest(item._id)} className='btn bg-slate-800 hover:bg-slate-950 border-none shadow-none btn-xs  sm:btn-sm '
                        disabled={friendRequest.some((req) => req.sender._id === item._id)}>
                        <span className='text-xs text-cyan-300'>Send request</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

          </div>
        </div>

      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  )
}

export default SearchFriends