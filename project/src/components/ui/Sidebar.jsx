
import React from 'react'
import { icons } from '@/page/Icon';
import { FaHome, FaUserFriends, FaVideo, FaStore, FaBell, FaBars } from 'react-icons/fa';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { Link } from 'react-router-dom';

function Sidebar() {

  return (
    <div>
        <div className="dark:bg-[#1b1b1c] bg-[#f2f4f7] text-black dark:text-gray-300 h-screen px-1  p-4 w-80 hidden md:block fixed top-0 left-0 mt-12 ">
            {/* Top Logo */}
            < div>
                <div className="flex items-center cursor-pointer gap-4 mt-2 hover:bg-gray-200 px-3 py-2 rounded-lg dark:hover:bg-[#323233]">
                    <Avatar>
                        <AvatarImage src='' />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>

                    <h1 className=" text-lg font-semibold">KHAN</h1>
                </div>
            </div>

            {/* Menu */}
            <div className="flex flex-col ">
                {icons.map((item, index) => (
                    <div  >
                        <div

                            className="flex items-center gap-4 dark:text-gray-700 text-black hover:bg-gray-200 dark:hover:bg-[#323233] px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200"
                        >
                            {/* <div className="text-xl">{item.icon}</div> */}
                            <img src={item.img} alt="" className='w-10 h-10' />
                            <span className=" font-semibold dark:text-gray-300 text-black">{item.name}</span>
                        </div>
                    </div>
                ))}
            </div>

            <p className='absolute font-semibold bottom-16 pl-2 text-sm text-gray-400'>Privacy  · Terms  · Advertising  · Ad choices   · Cookies  ·   · Meta © 2025</p>
        </div>
    </div>
  )
}

export default Sidebar
