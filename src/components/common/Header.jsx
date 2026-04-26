import React, { useState } from 'react';
import Button from '../ui/Button';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { id: 1, text: 'About', isActive: true },
    { id: 2, text: 'Programs', isActive: false },
    { id: 3, text: "Who It\'s For", isActive: false },
    { id: 4, text: 'Products', isActive: false },
  ];

  return (
    <header className="w-full bg-transparent">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row justify-between items-center py-4 md:py-6 lg:py-10 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="/images/img_header_logo.svg"
              alt="Joyzen Healthcare Logo"
              className="w-[120px] sm:w-[136px] md:w-[152px] h-auto"
            />
          </div>

          {/* Hamburger Menu Icon (Mobile only) */}
          <button
            className="block lg:hidden p-2 text-white hover:bg-white/10 rounded-md transition-colors"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Desktop Navigation Menu */}
          <nav
            className={`${
              menuOpen ? 'flex' : 'hidden'
            } lg:flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-0 absolute lg:relative top-[80px] lg:top-auto left-0 lg:left-auto w-full lg:w-auto bg-gray-900 lg:bg-transparent p-6 lg:p-0 shadow-lg lg:shadow-none z-50`}
            role="navigation"
            aria-label="Main navigation"
          >
            {menuItems?.map((item, index) => (
              <button
                key={item?.id}
                role="menuitem"
                className={`
                  font-['Satoshi'] text-base font-medium leading-[22px] text-left text-white
                  w-full lg:w-auto text-left lg:text-center
                  px-4 sm:px-[18px] py-2 sm:py-[6px] rounded-[20px]
                  transition-all duration-200
                  hover:bg-white/20
                  ${item?.isActive ? 'bg-[#ebebeb33] shadow-[0px_4px_4px_#888888ff]' : ''}
                  ${index > 0 ? 'lg:ml-4' : ''}
                `}
                aria-current={item?.isActive ? 'page' : undefined}
              >
                {item?.text}
              </button>
            ))}

            {/* Mobile CTA Button */}
            <div className="lg:hidden w-full mt-4">
              <Button
                text="Book Clarity Call"
                text_font_size="16"
                text_font_family="Satoshi"
                text_font_weight="500"
                text_line_height="22px"
                text_color="#ffffff"
                fill_background_color="#ffffff0a"
                border_border_radius="24px"
                effect_box_shadow="0px 2px 20px #00000019"
                layout_gap="8px"
                padding="12px 34px 12px 16px"
                rightImage={{
                  src: '/images/img_interfaceshareuserhumanpersonsharesignaltransmituserstreamlinecore.svg',
                  width: 18,
                  height: 18,
                }}
                className="w-full justify-center"
                layout_width="full"
                position="relative"
                leftImage={null}
                variant="default"
                size="md"
                onClick={() => {}}
              />
            </div>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block flex-shrink-0">
            <Button
              text="Book Clarity Call"
              text_font_size="16"
              text_font_family="Satoshi"
              text_font_weight="500"
              text_line_height="22px"
              text_color="#ffffff"
              fill_background_color="#ffffff0a"
              border_border_radius="24px"
              effect_box_shadow="0px 2px 20px #00000019"
              layout_gap="8px"
              padding="12px 34px 12px 16px"
              rightImage={{
                src: '/images/img_interfaceshareuserhumanpersonsharesignaltransmituserstreamlinecore.svg',
                width: 18,
                height: 18,
              }}
              layout_width="auto"
              position="relative"
              leftImage={null}
              variant="default"
              size="md"
              onClick={() => {}}
              className=""
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;