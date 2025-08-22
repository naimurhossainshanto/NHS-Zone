import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

const AnimatedTitle = ({title , containerClass}) => {
    const containerRef = useRef(null)
    useEffect(() => {
      const ctx = gsap.context(() => {
        const titleAnimation = gsap.timeline({
            scrollTrigger:{
                trigger:containerRef.current,
                start:'100px bottom',
                end:'center bottom',
                toggleActions:'play none none reverse'
            }
        })
        titleAnimation.to('.animated-word', {
            opacity:1,
            transform:'translate3d(0 ,0 ,0) rotateY(0deg) rotateX(0deg)',
            ease:'power2.inOut',
            stagger:0.02
        })
      }, containerRef)
      return ()=>ctx.revert();
    }, [])
    
  return (
   <div
   ref={containerRef}
   className={`flex flex-col gap-1 text-3xl uppercase leading-[.8] text-white sm:px-32 md:text-[3rem] ${containerClass}`} >
        {title.split('<br/>').map((line, index) =>{
          return  <div key={index} className='flex flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3'>
                {line.split(' ').map((word , i)=>{
                  return  <span key={i} className='font-black opacity-0 animated-word'
                    style={{
                        transform: "translate3d(10px, 51px, -60px) rotateY(60deg) rotateX(-40deg)",
    transformOrigin: "50% 50% -150px",
    willChange: "opacity, transform",
                    }} 
                    dangerouslySetInnerHTML={{__html: word}}
                    >

                    </span>
                })}
            </div>
        })}
        </div>
  )
}

export default AnimatedTitle