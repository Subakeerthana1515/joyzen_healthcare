import React from 'react';

const FeaturesSection = () => {
  return (
    <section 
      className="w-full relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/img_image_4.png')" }}
    >
      <div className="w-full pt-[52px] sm:pt-[70px] md:pt-[87px] lg:pt-[104px] pb-[52px] sm:pb-[70px] md:pb-[87px] lg:pb-[104px] px-4 sm:px-6 lg:px-[56px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-[16px] sm:gap-[18px] md:gap-[20px] w-full">
            {/* Column 1 */}
            <div className="flex flex-col gap-[16px] sm:gap-[18px] md:gap-[20px] w-full lg:w-1/3">
              <div className="bg-white/[0.04] rounded-[20px] sm:rounded-[22px] md:rounded-[24px] shadow-[0px_2px_20px_#00000019] p-[20px] sm:p-[25px] md:p-[30px] flex flex-col gap-[2px] min-h-[200px] sm:min-h-[250px] md:min-h-[280px]">
                <h3 className="font-['Satoshi'] text-[20px] sm:text-[24px] md:text-[28px] font-medium leading-[28px] sm:leading-[34px] md:leading-[38px] text-left text-black mt-[96px] sm:mt-[130px] md:mt-[166px] lg:mt-[192px]">
                  Beyond Visits
                </h3>
                <p className="font-['Satoshi'] text-[14px] sm:text-[16px] md:text-[18px] font-normal leading-[16px] sm:leading-[18px] md:leading-[20px] text-left text-black">
                  Traditional care treats moments. Joyzen manages the entire journey continuously, not occasionally.
                </p>
              </div>
              
              <div className="bg-white/[0.04] rounded-[20px] sm:rounded-[22px] md:rounded-[24px] shadow-[0px_2px_20px_#00000019] p-[20px] sm:p-[25px] md:p-[30px] flex flex-col gap-[10px] sm:gap-[12px] md:gap-[14px] min-h-[200px] sm:min-h-[250px] md:min-h-[280px]">
                <h3 className="font-['Satoshi'] text-[20px] sm:text-[24px] md:text-[28px] font-medium leading-[24px] sm:leading-[27px] md:leading-[30px] text-left text-black mt-[83px] sm:mg-[120px] md:mt-[143px] lg:mt-[166px]">
                  Focused on Root, Not Symptoms
                </h3>
                <p className="font-['Satoshi'] text-[14px] sm:text-[16px] md:text-[18px] font-normal leading-[16px] sm:leading-[18px] md:leading-[20px] text-left text-black">
                  Hormones, lifestyle, fertility, long-term health, everything connected, everything managed.
                </p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-[30px] sm:gap-[40px] md:gap-[50px] w-full lg:w-1/3">
              <div className="bg-white/[0.04] rounded-[20px] sm:rounded-[22px] md:rounded-[24px] shadow-[0px_2px_20px_#00000019] p-[20px] sm:p-[25px] md:p-[30px] flex flex-col gap-[2px] min-h-[200px] sm:min-h-[250px] md:min-h-[280px]">
                <h3 className="font-['Satoshi'] text-[20px] sm:text-[24px] md:text-[28px] font-medium leading-[28px] sm:leading-[34px] md:leading-[38px] text-left text-black mt-[66px] sm:mg-[96px] md:mt-[113px] lg:mt-[132px]">
                  Integrated Care
                </h3>
                <p className="font-['Satoshi'] text-[14px] sm:text-[16px] md:text-[18px] font-normal leading-[16px] sm:leading-[18px] md:leading-[20px] text-left text-black">
                  Doctors, lifestyle, and emotional support, working together as one system.
                </p>
              </div>
              
              <div className="flex flex-col gap-[24px] sm:gap-[30px] md:gap-[36px] w-full">
                <div className="flex justify-center">
                  <img
                    src="/images/img_copy_of_carbon_black.svg"
                    alt="Carbon Black Logo"
                    className="w-[100px] sm:w-[150px] md:w-[200px] h-auto"
                  />
                </div>
                
                <div className="bg-white/[0.04] rounded-[20px] sm:rounded-[22px] md:rounded-[24px] shadow-[0px_2px_20px_#00000019] overflow-hidden">
                  <img
                    src="/images/img_nurse_showing_m.png"
                    alt="Nurse showing medical information"
                    className="w-full h-[180px] sm:h-[230px] md:h-[280px] object-cover rounded-[20px] sm:rounded-[22px] md:rounded-[24px]"
                  />
                </div>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-[16px] sm:gap-[18px] md:gap-[20px] w-full lg:w-1/3">
              <div className="bg-white/[0.04] rounded-[20px] sm:rounded-[22px] md:rounded-[24px] shadow-[0px_2px_20px_#00000019] overflow-hidden">
                <img
                  src="/images/img_young_woman_doctor_s_office.png"
                  alt="Young woman at doctor's office"
                  className="w-full h-[220px] sm:h-[280px] md:h-[340px] object-cover rounded-[20px] sm:rounded-[22px] md:rounded-[24px]"
                />
              </div>
              
              <div className="bg-white/[0.04] rounded-[20px] sm:rounded-[22px] md:rounded-[24px] shadow-[0px_2px_20px_#00000019] p-[20px] sm:p-[25px] md:p-[30px] flex flex-col gap-[10px] sm:gap-[12px] md:gap-[14px] min-h-[200px] sm:min-h-[250px] md:min-h-[280px]">
                <h3 className="font-['Satoshi'] text-[20px] sm:text-[24px] md:text-[28px] font-medium leading-[24px] sm:leading-[27px] md:leading-[30px] text-left text-black mt-[83px] sm:mt-[120px] md:mt-[143px] lg:mt-[166px]">
                  Designed for Better Outcomes
                </h3>
                <p className="font-['Satoshi'] text-[14px] sm:text-[16px] md:text-[18px] font-normal leading-[16px] sm:leading-[18px] md:leading-[20px] text-left text-black">
                  Not more visits, Not more confusion. Clear direction. Continuous support. Real results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full -mb-[25px] sm:-mb-[35px] md:-mb-[45px] lg:-mb-[50px] z-10">
        <img
          src="/images/img_frame_2147260714.png"
          alt=""
          className="w-full h-[50px] sm:h-[70px] md:h-[90px] lg:h-[100px] object-cover"
        />
      </div>
    </section>
  );
};

export default FeaturesSection;