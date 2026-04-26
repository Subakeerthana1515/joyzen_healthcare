import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { id: 1, text: "About", isActive: true },
    { id: 2, text: "Programs" },
    { id: 3, text: "Who It's For" },
    { id: 4, text: "Products" },
  ];

  return (
    <header className="w-full absolute top-0 left-0 z-50">
      <div className="max-w-[1340px] mx-auto px-6 h-[50px] flex items-center justify-between">

        {/* Logo */}
        <img
          src="/images/img_header_logo.svg"
          alt="Joyzen"
          className="h-[40px]"
        />

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-[32px]">

          {menuItems.map((item) =>
            item.isActive ? (
              <div
                key={item.id}
                className="px-[20px] h-[40px] flex items-center rounded-[30px] bg-white/[0.15]"
              >
                <span className="text-white font-satoshi text-[16px]">
                  {item.text}
                </span>
              </div>
            ) : (
              <span
                key={item.id}
                className="text-white font-satoshi text-[16px] hover:opacity-80 cursor-pointer transition"
              >
                {item.text}
              </span>
            )
          )}

        </nav>

        {/* Desktop Button */}
        <button className="hidden lg:flex items-center gap-2 px-[20px] h-[50px] rounded-[42px] bg-white/[0.04] border border-white/[0.08] backdrop-blur-md shadow-soft">
          <span className="text-white font-satoshi text-[16px] font-medium leading-[12px]">
            Book Clarity Call
          </span>
          <img src="/images/img_interfaceshareuserhumanpersonsharesignaltransmituserstreamlinecore.svg" className="w-[18px] h-[18px]" />
        </button>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-[70px] left-0 w-full bg-black/90 p-6 flex flex-col gap-4 lg:hidden">

            {menuItems.map((item) => (
              <span key={item.id} className="text-white text-[16px]">
                {item.text}
              </span>
            ))}

            <button className="mt-4 flex items-center justify-center gap-2 px-[20px] h-[50px] rounded-[42px] bg-white/[0.04] border border-white/[0.08]">
              Book Clarity Call
            </button>

          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;