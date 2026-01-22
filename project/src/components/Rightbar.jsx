

import React, { useEffect, useState } from 'react'
import { icons } from '@/page/Icon'
import outherUser from '@/Hook/outherUser'
import { useDispatch, useSelector } from 'react-redux'
import { IoMdGitMerge } from 'react-icons/io'
import { setSelectedUser } from '@/redux/userSlice'

function Rightbar({item}) {
  const dispatc=useDispatch(setSelectedUser(item))
  const data=useSelector((item)=>item)
  console.log(data)
 const user=useSelector((state)=>state.profle.user)

const [requsted,setReusted]=useState(item?.friendRequests?.includes(user?._id) || false)
const suggetedUser=useSelector((i)=>i.user.otherUsers)
console.log(suggetedUser)

//friend request send
const dispatch=useDispatch()
const token=useSelector((state)=>state?.user?.Profile?.token)
console.log(token)
   
const datase=useSelector((state)=>state.user.selectedUser)
console.log(datase)

   const sendrequsted=async()=>{
   try {
                const action = requsted ? 'cancel' : 'request';

          const response=await fetch(`http://localhost:8000/app/auth/${action}/${item._id}`,{
            method:'post',
              headers:{
         Authorization:`Bearer${token}`
               }
          })
          if(response.ok){
            const data=await response.json()
             setReusted(!requsted)
           //dispatch(setSelectedUser(requsted))
                  }
        } catch (error) {            
          console.log(error)
        }

 }

useEffect(()=>{

},[])




  return (
    <div className=' '>
    
   
     <div className='flex justify-center'>
      <div>
            <img src={item.photo} alt="" className='h-14 w-14 rounded-full' />
         <h1 className='font-semibold'>{item.username}</h1>
<div className='flex gap-2'>

 <button className='bg-blue-700 w-25 text-white rounded  '>{requsted?<p onClick={sendrequsted} className='text-black font-semibold bg-gray-400 rounded  '> CancleRequest  </p>: <p onClick={sendrequsted}>  AddFriend</p> }</button>
<button className='bg-gray-300 rounded'>{requsted?``:"Remove"} </button>
</div>
   
      </div>
  
</div>

   </div>
  )
}

export default Rightbar
