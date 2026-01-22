

import React from 'react'
import { icons } from '@/page/Icon'
import Posts from './ui/Posts'
import Story from './Story'
import Rightbar from './Rightbar'
import GetAllpost from '@/Hook/GetAllpost'
import { useSelector } from 'react-redux'

function PostShow() {
GetAllpost()
const allposts=useSelector((state)=>state?.user?.allblogs?.allpost)
console.log(allposts)

  return (
    <div>
      <div className=''>
     <Story/>
      </div>
    <div className='flex'>
        
        <div>
        {allposts?.map((item)=>{
        return <Posts item={item}/>
    })}
        </div>
    </div>
    </div>
  )
}

export default PostShow
