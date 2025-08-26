import React from 'react';

const Business = () => {
  return (
    <div className="min-h-screen bg-[#241D1D] flex flex-col items-center p-6">
      {/* Page Title */}
      <h1 className="text-3xl md:text-4xl text-[#E9E4D8] font-bold text-center mb-8 mt-30">
        Our Businesses
      </h1>

      {/* Business Card */}
      <a
        href="https://moohousecafe.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full max-w-sm md:max-w-md bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 hover:scale-105 p-6 text-center"
      >
        <img
          src="dummy-logo.png" // Update this path based on your actual logo location (e.g. public/images/logo.png)
          alt="Moo House Cafe Logo"
          className="w-24 h-24 mx-auto mb-4 rounded-full object-contain"
        />
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
          Moo House Cafe
        </h2>
      </a>
    </div>
  );
};

export default Business;
