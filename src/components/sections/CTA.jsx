import React from 'react';

const CTA = () => {
  const glassPanel =
    'relative overflow-hidden rounded-[24px] bg-white/[0.08] backdrop-blur-[18px] [-webkit-backdrop-filter:blur(18px)] border border-white/[0.35] shadow-[0_10px_30px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.20),inset_0_0_16px_rgba(20,28,42,0.10)] transition-all duration-300 will-change-transform hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.26),inset_0_0_20px_rgba(20,28,42,0.12)] before:content-[\'\'] before:absolute before:inset-0 before:rounded-[inherit] before:pointer-events-none before:bg-[linear-gradient(120deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_60%)] before:opacity-35 after:content-[\'\'] after:absolute after:inset-[1px] after:rounded-[inherit] after:pointer-events-none after:shadow-[inset_0_0_10px_rgba(28,36,58,0.08)]';

  const glassButton =
    'group relative w-[170px] h-[50px] flex items-center justify-center gap-2 mx-auto lg:mx-0 rounded-full bg-white/[0.15] backdrop-blur-[18px] [-webkit-backdrop-filter:blur(18px)] border border-white/[0.30] shadow-[0_10px_30px_rgba(0,0,0,0.15),inset_0_1px_2px_rgba(255,255,255,0.7)] text-black text-[14px] font-medium transition-all duration-300 hover:scale-[1.03] hover:-translate-y-[2px] hover:bg-white/[0.22] hover:shadow-[0_20px_50px_rgba(0,0,0,0.18),inset_0_1px_2px_rgba(255,255,255,0.8)]';

  return (
    <section className="w-full relative overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 
        bg-[linear-gradient(50deg,#eaf6fb_0%,#ffffff_45%,#f3e9f8_100%)] 
      " />

      {/* BLOBS */}
<div className="absolute inset-0 pointer-events-none overflow-hidden">

  {/* LEFT */}
  <div className="
    absolute
    bottom-[-8%] sm:bottom-[-10%] md:bottom-[-12%] lg:bottom-[-15%]
    left-[-10%]

    w-[50vw] sm:w-[40vw] md:w-[35vw]
    h-[25vw] sm:h-[20vw] md:h-[18vw]

    bg-[#b9e0ef]
    opacity-70
    blur-[60px]
    rounded-full
  " />

  {/* RIGHT */}
  <div className="
    absolute
    bottom-[-8%] sm:bottom-[-10%] md:bottom-[-12%] lg:bottom-[-15%]
    right-[-10%]

    w-[50vw] sm:w-[40vw] md:w-[35vw]
    h-[22vw] sm:h-[18vw] md:h-[15vw]

    bg-[#d8b4e2]
    opacity-70
    blur-[60px]
    rounded-full
  " />

</div>

      {/* CONTENT */}
      <div className="relative z-10">

        {/* ✅ Responsive spacing instead of fixed height */}
        <div className="w-full py-[80px] sm:py-[100px] md:py-[120px] px-4 sm:px-6 md:px-8 lg:px-[56px]">
          
          <div className="w-full max-w-[1440px] mx-auto">

            {/* GLASS CARD */}
            <div className={`${glassPanel} p-[30px] sm:p-[50px] md:p-[70px] w-full max-w-[1100px] mx-auto`}>

              {/* TOP LIGHT */}
              <div className="
                pointer-events-none absolute inset-0 rounded-[24px]
                before:absolute before:top-[1px] before:left-[8%] before:right-[8%]
                before:h-[2px]
                before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent
                before:opacity-80
              " />

              {/* LAYOUT */}
              <div className="
                flex flex-col lg:flex-row
                items-center lg:items-center
                justify-between
                gap-[32px] lg:gap-[40px]
                w-full
              ">

                {/* LEFT */}
                <div className="
                  flex flex-col gap-[20px]
                  w-full lg:w-[60%]
                  text-center lg:text-left
                ">
                  
                  <h2 className="text-[28px] sm:text-[36px] md:text-[44px] leading-[1.2] text-black">
                    Book a clarity call
                  </h2>
                  
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-black/70">
                    If you would like to understand your reproductive health better or learn how Joyzen can support your journey, you can schedule a conversation with our care team.
                  </p>

                  {/* BUTTON */}
                  <button className={glassButton}>

                    {/* TOP SHINE */}
                    <span className="
                      absolute inset-0 rounded-full pointer-events-none
                      bg-gradient-to-b from-white/60 to-transparent
                      opacity-40
                    " />

                    <span className="relative z-10">Book Clarity Call</span>

                    <img
                      src="/images/img_interfaceshareuserhumanpersonsharesignaltransmituserstreamlinecore_black_900.svg"
                      className="w-[16px] h-[16px] relative z-10"
                      alt=""
                    />
                  </button>

                </div>

                {/* RIGHT (ONLY DESKTOP) */}
                <div className="
                  hidden lg:flex
                  w-[40%]
                  items-center justify-center
                ">

                  <div className="
                    flex flex-col items-center justify-center
                    gap-[10px]
                  ">

                    <img src="/images/img_vector.svg"
                      className="w-[28px] h-[28px]" />

                    <img src="/images/img_vector_purple_100.svg"
                      className="max-w-[120px]" />

                    <img src="/images/img_vector_purple_100_36x132.svg"
                      className="max-w-[140px]" />

                    <img src="/images/img_vector.svg"
                      className="w-[28px] h-[28px]" />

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