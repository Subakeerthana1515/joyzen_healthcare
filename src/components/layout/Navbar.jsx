import React, { useState } from "react";

/* 🔹 Reusable Glass Pill Component */
const GlassPill = ({ text }) => {
  return (
    <button
      className="
        group
        relative px-5 py-2 rounded-full
        text-white text-sm font-medium font-satoshi

        bg-transparent border border-transparent

        transition-all duration-300 ease-out

        hover:bg-white/15
        hover:backdrop-blur-[10px]
        hover:-translate-y-[1px]
        hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]
      "
    >
      {/* 🔥 Real glass edge (TOP LIGHT + BOTTOM SHADOW) */}
      <span className="
        pointer-events-none absolute inset-0 rounded-full
        opacity-0 group-hover:opacity-100
        transition-all duration-300

        shadow-[inset_0_2px_2px_rgba(255,255,255,0.6),inset_0_-2px_3px_rgba(0,0,0,0.15)]
      "></span>

      {/* Optional subtle border for structure */}
      <span className="
        pointer-events-none absolute inset-0 rounded-full
        border border-white/30
        opacity-0 group-hover:opacity-60
        transition-all duration-300
      "></span>

      <span className="relative z-10">{text}</span>
    </button>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // 🔥 NEW: active state
  const [activeItem, setActiveItem] = useState("null");

  const menuItems = [
    { id: 1, text: "About" },
    { id: 2, text: "Programs" },
    { id: 3, text: "Who It's For" },
    { id: 4, text: "Products" },
  ];

  return (
    <header className="w-full relative z-50">
      <div className="w-full max-w-full pl-2 pr-4 sm:pr-6 md:pr-8 lg:pr-12 py-4 md:py-6">
        <div className="w-full flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12">

          {/* Logo */}
          <img
            src="/images/img_header_logo.svg"
            alt="Joyzen"
            className="h-8 sm:h-9 md:h-10 w-auto relative -left-[110px]"
          />

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {menuItems.map((item) => (
              <GlassPill
                key={item.id}
                text={item.text}
                active={activeItem === item.text}
                onClick={() => setActiveItem(item.text)}
              />
            ))}
          </nav>

          {/* CTA */}
          <button className="
            group
            hidden lg:flex items-center justify-center gap-2
            w-[190px] h-[52px] rounded-full
            relative overflow-hidden

            text-white font-satoshi text-sm font-medium

            backdrop-blur-[14px]
            bg-white/15
            border border-white/30

            shadow-[0_8px_24px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.4)]

            transition-all duration-300 ease-out

            hover:scale-[1.02]
            hover:-translate-y-[2px]
            hover:bg-white/20
            hover:border-white/50
            hover:shadow-[0_16px_40px_rgba(0,0,0,0.18),inset_0_1px_2px_rgba(255,255,255,0.6)]
          ">

            {/* Base Light */}
            <span className="
              absolute inset-0 rounded-full pointer-events-none
              bg-gradient-to-b from-white/50 to-white/5
              opacity-40
            "></span>

            {/* Shine */}
            <span className="absolute inset-0 rounded-full pointer-events-none overflow-hidden">
              <span className="
                absolute top-0 left-[-120%] w-[40%] h-full
                bg-gradient-to-r from-transparent via-white/30 to-transparent
                opacity-0

                transition-all duration-700 ease-out
                group-hover:left-[120%]
                group-hover:opacity-100
              "></span>
            </span>

            <span className="relative z-10">
              Book Clarity Call
            </span>

            <img
              src="/images/img_interfaceshareuserhumanpersonsharesignaltransmituserstreamlinecore.svg"
              alt=""
              className="w-4 h-4 relative z-10"
            />
          </button>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white text-2xl p-2 hover:opacity-70 transition-opacity"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-white/10 pt-4">

            <nav className="flex flex-col gap-3">

              {menuItems.map((item) => (
                <GlassPill
                  key={item.id}
                  text={item.text}
                  active={activeItem === item.text}
                  onClick={() => setActiveItem(item.text)}
                />
              ))}

              {/* Mobile CTA */}
              <button className="
                mt-3 w-full flex items-center justify-center gap-2
                px-4 py-2.5 rounded-full

                text-white font-satoshi text-sm font-medium

                backdrop-blur-[12px]
                bg-white/15
                border border-white/30

                transition-all duration-300 ease-out
              ">
                Book Clarity Call
              </button>

            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;