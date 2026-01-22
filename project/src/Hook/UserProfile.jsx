

import { setUser } from '@/redux/profileSlice';
import axios from 'axios';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setallrequsted } from '@/redux/userSlice';
function UserProfile() {
    const token=useSelector((state)=>state?.user?.Profile?.token)
    console.log(token)
   
    const data=useSelector((item)=>item)
    console.log(data)
const dispatch=useDispatch()
  useEffect(()=>{
const userAlldata = async() => {
      try {
          const response=await fetch(`http://localhost:8000/app/auth/profile`,{
            method:'get',
              headers:{
         Authorization:`Bearer${token}`
               }
          })
          if(response.ok){
            const data=await response.json()
             dispatch(setallrequsted(data))             
                  }
        } catch (error) {                
          console.log(error)
        }
        }
        userAlldata()
  },[])



  return (
    <div>
      zzzzz
    </div>
  )
}

export default UserProfile







