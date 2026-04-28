import React from 'react';

const ModernLife = () => {
  return (
    <section 
      className="w-full relative bg-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/img_copy_of_joyzen_gradient_filles06_3.png')" }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 py-16 sm:py-20 md:py-28 lg:py-32">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col items-center w-full max-w-2xl mx-auto gap-6 sm:gap-8 md:gap-10">
            
            {/* Title Section */}
            <div className="flex flex-col items-center w-full gap-1 sm:gap-2">
              <h2 className="font-epilogue text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal leading-tight text-black">
                Built for
              </h2>
              <p className="font-epilogue text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-tight text-black">
                Modern Life
              </p>
            </div>
            
            {/* Image */}
            <div className="bg-white/5 rounded-full shadow-md w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 overflow-hidden flex items-center justify-center flex-shrink-0">
              <img
                src="/images/img_image_11.png"
                alt="Modern healthcare representation"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Content */}
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 w-full items-center">
              <h3 className="font-satoshi text-lg sm:text-2xl md:text-3xl font-medium leading-tight text-center text-black">
                Focused on Root, Not Symptoms
              </h3>
              <p className="font-epilogue text-base sm:text-lg md:text-xl font-normal leading-relaxed text-center text-black">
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
