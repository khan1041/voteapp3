
import { setOtherUsers } from '@/redux/userSlice'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function GetOutherUser() {
 const dispatch=useDispatch()
    const token=useSelector((state)=>state?.user?.Profile?.token)
     console.log(token)
   const suggetedUser=async()=>{
 try {
          const response=await fetch(`http://localhost:8000/app/auth/alluser`,{
            method:'get',
              headers:{
         Authorization:`Bearer${token}`
               }
          })
          if(response.ok){
            const data=await response.json()
             
            dispatch(setOtherUsers(data))
                  }
        } catch (error) {            
          console.log(error)
        }

 }
useEffect(()=>{
suggetedUser()

},[])
  return (
    <div>
      
    </div>
  )
}

export default GetOutherUser
