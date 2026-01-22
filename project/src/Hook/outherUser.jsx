
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setOtherUsers } from '@/redux/userSlice'
function outherUser() {

     const dispatch=useDispatch()

   const token=useSelector((state)=>state?.user?.Profile?.token)
    console.log(token)
   
//  const suggetedUser = async() => {
//     try {
//       const res = await axios.get(`http://localhost:8000/app/auth/alluser`, {
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization':`Bearer${token}`
          
//         },
//         withCredentials: true
//       });
//       //navigate("/");
//       console.log(res);
//       dispatch(setOtherUsers(res.data));
//       if(res.data){
//       }
//     } catch (error) {
//       console.log(error);
//         }}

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
 })




  return (
    <div>
      
    </div>
  )
}

export default outherUser
