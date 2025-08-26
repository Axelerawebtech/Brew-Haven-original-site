import React from 'react';

const HomeHeader = () => {
  return (
    <div className="relative w-full h-[80vh] sm:h-[90vh] bg-cover bg-center bg-[url('/home-header-dummy.jpg')]">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      {/* Right-Aligned Text Content */}
      <div className="relative z-10 flex flex-col items-end justify-center h-full px-6 sm:px-12 lg:px-24">
        <div className="text-white max-w-xl space-y-4 sm:space-y-6 text-right">
          
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Welcome To Namo House Brews & Beyond LLC <br className="hidden sm:block" />
          </h1>
          
        </div>
      </div>
    </div>
  );
};

export default HomeHeader;
