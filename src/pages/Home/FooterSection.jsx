import React from 'react';

const FooterSection = () => {
  return (
    <footer 
      className="w-full relative bg-cover bg-center bg-no-repeat border-t border-white/10"
      style={{ backgroundImage: "url('/images/img_copy_of_icy_blue_1.png')" }}
    >
      <div className="w-full pt-[24px] sm:pt-[30px] md:pt-[36px] pb-[24px] sm:pb-[30px] md:pb-[36px] px-4 sm:px-6 lg:px-[50px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col gap-[214px] sm:gap-[300px] md:gap-[364px] lg:gap-[428px] mt-[30px] sm:mt-[45px] md:mg-[60px]">
            {/* Top Contact Info */}
            <div className="flex flex-col sm:flex-row gap-[16px] sm:gap-[20px] md:gap-[30px] lg:gap-[40px] justify-start sm:justify-end items-start sm:items-center w-full">
              <p className="font-['Epilogue'] text-[12px] sm:text-[13px] md:text-[14px] font-medium leading-[13px] sm:leading-[14px] md:leading-[15px] text-left text-black">
                Email: info@joyzenlife.com
              </p>
              <p className="font-['Epilogue'] text-[12px] sm:text-[13px] md:text-[14px] font-medium leading-[13px] sm:leading-[14px] md:leading-[15px] text-left text-black">
                Instagram: @joyzen.in
              </p>
            </div>
            
            {/* Bottom Credits */}
            <div className="flex flex-col sm:flex-row gap-[16px] sm:gap-0 justify-between items-start sm:items-center w-full">
              <p className="font-['Satoshi'] text-[12px] sm:text-[13px] md:text-[14px] font-medium leading-[16px] sm:leading-[17px] md:leading-[19px] text-center sm:text-left text-black">
                2026 Joyzen. Built for healthcare. Designed for trust.
              </p>
              <p className="font-['Satoshi'] text-[12px] sm:text-[13px] md:text-[14px] font-medium leading-[16px] sm:leading-[17px] md:leading-[19px] text-center sm:text-left text-black">
                Designed and Developed by TIC Global Services
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;