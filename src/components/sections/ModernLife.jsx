import React from 'react';

const ModernLife = () => {
  return (
    <section className="w-full relative bg-white overflow-hidden">

      {/* ✅ BACKGROUND LAYERS */}
      <div className="absolute inset-0 overflow-hidden">

        {/* BASE */}
        <div className="
          absolute inset-0
          bg-[linear-gradient(180deg,#ffffff_0%,#faf9f6_55%,#f1efe9_100%)]
        " />

        {/* LEFT BLUE */}
<div className="
  absolute
  bottom-[-6%] sm:bottom-[-8%] md:bottom-[-10%] lg:bottom-0
  left-[-10%]

  w-[45vw] sm:w-[35vw] md:w-[30vw]
  h-[20vw] sm:h-[14vw] md:h-[10vw]

  bg-[#9fd3ff]
  opacity-60
  blur-[80px]
  rounded-full
" />

{/* RIGHT GREEN */}
<div className="
  absolute
  bottom-[-6%] sm:bottom-[-8%] md:bottom-[-10%] lg:bottom-0
  right-[-10%]

  w-[75vw] sm:w-[70vw] md:w-[65vw]
  h-[25vw] sm:h-[20vw] md:h-[15vw]

  bg-[#6f8f6b]
  opacity-65
  blur-[80px]
  rounded-full
" />

{/* CENTER BLEND */}
<div className="
  absolute
  bottom-[-2%] sm:bottom-[-4%] md:bottom-[-5%]
  left-1/2 -translate-x-1/2

  w-[90vw] sm:w-[80vw] md:w-[70vw]
  h-[40vw] sm:h-[35vw] md:h-[30vw]

  bg-[#dcd8cf]
  opacity-30
  blur-[140px]
  rounded-full
" />

      </div>

      {/* ✅ CONTENT */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 py-16 sm:py-20 md:py-28 lg:py-32">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col items-center w-full max-w-2xl mx-auto gap-6 sm:gap-8 md:gap-10">
            
            {/* Title */}
            <div className="flex flex-col items-center w-full gap-1 sm:gap-2">
              <h2 className="font-epilogue text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-black">
                Built for
              </h2>
              <p className="font-epilogue text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-black">
                Modern Life
              </p>
            </div>
            
            {/* Image */}
            <div className="bg-white/5 rounded-full shadow-md w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 overflow-hidden flex items-center justify-center">
              <img
                src="/images/img_image_11.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Content */}
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 w-full items-center">
              <h3 className="font-satoshi text-lg sm:text-2xl md:text-3xl text-center text-black">
                Focused on Root, Not Symptoms
              </h3>
              <p className="font-epilogue text-base sm:text-lg md:text-xl text-center text-black">
                Joyzen was built on a simple realization: life has changed, but healthcare has not kept up. Care still begins too late, Joyzen enables earlier understanding, proactive care, and continuous guidance.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="relative w-full h-12 sm:h-16 md:h-20 lg:h-24 -mb-1 overflow-hidden">
        <img
          src="/images/img_frame_2147260740.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

    </section>
  );
};

export default ModernLife;