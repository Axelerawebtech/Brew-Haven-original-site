import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Businesses", path: "/business" },
    { label: "Gallery", path: "/gallery" },
    { label: "About Us", path: "/about-us" },
    { label: "Contact Us", path: "/contact-us" },
  ];

  return (
    <header className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 w-[90%] sm:w-[85%] lg:w-[80%] rounded-full bg-white/30 backdrop-blur-md border border-white/40 shadow-md">
      <nav className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="text-xl font-bold text-[#E9E4D8]"><Link to='/'>Namo House Brews <br/> & Beyond LLC</Link></div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-6 text-[#E9E4D8] font-medium text-sm">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link to={item.path} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(true)}
            className="text-white text-2xl"
            aria-label="Open Menu"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-full bg-black/70 backdrop-blur-sm z-50 transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="bg-white w-full p-6 rounded-b-2xl">
          {/* Close button */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-gray-800">Namo House</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-2xl text-gray-600"
              aria-label="Close Menu"
            >
              ✕
            </button>
          </div>

          {/* Mobile Nav Links */}
          <ul className="space-y-4 text-base font-medium text-gray-800">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="block w-full hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
