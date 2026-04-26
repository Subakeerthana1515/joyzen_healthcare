import React from 'react';

const IntroSection = () => {
  return (
    <section 
      className="w-full relative bg-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/img_copy_of_joyzen_gradient_filles01_2.png')" }}
    >
      <div className="w-full pt-[129px] sm:pt-[180px] md:pt-[220px] lg:pt-[258px] pb-[129px] sm:pb-[180px] md:pb-[220px] lg:pb-[258px] px-4 sm:px-6 lg:px-[56px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-row justify-center items-center w-full">
            <p className="font-['Satoshi'] text-[20px] sm:text-[28px] md:text-[34px] lg:text-[40px] font-medium leading-[24px] sm:leading-[32px] md:leading-[38px] lg:leading-[44px] text-center text-black mx-[16px] sm:mx-[40px] md:mx-[70px] lg:mx-[106px]">
              <span className="text-[#ef8f60]">Joyzen</span>
              <span> replaces fragmented care with a continuous system   where hormones, fertility, and long-term health are managed together. Online or in clinic, it is the same person guiding your care. Tracking your progress. </span>
              <span className="text-black/30">Adjusting your treatment. Moving you forward. Joyzen connects you to the right doctor   and keeps your care continuous across every step. Always accessible speak to your doctor anytime not just during appointment.</span>
            </p>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full -mb-[25px] sm:-mb-[35px] md:-mb-[45px] lg:-mb-[50px] z-10">
        <img
          src="/images/img_frame_2147260713.png"
          alt=""
          className="w-full h-[50px] sm:h-[70px] md:h-[90px] lg:h-[100px] object-cover"
        />
      </div>
    </section>
  );
};

export default IntroSection;