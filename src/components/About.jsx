import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedTitle from "./AnimatedTitle";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipanimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacer: true,
      },
    });
    clipanimation.to('.mask-clip-path',{
      width:'100vw',
      height:'100vh',
      borderRadius:'2px'
    })
  });
  return (
    <div id="about" className="min-h-screen w-screen ">
      <div className="flex flex-col  items-center mt-36 mb-8 gap-5 relative">
        <h2 className="uppercase ">welcome to <span className="font-bold text-yellow-400">Nhs</span> zone</h2>
        <AnimatedTitle title='NHS Zone is your one  stop Tech Shop ' containerClass='mt-5 !text-center !text-black'/>
        <div className="absolute bottom-[-80dvh] left-1/2 w-full max-w-96 -translate-x-1/2 text-center text-lg md:max-w-[34rem]">
          <p><b> Quality tech for every enthusiast.</b> </p>
          <p className="text-gray-500 font-extralight ">
           NHS Zone is your one-stop tech shop, offering the latest laptops, smartphones, and gadgets
          </p>
        </div>
      </div>
      <div id="clip" className="h-dvh w-screen ">
        <div
          className="mask-clip-path absolute left-1/2 top-0 z-20 h-[60vh] w-96 origin-center -translate-x-1/2 overflow-hidden rounded-3xl md:w-[30vw]"
         
        >
          <img
            src="/images/aboutImg-1.jpg"
            alt="background"
            className="absolute top-0 left-0 w-full h-full  object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
