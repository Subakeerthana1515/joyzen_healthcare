import Navbar from "../layout/Navbar";

const Hero = () => {
  return (
    <section className="w-full min-h-[100svh] md:min-h-[800px] lg:h-[910px] relative text-white overflow-hidden">

      {/* Background Image */}
      <img
        src="/images/img_image_25.png"
        alt="hero"
        className="
          absolute inset-0 w-full h-full
          object-cover
          object-[center_20%] sm:object-[center_16%] md:object-[center_12%] lg:object-[center_8%]
          hero-pan-mobile
        "
      />

      {/* Light Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.03)_0%,rgba(0,0,0,0.12)_50%,rgba(0,0,0,0.25)_100%)]"></div>

      {/* Content */}
      <div className="relative z-10 min-h-[100svh] w-full">

        {/* Navbar */}
        <div className="absolute top-[20px] md:top-[40px] left-0 w-full">
          <div className="max-w-[1340px] mx-auto px-6">
            <Navbar />
          </div>
        </div>

        {/* Text Block */}
        <div className="absolute bottom-[12%] md:bottom-[10%] lg:bottom-[120px] w-full">
          <div className="max-w-[1340px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">

            <div className="max-w-[1063px] w-full flex flex-col gap-[14px]">

              <h1
                className="
                  font-epilogue
                  text-[32px] leading-[38px]
                  sm:text-[40px] sm:leading-[46px]
                  md:text-[48px] md:leading-[56px]
                  lg:text-[56px] lg:leading-[64px]
                  tracking-[-0.02em]
                  drop-shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                "
              >
                A New Health System
              </h1>

              <p
                className="
                  font-epilogue
                  text-[16px] leading-[20px]
                  sm:text-[18px]
                  md:text-[20px]
                  max-w-[650px]
                  text-white/95
                  drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]
                "
              >
                Joyzen is not a clinic.<br />
                It is a new way of delivering reproductive healthcare.
              </p>

            </div>

          </div>
        </div>
      </div>

      {/* Bottom Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[120px] pointer-events-none">

        {/* Smooth gradient */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-[#FAF8F1]
            via-[#FAF8F1]/60
            via-[#FAF8F1]/20
            to-transparent
          "
        ></div>

        {/* Strong blur glow */}
        <div
          className="
            absolute inset-0
            blur-[80px]
            opacity-60
            bg-[#FAF8F1]
          "
        ></div>

      </div>

      <style>{`
        @keyframes heroPanMobile {
          0% {
            object-position: 0% 20%;
          }

          100% {
            object-position: 100% 20%;
          }
        }

        .hero-pan-mobile {
          will-change: object-position;
        }

        @media (max-width: 767px) {
          .hero-pan-mobile {
            animation: heroPanMobile 24s ease-in-out infinite alternate;
          }
        }

        @media (min-width: 768px) {
          .hero-pan-mobile {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default Hero;