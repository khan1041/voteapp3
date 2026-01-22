
import React from 'react'
import { useSelector } from 'react-redux'

function Confirm() {
 const user=useSelector((state)=>state.user.allrequsted)
console.log(user)
  return (
    <div>
      {user.map((item)=>{
        return(
            <div>
              <div>
                <img src={item.photo} alt="" className='w-16 h-16 rounded-full'/>
              </div>
            </div>
        )
      })}
    </div>
  )
}

export default Confirm
