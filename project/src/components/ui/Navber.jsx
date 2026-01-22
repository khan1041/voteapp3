


import React from 'react'
import  { useRef, useState } from "react";
import { FaHome, FaUserFriends, FaStore, FaBell, FaSearch, FaMoon, FaSun } from "react-icons/fa";
import { MdOutlineOndemandVideo } from "react-icons/md";
import { IoMdMenu } from "react-icons/io";
import { setAllblogs, setOnlineUsers, setOtherUsers, setRemoveToken, setSelectedUser } from '@/redux/userSlice';
// import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MdLogout } from "react-icons/md";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { useDispatch } from 'react-redux';
import { setProfile } from '@/redux/userSlice';
import { Link, useNavigate } from 'react-router-dom';
import { setPosts } from '@/redux/postSlice';
function Navber() {
const dispatch=useDispatch()

const navigate=useNavigate()

  const logout=()=>{
        dispatch(setProfile(null))
        dispatch(setOtherUsers(null))
        dispatch(setRemoveToken(null))
        dispatch(setAllblogs(null))
        dispatch(setOnlineUsers(null))
        dispatch(setPosts(null))
        dispatch(setSelectedUser(null))
  }

  return (
    <div>
        <nav className="dark:bg-[#262829] bg-white shadow fixed w-full z-50">
      <div className=" px-4 py-2 md:py-0 flex justify-between items-center">
        {/* Left Section - Logo + Search */}
        <div className="flex items-center space-x-3">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Facebook_Logo_2023.png/1200px-Facebook_Logo_2023.png" alt="" className="w-10 h-10 cursor-pointer"  />
          {/* <FaFacebook className="text-blue-600 text-4xl" /> */}
          <div className="relative  flex items-center dark:bg-[#323233] bg-[#f2f4f7] px-3 p-2 rounded-full">
            <FaSearch className="text-gray-400" />
            <input
              type="text"
              placeholder="Search Facebook"
          
              className="dark:bg-[#323233] bg-[#f2f4f7] ml-2 outline-none text-sm w-28 md:w-45 text-black dark:text-white"
            />

            {/* {suggestions.length > 0 && (
              <ul className="absolute top-10 left-0 w-full bg-white dark:bg-[#323233] text-black dark:text-white shadow-lg rounded z-50">
                {suggestions.map((user) => (
                  <li
                    className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-[#404244] cursor-pointer"
                 
                  >
                    <img src={user.profilePicture || userLogo} alt="" className="w-8 h-8 rounded-full" />
                    <span>{user.firstname} {user.lastname}</span>
                  </li>
                ))}
              </ul>
            )} */}
          </div>
        </div>

        {/* Center Section - Navigation Icons */}
        <div className="hidden md:flex  space-x-8 mt-2">
          <button className="border-b-3 border-blue-600 w-[100px] flex items-center justify-center pb-3"><FaHome className="text-3xl text-blue-600 cursor-pointer hover:text-blue-700 " /></button>
          <button className="w-[100px] flex items-center justify-center hover:bg-gray-200/10 rounded-lg transition-all "><FaUserFriends className="text-3xl text-gray-400 cursor-pointer" /></button>
          <button className="w-[100px] flex items-center justify-center hover:bg-gray-200/10 rounded-lg transition-all "><MdOutlineOndemandVideo className="text-3xl text-gray-400 cursor-pointer" /></button>
          <button className="w-[100px] flex items-center justify-center hover:bg-gray-200/10 rounded-lg transition-all "><FaStore className="text-3xl text-gray-400 cursor-pointer " /></button>


        </div>

        {/* Right Section - Profile & Icons */}
        <div className="flex  items-center justify-end space-x-4 w-[400px]">
          <FaBell className="text-xl text-gray-600 cursor-pointer hover:text-blue-600 hidden md:block" />
          <IoMdMenu className="text-2xl text-gray-600 cursor-pointer hover:text-blue-600 hidden md:block" />
          <DropdownMenu className=" bg-white text-black dark:text-white">
            <DropdownMenuTrigger asChild>
              <Avatar>
                <AvatarImage />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 bg-[#262829] text-white border-none text-2xl " align="start">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem >
                  Profile
                  <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem >
                  friend
                  <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Settings
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Keyboard shortcuts
                  <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />

              <DropdownMenuItem className="flex gap-2 items-center hover:bg-[#3a3c3d]" >
                <div className="bg-[#3a3c3d] text-gray-300 p-2 rounded-full">
                  {/* {
                    theme === 'light' ? <FaMoon className="text-gray-200" /> : <FaSun className="text-gray-200" />
                  } */}
                </div>
                Display
                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex gap-2 items-center dark:hover:bg-[#323233]">
                <div className="bg-[#3a3c3d] p-2 rounded-full"><MdLogout width={10} height={10} className="h-10 w-10 text-gray-200" /></div>
              <Link to={`/login`}>  <h1 onClick={logout}>Log out </h1>   </Link>  
                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
    </div>
  )
}

export default Navber
