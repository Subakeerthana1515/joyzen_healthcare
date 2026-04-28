import React, { useEffect, useRef, useState } from "react";

const Intro = () => {
  const textRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!textRef.current) return;

      const rect = textRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.8;
      const end = windowHeight * 0.2;

      let value = (start - rect.top) / (start - end);
      value = Math.max(0, Math.min(1, value));

      setProgress(value);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="w-full relative bg-white overflow-hidden">

      {/* BACKGROUND BASE */}
      <div className="absolute inset-0 
        bg-[linear-gradient(180deg,#ffffff_0%,#fdfaf6_40%,#f7f3ec_100%)]
      "></div>

      {/* COLOR BLOBS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* ORANGE */}
        <div className="
          absolute
          bottom-[-20px] left-[-80px]
          w-[500px] h-[160px]
          bg-[#ef8f60]
          opacity-45
          blur-[50px]
          rounded-full
        "></div>

        {/* CENTER BLEND */}
        <div className="
          absolute
          bottom-0 left-1/2 -translate-x-1/2
          w-[900px] h-[250px]
          bg-[#f3e3c2]
          opacity-30
          blur-[140px]
          rounded-full
        "></div>

        {/* YELLOW */}
        <div className="
          absolute
          bottom-[0px] right-[-80px]
          w-[500px] h-[100px]
          bg-[#f6e3a5]
          opacity-45
          blur-[40px]
          rounded-full
        "></div>

      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full py-[129px] sm:py-[180px] md:py-[220px] lg:py-[258px] px-4 sm:px-6 lg:px-[56px]">

        <div className="max-w-[1100px] mx-auto">

          <p
            ref={textRef}
            className="
              font-['Satoshi']
              text-[20px] sm:text-[28px] md:text-[34px] lg:text-[40px]
              font-medium

              leading-[28px] sm:leading-[36px] md:leading-[44px] lg:leading-[52px]
              tracking-[-0.01em]

              text-center
            "
          >
            {/* Orange Brand */}
            <span className="text-[#ef8f60]">Joyzen</span>

            {/* Scroll Gradient Text */}
            <span
              style={{
                backgroundImage: `linear-gradient(
                  to right,
                  #000 ${progress * 100}%,
                  rgba(0,0,0,0.35) ${progress * 100}%
                )`,
              }}
              className="bg-clip-text text-transparent"
            >
              {" "}replaces fragmented care with a continuous system where hormones,
              fertility, and long-term health are managed together. Online or in clinic,
              it is the same person guiding your care. Tracking your progress. Adjusting
              your treatment. Moving you forward. Joyzen connects you to the right doctor
              and keeps your care continuous across every step. Always accessible speak to
              your doctor anytime not just during appointment.
            </span>
          </p>

        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-[60px] pointer-events-none z-20">

        <div className="
          absolute inset-0
          bg-gradient-to-t
          from-[#fdfaf6]/90
          via-[#fdfaf6]/40
          to-transparent
        "></div>

        <div className="
          absolute inset-0
          blur-[30px]
          opacity-20
          bg-[#fdfaf6]
        "></div>

      </div>

    </section>
  );
};

export default Intro;