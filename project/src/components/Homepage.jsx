
import React from 'react'
import Navber from './ui/Navber'
import Sidebar from './ui/Sidebar'
import PostShow from './PostShow'
import Rightbar from './Rightbar'
import outherUser from '@/Hook/outherUser'
import GetOutherUser from '@/Hook/GetOutherUser'
import UserProfile from '@/Hook/UserProfile'
import GetAllpost from '@/Hook/GetAllpost'
import { useSelector } from 'react-redux'
import Friendrequest from './Friendrequest'
function Homepage() {
   GetOutherUser()
   GetAllpost()
   const select=useSelector((state)=>state)
   console.log(select)
  return (
    <div>
        <Navber/>
     <div className='flex justify-center '>
        <Sidebar/>
   <div className='ml-47'>
<PostShow/> 
   </div>
   <div className='mt-10'>
         <Friendrequest/>

   </div>
    </div>
    </div>
  )
}

export default Homepage
