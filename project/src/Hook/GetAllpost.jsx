
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setAllblogs } from '@/redux/userSlice'
import { setPosts } from '@/redux/postSlice';

function GetAllpost() {
  
const token=useSelector((state)=>state?.user?.Profile?.token)
console.log(token)



const dispatch=useDispatch()
    const userAlldata = async() => {
          try {
              const response=await fetch(`http://localhost:8000/app/auth/getAllblog`,{
                method:'get',
                  headers:{
             Authorization:`Bearer${token}`
                   }
              })
              if(response.ok){
                const data=await response.json()
                 
                dispatch(setPosts(data))
                dispatch(setAllblogs(data))
                      }
            } catch (error) {            
              console.log(error)
            }
            }
    
    useEffect(()=>{
 userAlldata()

    },[])
  return (
    <div>
      
    </div>
  )
}

export default GetAllpost
