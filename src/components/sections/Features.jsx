import React from 'react';

const Features = () => {
  return (
    <section 
      className="w-full relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/img_image_4.png')" }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 w-full">
            
            {/* Column 1 */}
            <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
              {/* Card 1 */}
              <div className="glass-card rounded-[20px] p-5 sm:p-6 md:p-7 flex flex-col gap-2">
                <h3 className="font-satoshi text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-black">
                  Beyond Visits
                </h3>
                <p className="font-satoshi text-sm sm:text-base md:text-lg font-normal leading-relaxed text-black">
                  Traditional care treats moments. Joyzen manages the entire journey continuously, not occasionally.
                </p>
              </div>
              
              {/* Card 2 */}
              <div className="glass-card rounded-[20px] p-5 sm:p-6 md:p-7 flex flex-col gap-3">
                <h3 className="font-satoshi text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-black">
                  Focused on Root, Not Symptoms
                </h3>
                <p className="font-satoshi text-sm sm:text-base md:text-lg font-normal leading-relaxed text-black">
                  Hormones, lifestyle, fertility, long-term health, everything connected, everything managed.
                </p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
              {/* Card 3 */}
              <div className="glass-card rounded-[20px] p-5 sm:p-6 md:p-7 flex flex-col gap-2">
                <h3 className="font-satoshi text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-black">
                  Integrated Care
                </h3>
                <p className="font-satoshi text-sm sm:text-base md:text-lg font-normal leading-relaxed text-black">
                  Doctors, lifestyle, and emotional support, working together as one system.
                </p>
              </div>
              
              {/* Logo and Image */}
              <div className="flex flex-col gap-5 sm:gap-6 md:gap-8">
                <div className="flex justify-center">
                  <img
                    src="/images/img_copy_of_carbon_black.svg"
                    alt="Carbon Black Logo"
                    className="w-24 sm:w-32 md:w-48 h-auto"
                  />
                </div>
                
                <div className="glass-card rounded-[20px] overflow-hidden">
                  <img
                    src="/images/img_nurse_showing_m.png"
                    alt="Nurse showing medical information"
                    className="w-full h-40 sm:h-48 md:h-64 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
              {/* Image Card */}
              <div className="glass-card rounded-[20px] overflow-hidden">
                <img
                  src="/images/img_young_woman_doctor_s_office.png"
                  alt="Young woman at doctor's office"
                  className="w-full h-48 sm:h-56 md:h-72 object-cover"
                />
              </div>
              
              {/* Card 4 */}
              <div className="glass-card rounded-[20px] p-5 sm:p-6 md:p-7 flex flex-col gap-3">
                <h3 className="font-satoshi text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-black">
                  Designed for Better Outcomes
                </h3>
                <p className="font-satoshi text-sm sm:text-base md:text-lg font-normal leading-relaxed text-black">
                  Not more visits, Not more confusion. Clear direction. Continuous support. Real results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Decoration */}
      <div className="relative w-full h-12 sm:h-16 md:h-20 lg:h-24 -mb-1 overflow-hidden">
        <img
          src="/images/img_frame_2147260714.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Features;
