import React, { useEffect, useState } from "react";
import { FaRegClock, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { hour: "2-digit", minute: "2-digit", hour12: true };
      setCurrentTime(now.toLocaleTimeString("en-US", options));
    };

    updateTime(); // Initial call
    const interval = setInterval(updateTime, 1000); // Update every 1 sec
    return () => clearInterval(interval); // Clean up on unmount
  }, []);

  return (
    <div className="footer-border-image">
      <footer className="bg-[#E9E4D8] text-gray-900 px-6 py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* 1️⃣ Quick Links */}
          <div className="flex flex-col space-y-2 h-full">
            <h3 className="font-semibold text-lg mb-8">Quick Links</h3>
            <Link to='/' className="hover:underline mb-8">Home</Link>
            <Link to='/drinks-menu?scroll=explore' className="hover:underline mb-8">Businesses</Link>
            <Link to='/about-us' className="hover:underline mb-8">About us</Link>
            <Link to='/blogs' className="hover:underline mb-8">Blogs</Link>
            <Link to='/gallery' className="hover:underline mb-8">Gallery</Link>
          </div>

          {/* 2️⃣ Contact Info */}
          <div className="flex flex-col space-y-2 h-full">
            <h3 className="font-semibold text-lg mb-8">Contact Info</h3>
            <p className="mb-8"><span className="font-bold">Phone:</span> +1 832-768-9045</p>
            <p className="mb-8"><span className="font-bold">Email:</span> Mohousebrews@outlook.com</p>
            <img src="./coffee-beans.png" alt="Logo" className="w-47 mb-4" />
          </div>

          {/* 3️⃣ Get in Touch */}
          <div className="flex flex-col space-y-2 h-full">
            <h3 className="font-semibold text-lg mb-8">Get in Touch</h3>
            <Link to='/contact-us' className="hover:underline mb-8">Contact us</Link>
            <p className="flex items-center text-sm text-gray-800 mb-8 gap-2">
              <FaRegClock /> : {currentTime}
            </p>
            <Link to='/privacy-policy' className="hover:underline mb-8">Privacy Policy</Link>
            <Link to='/terms-and-conditions' className="hover:underline mb-8">Terms and Conditions</Link>
          </div>

          {/* 4️⃣ Company Info + Socials */}
          <div className="flex flex-col items-start space-y-4 h-full">
            <div className="text-xl font-bold text-black">Namo House Brews & Beyond LLC</div>
            <p className="text-sm mt-2">
              © 2025 All Rights Reserved by <br />
              <span className="font-semibold">NAMO House Brews & Beyond LLC</span>
            </p>

            <div className="mt-4">
              <p className="font-semibold mb-2">Connect With Us:</p>
              <div className="flex space-x-4 text-xl">
                <a
                  href="https://wa.me/18327689045"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:text-[#987654] transition-colors duration-300"
                >
                  <FaWhatsapp />
                </a>
                <img src="./coffee-beans.png" alt="Logo" className="w-47 mb-4" />
              </div>
            </div>
          </div>
        </div>

      
      </footer>
    </div>
  );
};

export default Footer;
