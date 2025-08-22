import { useEffect, useRef,  useState } from "react"

import Button from "./Button"
import { TiLocationArrow } from "react-icons/ti";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Loaded from "../utils/Loaded";
import {ScrollTrigger} from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1)
  const [hasclicked, setHasclicked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadedvideos, setLoadedvideos] = useState(0)
  const totalvideos = 3;
  const nextVideoref = useRef(null)

  const handleVideoLoad = () => {
    setLoadedvideos(prev => prev + 1)
  }

  const upcomingVideoIndex =(currentIndex % totalvideos) + 1
  
  const MiniVideoClick=() => {
    setHasclicked(true)
    setCurrentIndex(upcomingVideoIndex)
  }

  useEffect(() => {
    if(loadedvideos === totalvideos -1)
      setLoading(false)
  }, [loadedvideos,  ])
  
  useGSAP(() => {
  gsap.set('#video-frame', {
  clipPath: 'polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)',
  borderRadius: '0% 0% 40% 10%'
});

    gsap.from('#video-frame', {
      clipPath:'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      borderRadius:'0 0 0 0',
      ease:'power1.inOut',
      scrollTrigger:{
        trigger:'#video-frame',
        start:'center center',
        end:'bottom center',
        scrub:true
      }
    })
    
  }
  )

 useGSAP(() => {
  if (hasclicked) {
    gsap.set('#next-video', { visibility: 'visible' });
    gsap.to('#next-video', {
      transformOrigin: 'center center',
      scale: 1,
      width: '100%',
      height: '100%',
      duration: 1,
      ease:'power1.inOut',
      onstart:() => nextVideoref.current.play()
      
    });

    gsap.from('#current-video' ,{
      transformOrigin:'center center',
      scale:0,
      duration:1.5,
      ease:'power1.inOut'
    })
  }
}, { dependencies: [currentIndex], revertOnUpdate: true });


  const getVideosrc = (index) =>`videos/video${index}.mp4`



  
  return (
    <div className='relative h-dvh w-screen overflow-x-hidden '>
      {loading &&(
        <div className="flex justify-center items-center absolute z-[100] h-dvh w-screen overflow-hidden">
          <Loaded/>
        </div>
      )}

      <div id='video-frame' className='relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-[#000] '>
        <div>
          <div className='clip-path-[circle(50%_at_50%_50%)]  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 size-64 cursor-pointer rounded-lg overflow-hidden'>
          <div onClick={MiniVideoClick} className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100">
        
           <video
            ref={nextVideoref}
           src={getVideosrc(upcomingVideoIndex)}
           autoPlay
           muted
           loop
           id="current-video"
           className="scale-150 size-64 origin-center object-cover object-center"
           onLoadedData={handleVideoLoad}

           ></video>
          </div>
          </div>
          <video
          ref={nextVideoref}
           src={getVideosrc(currentIndex)}
           autoPlay
           muted
           loop
           id="next-video"
           className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-64 z-20 object-center object-cover invisible"
           onLoadedData={handleVideoLoad}
           >
           </video>

          <video
          autoPlay
          muted
          loop
          className="absolute left-0 top-0 size-full object-cover object-center"
           src={getVideosrc(currentIndex === totalvideos -1 ? 1: currentIndex)}></video>
        </div>
  
   <div className="absolute top-0 left-0 z-40 size-full ">
    <div className="mt-24 px-5 sm:px-10 ">
         <h1 className=" text-4xl  font-extrabold flex items-center text-white font-serif">NHS ZONE</h1>
         <p className="font-mono font-bold text-white">
          Thanks for choosing NHS ZONE! 
         </p>
       <Button 
  id='explore-gallery' 
  title='explore gallery' 
  leftIcon={<TiLocationArrow />} 
  containerClass='bg-yellow-400 flex items-center justify-center gap-1 '
/>

 <h1 id="last-text" className="uppercase z-40 text-white absolute bottom-5 right-5 font-extrabold text-8xl  ">
      nhs zone
   </h1>

       </div>
      </div>
     </div>
      <h1 id="last-text" className="uppercase  text-black/50 absolute bottom-5 right-5 font-extrabold text-8xl  ">
      nhs zone
   </h1>
    </div>
  )
}

export default Hero