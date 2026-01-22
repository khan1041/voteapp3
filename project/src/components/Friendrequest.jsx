
import React from 'react'
import { useSelector } from 'react-redux'
import Rightbar from './Rightbar'

function Friendrequest() {

    
    const suggetedUser=useSelector((i)=>i.user.otherUsers)
console.log(suggetedUser)

  return (
    <div>
      <div className='ml-20 mt-5'>
          
  {suggetedUser?.map((item)=>{
        return <Rightbar item={item}/>
    })}

      </div>
    </div>
  )
}

export default Friendrequest
