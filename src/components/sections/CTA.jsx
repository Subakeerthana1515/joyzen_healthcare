import React from 'react';

const CTA = () => {
  return (
    <section className="w-full relative overflow-hidden min-h-[700px]">

      {/* BACKGROUND */}
      <div className="absolute inset-0 
        bg-[linear-gradient(50deg,#eaf6fb_0%,#ffffff_45%,#f3e9f8_100%)] 
      "/>

      {/* BLOBS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        <div className="
          absolute
          -bottom-32 -left-32
          w-[500px] h-[420px]
          bg-[#b9e0ef]
          opacity-100
          blur-[110px]
          rounded-full
        " />

        <div className="
          absolute
          -bottom-40 -right-40
          w-[420px] h-[280px]
          bg-[#d8b4e2]
          opacity-70
          blur-[110px]
          rounded-full
        " />

      </div>

      {/* CONTENT */}
      <div className="relative z-10">
        <div className="w-full py-[100px] px-4 sm:px-6 lg:px-[56px]">
          
          <div className="w-full max-w-[1440px] mx-auto">

            {/* CARD */}
            <div className="
              glass-premium
              rounded-[24px]
              p-[40px] sm:p-[60px] md:p-[80px]
              w-full lg:w-[80%] mx-auto
            ">

              <div className="flex flex-col lg:flex-row gap-[40px] w-full">

                {/* LEFT */}
                <div className="flex flex-col gap-[24px] w-full lg:w-[60%]">
                  
                  <h2 className="text-[32px] sm:text-[40px] md:text-[48px] leading-[1.2] text-black">
                    Book a clarity call
                  </h2>
                  
                  <p className="text-[16px] sm:text-[18px] leading-[1.5] text-black/70">
                    If you would like to understand your reproductive health better or learn how Joyzen can support your journey, you can schedule a conversation with our care team.
                  </p>

                  {/* ✅ FIXED BUTTON (NO ANIMATION) */}
                 <button
  className="
    relative
    w-[160px] h-[50px]

    flex items-center justify-center gap-2

    rounded-[42px]

    bg-white/[0.08]
    backdrop-blur-[16px]

    border border-white/10

    shadow-[0_4px_20px_rgba(0,0,0,0.1),inset_0_1px_rgba(255,255,255,0.4)]

    overflow-hidden

    text-black text-[14px] font-medium

    transition-all duration-300
  "
>
  {/* ✨ TOP LIGHT (stronger, like Figma) */}
  <span className="
    absolute inset-0 rounded-[42px] pointer-events-none
    before:absolute before:top-[1px] before:left-[10%] before:right-[10%]
    before:h-[2px]
    before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent
    before:opacity-90
  " />

  {/* 🌊 LIQUID GRADIENT SHEEN */}
  <span className="
    absolute inset-0 rounded-[42px] pointer-events-none
    bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)]
    opacity-0
    group-hover:opacity-100
    transition duration-500
  " />

  Book Clarity Call

  <img
    src="/images/img_interfaceshareuserhumanpersonsharesignaltransmituserstreamlinecore_black_900.svg"
    className="w-[16px] h-[16px]"
    alt=""
  />
</button>

                </div>

                {/* RIGHT */}
                <div className="w-full lg:w-[40%] flex items-center justify-center">
                  <div className="flex flex-col items-center gap-[12px]">

                    <img src="/images/img_vector.svg" className="w-[40px] h-[40px]" />
                    <img src="/images/img_vector_purple_100.svg" />
                    <img src="/images/img_vector_purple_100_36x132.svg" />
                    <img src="/images/img_vector.svg" className="w-[40px] h-[40px]" />

                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default CTA;