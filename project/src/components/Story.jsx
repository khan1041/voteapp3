
import React from 'react'
import { icons } from '@/page/Icon'
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Card, CardContent } from "@/components/ui/card"
import Rightbar from './Rightbar'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useSelector } from 'react-redux'
import GetStories from '@/Hook/GetStories'
function Story() {
GetStories()
 const user=useSelector((state)=>state?.user?.Profile?.userId)
  console.log(user)
const story=useSelector((item)=>item?.user?.storyies?.stories)
console.log(story)
  return (
    <div className='flex ml-5'>
       <div className='mt-18 flex justify-center items-center w-40 shadow-md bg-blue-400 h-[171px] rounded'>
            <div>
          
                <div className='h-24'>
                  <img src={user?.photo} alt="" className='w-24 h-24 rounded-full' />
              </div>
             <div className='bg-white h-full rounded '>
              <h1>{user?.email}</h1>
             </div>
            </div>
            
             </div>
 
  <Carousel className="w-full flex  max-w-sm mt-16 ml-10">
      
      <CarouselContent className="-ml-1 w-2xl ">
     
        {story?.map(( index) => (
          
          <CarouselItem key={index._id} className="pl-1 md:basis-1/3 lg:basis-1/4 h-1/2 ">
            <div className="p-1">
              <Card className=" h-44  ">
                <CardContent className="flex aspect-square items-center justify-center p-6">
                <img src={index.imagePost} alt="" />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>  


  
    </div>
  )
}

export default Story
