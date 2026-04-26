import React from 'react';

const ModernLifeSection = () => {
  return (
    <section 
      className="w-full relative bg-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/img_copy_of_joyzen_gradient_filles06_3.png')" }}
    >
      <div className="w-full pt-[58px] sm:pt-[80px] md:pt-[98px] lg:pt-[116px] pb-[58px] sm:pb-[80px] md:pb-[98px] lg:pb-[116px] px-4 sm:px-6 lg:px-[56px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col items-center w-full sm:w-[90%] md:w-[75%] lg:w-[60%] mx-auto gap-[18px] sm:gap-[22px] md:gap-[26px]">
            <div className="flex flex-col items-center w-full">
              <h2 className="font-['Epilogue'] text-[25px] sm:text-[35px] md:text-[42px] lg:text-[50px] font-normal leading-[28px] sm:leading-[38px] md:leading-[45px] lg:leading-[52px] text-center text-black">
                Built for
              </h2>
              <p className="font-['Epilogue'] text-[40px] sm:text-[55px] md:text-[67px] lg:text-[80px] font-normal leading-[44px] sm:leading-[60px] md:leading-[72px] lg:leading-[82px] text-center text-black -mt-[8px] sm:-mt-[10px] md:-mt-[13px] lg:-mt-[16px]">
                Modern Life
              </p>
            </div>
            
            <div className="bg-white/[0.04] rounded-full shadow-[0px_2px_20px_#00000019] w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] md:w-[300px] md:h-[300px] lg:w-[340px] lg:h-[340px] overflow-hidden flex items-center justify-center">
              <img
                src="/images/img_image_11.png"
                alt="Modern healthcare representation"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex flex-col gap-[12px] sm:gap-[15px] md:gap-[18px] w-full items-center">
              <h3 className="font-['Satoshi'] text-[20px] sm:text-[24px] md:text-[28px] font-medium leading-[28px] sm:leading-[34px] md:leading-[38px] text-center text-black">
                Focused on Root, Not Symptoms
              </h3>
              <p className="font-['Epilogue'] text-[16px] sm:text-[18px] md:text-[20px] font-normal leading-[20px] sm:leading-[22px] md:leading-[24px] text-center text-black">
                Joyzen was built on a simple realization: life has changed, but healthcare has not kept up. Care still begins too late, Joyzen enables earlier understanding, proactive care, and continuous guidance.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full -mb-[25px] sm:-mb-[35px] md:-mb-[45px] lg:-mb-[50px] z-10">
        <img
          src="/images/img_frame_2147260740.png"
          alt=""
          className="w-full h-[50px] sm:h-[70px] md:h-[90px] lg:h-[100px] object-cover"
        />
      </div>
    </section>
  );
};

export default ModernLifeSection;