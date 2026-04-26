import React from 'react';
import Button from '../../components/ui/Button';

const BookCallSection = () => {
  return (
    <section 
      className="w-full relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/img_image_4_600x1439.png')" }}
    >
      <div className="w-full pt-[50px] sm:pt-[70px] md:pt-[85px] lg:pt-[100px] pb-[50px] sm:pb-[70px] md:pb-[85px] lg:pb-[100px] px-4 sm:px-6 lg:px-[56px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="bg-white/[0.04] rounded-[20px] sm:rounded-[22px] md:rounded-[24px] shadow-[0px_2px_20px_#00000019] p-[30px] sm:p-[50px] md:p-[70px] lg:p-[90px] w-full sm:w-[95%] md:w-[90%] lg:w-[80%] mx-auto">
            <div className="flex flex-col lg:flex-row gap-[40px] sm:gap-[50px] md:gap-[60px] lg:gap-0 w-full">
              {/* Left Content */}
              <div className="flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] w-full lg:w-[60%]">
                <h2 className="font-['Epilogue'] text-[25px] sm:text-[35px] md:text-[42px] lg:text-[50px] font-normal leading-[28px] sm:leading-[38px] md:leading-[45px] lg:leading-[52px] text-left text-black">
                  Book a clarity call
                </h2>
                
                <p className="font-['Epilogue'] text-[16px] sm:text-[18px] md:text-[20px] font-normal leading-[18px] sm:leading-[20px] md:leading-[22px] text-left text-black w-full sm:w-[95%] md:w-[92%] lg:w-[90%]">
                  If you would like to understand your reproductive health better or learn how Joyzen can support your journey, you can schedule a conversation with our care team.
                </p>
                
                <Button
                  text="Book Clarity Call"
                  text_font_size="11"
                  text_font_family="Satoshi"
                  text_font_weight="500"
                  text_line_height="15px"
                  text_color="#000000"
                  fill_background_color="#ffffff0a"
                  border_border_radius="24px"
                  effect_box_shadow="0px 2px 20px #00000019"
                  layout_gap="8px"
                  padding="16px 40px 16px 26px"
                  layout_width="auto"
                  position="relative"
                  leftImage={null}
                  variant="default"
                  size="medium"
                  onClick={() => {}}
                  rightImage={{
                    src: '/images/img_interfaceshareuserhumanpersonsharesignaltransmituserstreamlinecore_black_900.svg',
                    width: 14,
                    height: 14,
                  }}
                  className="w-full sm:w-auto"
                />
              </div>
              
              {/* Right Decorative Images */}
              <div className="flex flex-col gap-[8px] sm:gap-[10px] md:gap-[12px] w-full lg:w-[32%] px-[20px] sm:px-[40px] md:px-[56px] lg:px-[66px] items-center lg:items-start">
                <div className="flex flex-col gap-[8px] sm:gap-[10px] md:gap-[12px] items-center w-[60%] sm:w-[50%] md:w-[45%] lg:w-[74%]">
                  <img
                    src="/images/img_vector.svg"
                    alt=""
                    className="w-[32px] h-[32px] sm:w-[38px] sm:h-[38px] md:w-[44px] md:h-[44px]"
                  />
                  <img
                    src="/images/img_vector_purple_100.svg"
                    alt=""
                    className="w-full h-auto"
                  />
                  <img
                    src="/images/img_vector_purple_100_36x132.svg"
                    alt=""
                    className="w-full h-auto"
                  />
                </div>
                
                <img
                  src="/images/img_vector.svg"
                  alt=""
                  className="w-[32px] h-[32px] sm:w-[38px] sm:h-[38px] md:w-[44px] md:h-[44px] ml-[30px] sm:ml-[36px] md:ml-[42px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookCallSection;