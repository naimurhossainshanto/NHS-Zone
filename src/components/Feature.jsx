import { useEffect, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// BentoCard Component
const BentoCard = ({ src, title, description }) => {
  return (
    <div className="relative h-full w-full perspective">
      <video
        loop
        muted
        autoPlay
        className="absolute top-0 left-0 h-full w-full object-cover object-center"
        src={src}
      ></video>
      <div className="absolute top-0 left-0 h-full w-full flex flex-col">
        <div className="">
          <h1 className="text-white/80 font-extrabold text-lg mx-2 uppercase">
            {title}
          </h1>
          {description && (
            <p className="text-white/80 mx-2 uppercase">{description}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Feature Section
const Feature = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { rotateY: 0, transformPerspective: 1000 },
        {
          rotateY: 360,
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: card,
            start: "top 20%", // viewport এ ঢুকলে শুরু
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section className="bg-black pb-32">
      <div className="container mx-auto px-3 md:px-10">
        {/* Section Top Text */}
        <div className="px-5 py-32">
          <p className="uppercase text-gray-500">into the product layer</p>
          <p className="max-w-md text-lg opacity-50 text-white/40">
            we bring you the best collection of gadgets and tech products all in
            one place. From the latest laptops, smartphones, headphones,
            speakers, monitors, and computer accessories, we ensure that every
            product comes with official warranty and authenticity guaranteed.
          </p>
        </div>

        {/* First Big Card */}
        <div
          ref={(el) => (cardsRef.current[0] = el)}
          className="border border-white/20 relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]"
        >
          <BentoCard
            src="/videos/f-v-2.mp4"
            title={<>Abc Phone </>}
            description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro nesciunt libero nulla!"
          />
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-2 grid-rows-3 h-[135vh] gap-7">
          <div
            ref={(el) => (cardsRef.current[1] = el)}
            className="relative col-span-2 overflow-hidden rounded-md transition-transform duration-300 ease-out row-span-1 md:col-span-1 border-white/20 border md:row-span-2"
          >
            <BentoCard
              src="/videos/f-v-1.mp4"
              title={<>xyz laptop</>}
              description={<>Lorem ipsum dolor sit amet </>}
            />
          </div>

          <div
            ref={(el) => (cardsRef.current[2] = el)}
            className="relative col-span-2 overflow-hidden rounded-md transition-transform duration-300 ease-out row-span-1 md:col-span-1 border-white/20 border ms-32 md:ms-0"
          >
            <BentoCard
              src="/videos/f-v-3.mp4"
              title={<>apple</>}
              description={<>Lorem ipsum dolor sit.</>}
            />
          </div>

          <div
            ref={(el) => (cardsRef.current[3] = el)}
            className="relative col-span-2 overflow-hidden rounded-md transition-transform duration-300 ease-out row-span-1 md:col-span-1 border-white/20 border me-14 md:me-0"
          >
            <BentoCard
              src="/videos/f-v-4.mp4"
              title={<>Ram</>}
              description={<>Lorem ipsum dolor sit.</>}
            />
          </div>

          {/* Static Coming Soon Card */}
          <div className="relative col-span-1 row-span-1 overflow-hidden rounded-md transition-transform duration-300 ease-out">
            <div className="flex flex-col justify-between text-center h-full w-full bg-white/95">
              <h1 className="text-4xl md:text-5xl max-w-64 font-bold uppercase">
                coming soon Product
              </h1>
              <TiLocationArrow className="m-6 scale-[5] self-end" />
            </div>
          </div>

          <div
            ref={(el) => (cardsRef.current[4] = el)}
            className="relative col-span-2 overflow-hidden rounded-md transition-transform duration-300 ease-out row-span-1 md:col-span-1 border-white/20 border me-14 md:me-0"
          >
            <BentoCard
              src="/videos/f-v-5.mp4"
              title={<>Latest</>}
              description={
                <>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Cumque, in.
                </>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature;
