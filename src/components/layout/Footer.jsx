import React from 'react';

const Footer = () => {
  return (
    <footer 
      className="w-full relative bg-cover bg-center bg-no-repeat border-t border-white/10"
      style={{ backgroundImage: "url('/images/img_copy_of_icy_blue_1.png')" }}
    >
      <div className="w-full pt-[24px] sm:pt-[30px] md:pt-[36px] pb-[24px] sm:pb-[30px] md:pb-[36px] px-4 sm:px-6 lg:px-[50px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col gap-[214px] sm:gap-[300px] md:gap-[364px] lg:gap-[428px] mt-[30px] sm:mt-[45px] md:mt-[60px]">
            {/* Top Contact Info */}
            <div className="flex flex-col md:flex-row gap-[16px] sm:gap-[20px] md:gap-[30px] lg:gap-[40px] justify-start md:justify-end items-start md:items-center w-full text-center md:text-left">
              <p className="group font-['Epilogue'] text-[14px] sm:text-[15px] md:text-[16px] font-medium leading-[15px] sm:leading-[16px] md:leading-[17px] text-black">
                <span className="relative inline-block">
                  <span>Email: info@joyzenlife.com</span>
                  <span className="absolute left-0 -bottom-[2px] h-[1px] w-full origin-left scale-x-0 bg-black/80 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </span>
              </p>
              <p className="group font-['Epilogue'] text-[14px] sm:text-[15px] md:text-[16px] font-medium leading-[15px] sm:leading-[16px] md:leading-[17px] text-black">
                <span className="relative inline-block">
                  <span>Instagram: @joyzen.in</span>
                  <span className="absolute left-0 -bottom-[2px] h-[1px] w-full origin-left scale-x-0 bg-black/80 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </span>
              </p>
            </div>
            
            {/* Bottom Credits */}
            <div className="flex flex-col md:flex-row gap-[16px] md:gap-0 justify-between items-start md:items-center w-full">
              <p className="font-['Satoshi'] text-[12px] sm:text-[13px] md:text-[14px] font-medium leading-[16px] sm:leading-[17px] md:leading-[19px] text-center md:text-left text-black">
                2026 Joyzen. Built for healthcare. Designed for trust.
              </p>
              <p className="font-['Satoshi'] text-[12px] sm:text-[13px] md:text-[14px] font-medium leading-[16px] sm:leading-[17px] md:leading-[19px] text-center md:text-right text-black">
                Designed and Developed by TIC Global Services
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
