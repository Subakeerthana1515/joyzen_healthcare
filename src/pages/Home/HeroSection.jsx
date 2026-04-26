import React from 'react';
import Header from '../../components/common/Header';

const HeroSection = () => {
  return (
    <section
      className="w-full relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/img_image_25.png')" }}
    >
      {/* Dark gradient overlay — stronger at bottom for text readability */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.72) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[50px]">
        <div className="flex flex-col gap-[267px] sm:gap-[350px] md:gap-[450px] lg:gap-[534px] pt-[40px] pb-[40px] sm:pb-[60px] md:pb-[80px] lg:pb-[124px]">
          <Header />

          <div className="flex flex-col gap-[16px] sm:gap-[18px] md:gap-[20px] w-full">
            <h1
              className="font-['Epilogue'] text-[30px] sm:text-[40px] md:text-[50px] lg:text-[60px] font-normal text-left text-white"
              style={{ lineHeight: '1.1', letterSpacing: '-0.5px' }}
            >
              A New Health System
            </h1>

            <p
              className="font-['Epilogue'] text-[16px] sm:text-[18px] md:text-[20px] font-normal text-left text-white w-full sm:w-[90%] md:w-[85%] lg:w-[78%]"
              style={{ lineHeight: '1.5', letterSpacing: '0px' }}
            >
              Joyzen is not a clinic.<br />
              It is a new way of delivering reproductive healthcare.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full -mb-[25px] sm:-mb-[35px] md:-mb-[45px] lg:-mb-[50px] z-10">
        <img
          src="/images/img_frame_2147260710.png"
          alt=""
          className="w-full h-[50px] sm:h-[70px] md:h-[90px] lg:h-[100px] object-cover"
        />
      </div>
    </section>
  );
};

export default HeroSection;