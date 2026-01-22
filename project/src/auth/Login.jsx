



//import { setAuthUser } from '@/redux/userSlice';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setAuthUser, setOnlineUsers, setProfile } from '@/redux/userSlice';
import { setOtherUsers } from '@/redux/userSlice';
import { setUser } from '@/redux/profileSlice';
function Login() {
 const token=useSelector((item)=>item)
console.log(token)
   
   

const[data,setData]=useState("")



   const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
 
 const  onSubmitHandler=async(e)=>{
 e.preventDefault();


try {
 // setLoading(true)

  const response=await fetch(`http://localhost:8000/app/auth/login`,{

    method:"POST",
    headers:{
     "Content-Type":"application/json"
     
    },
   
body:JSON.stringify(user)

   })

   console.log(response)
   if(response.ok){
     const res_data=await response.json()
   
   dispatch(setAuthUser(res_data.token))
   dispatch(setProfile(res_data))
  navigate("/")
}
   else{
     alert("field")
   //  setLoading(false)
   }
       
    } catch (error) {
    console.log(error)
}

 }


  // const onSubmitHandler = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const res = await axios.post(`http://localhost:8000/app/auth/login`, user, {
  //       headers: {
  //         'Content-Type': 'application/json'
  //       },
  //       withCredentials: true
  //     });
  //     navigate("/");
  //     console.log(res);
  //     if(res.data){
  //       dispatch(setAuthUser(res.data.token))
  //       //dispatch(setAuthUser(res.data))

  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  //   setUser({
  //     username: "",
  //     password: ""
  //   })
  // }

  return (
    <div>
      <div className='bg-slate-100 h-screen flex flex-col items-center md:flex-row md:justify-evenly login-page'>

    <div className='text-box'>
        <h1 className='text-blue-600 text-6xl font-bold py-5' >facebook</h1>
        <h4 className='text-2xl' >Connect with friends and the world <br/>around you on Facebook</h4>
    </div>

      <div className='max-w-10/12 h-auto'>
    <form onSubmit={onSubmitHandler} className='w-full h-min bg-white shadow-lg rounded-lg mt-6'>

  <input type="email" placeholder='email or phonenumber' value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} className='w-11/12 h-14 m-3 p-5 border-2 border-solid border-gray-100 rounded-lg outline-none focus:outline-blue-500' />
     <input type="password" placeholder='password.' value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} className='w-11/12 h-14 p-5 m-3 border-2 border-solid border-gray-100 rounded-lg outline-none focus:outline-blue-500' />
   <button className='w-11/12 h-14 bg-blue-600 mt-4 rounded-lg m-3 text-white text-2xl font-semibold'>Login</button>
 
      <p className='text-blue-500 mt-5 cursor-pointer hover:underline flex justify-center'>forgot Password</p>
       <hr className='w-2/4 h-11 ml-32' />
       <div className='flex justify-center'>
              <button className='w-2/4 h-11  bg-green-600 text-white my-4 rounded-lg flex justify-center items-center '>Create new account</button>

       </div>
<p className='my-2 md:w-full flex justify-center'>

 <p>  <span className='font-semibold hover:underline'>create a page</span> for a celebrity, brand,or business.    </p>  
</p>

   
    </form>
      </div>
      </div>
    </div>
  )
}

export default Login



