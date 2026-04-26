import Navbar from "../layout/Navbar";

const Hero = () => {
  return (
    <section className="w-full h-[910px] relative text-white overflow-hidden">

      {/* Background Image */}
      <img
        src="/images/img_image_25.png"
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Light Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.03)_0%,rgba(0,0,0,0.12)_50%,rgba(0,0,0,0.25)_100%)]"></div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto">

        {/* Navbar */}
        <div className="absolute top-[40px] left-1/2 -translate-x-1/2 w-full max-w-[1340px] px-6">
          <Navbar />
        </div>

        {/* Text Block */}
        <div className="absolute left-[50px] top-[624px] max-w-[1063px] flex flex-col gap-[14px]">

          <h1 className="font-epilogue text-[56px] leading-[64px] tracking-[-0.02em]">
            A New Health System
          </h1>

          <p className="font-epilogue text-[20px] leading-[22px] max-w-[650px] text-white/95">
            Joyzen is not a clinic.
            <br />
            It is a new way of delivering reproductive healthcare.
          </p>

        </div>
      </div>

      {/* CSS-based Blur Simulation (No Image) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1500px] h-[100px] pointer-events-none">

        {/* Gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F1] via-[#FAF8F1]/60 to-transparent"></div>

        {/* Soft glow layer (simulates blur) */}
        <div className="absolute inset-0 blur-2xl opacity-30 bg-[#FAF8F1]"></div>

      </div>

    </section>
  );
};

export default Hero;