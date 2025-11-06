"use client"
import Link from 'next/link'; 
import React, { useRef, useState } from 'react';
 // Import Swiper React components
  import { Swiper, SwiperSlide } from 'swiper/react'; 
  // Import Swiper styles 
  import 'swiper/css'; import 'swiper/css/navigation'; 
  // import required modules 
  import { Navigation } from 'swiper/modules'; 
import { Button } from '@/components/ui/button';




function MySlider() {
  return (
    <div>
   
     
    <> 
    
    <Swiper navigation={true} modules={[Navigation]} className="mySwiper h-screen  bg-[orange] ">
     <SwiperSlide > 
     <div className='flex flex-col items-center justify-center h-full gap-3'> 
     <div className='font-bold text-3xl'> Explore Our Blogs </div> 
     <div>
      <Link href="detail">
       <Button>Explore</Button>
        </Link> 
        </div> 
        </div> 
        </SwiperSlide> 
        <SwiperSlide>Slide 2</SwiperSlide>
         <SwiperSlide>Slide 3</SwiperSlide> 
         <SwiperSlide>Slide 4</SwiperSlide> 
         <SwiperSlide>Slide 5</SwiperSlide> 
         <SwiperSlide>Slide 6</SwiperSlide> 
         <SwiperSlide>Slide 7</SwiperSlide> 
         <SwiperSlide>Slide 8</SwiperSlide> 
         <SwiperSlide>Slide 9</SwiperSlide>
          </Swiper> </>
          </div>
         
  )
}

export default MySlider