


import axios from 'axios';
import React, { useState } from 'react'
 import { AiOutlineLike } from "react-icons/ai";
import { MdOutlineModeComment } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { setPosts } from '@/redux/postSlice';
import { setSelectedUser } from '@/redux/userSlice';
function Posts({item}) {
 const user=useSelector((state)=>state.profle.user)
 const posts=useSelector((state)=>state?.user?.allblogs?.allpost)
 console.log(posts)

   console.log(user)
  const token=useSelector((state)=>state?.user?.Profile?.token)
     console.log(token)

    const [liked, setLiked] = useState(item?.likes?.includes(user?._id) || false);
    console.log(liked)

     const mern=useSelector((i)=>i)
      const [postLike, setPostLike] = useState(item?.likes?.length);

     console.log(postLike)

     const dispatch=useDispatch()
  const likeOrDislikeHandler = async () => {
        try {
            const action = liked ? 'dislike' : 'like';
            const res = await axios.get(`http://localhost:8000/app/auth/${action}/${item._id}`, {

              headers:{
             'Authorization':`Bearer${token}`
              },
              withCredentials: true });
            console.log(res.data);
            if (res.data.success) {
                const updatedLikes = liked ? postLike - 1 : postLike + 1;
                setPostLike(updatedLikes);
                setLiked(!liked);
               dispatch(setSelectedUser(liked))
                // apne post ko update krunga
                const updatedPostData = posts.map(p =>
                    p._id === item._id ? {
                        ...p,
                        likes: liked ? p.likes.filter(id => id !== user._id) : [...p.likes, user._id]
                    } : p
                );
                dispatch(setPosts(updatedPostData));
              //  toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
        }
    }




  return (
    <div>


     <div className='w-[550px] h-1/2 ml-16 bg-yellow-50 mt-3 shadow-lg'>
       <div className='flex gap-3 '>
        <div className=' '>
          <img src={item.adminPhoto} alt=""  className='w-12 h-12 rounded-full'/>
        </div>
        
       <h1 className='mt-2 font-serif'>{item.adminName}</h1> 
       </div>
       <div className='flex justify-center items-center'>
        <img src={item.blogImage} alt="" className='  ' />
       </div>
       <div className='flex justify-center  gap-40'>
        <div className='flex'>
          {
      liked ? <FaHeart onClick={likeOrDislikeHandler} size={'24'} className='cursor-pointer text-red-600' /> : <FaRegHeart onClick={likeOrDislikeHandler} size={'22px'} className='cursor-pointer hover:text-gray-600' />
          }
          <h1>like{postLike}</h1>
        </div>

        <div className='flex'>
<p className='text-2xl'> <MdOutlineModeComment />   </p>
comment..
        </div>

       </div>
    </div>
    </div> 
  )
}

export default Posts
