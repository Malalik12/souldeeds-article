import React from 'react';

const AppDownload: React.FC = () => {
  return (
    // Added horizontal margin to create more space around the card
    <section className="my-16 md:my-24 mx-4 sm:mx-6 md:mx-10">
      <div className="relative bg-gradient-to-br from-purple-50/60 to-rose-50/60 rounded-3xl p-8 sm:p-12 overflow-hidden border border-gray-200">
        
        {/* Decorative SVG Curves */}
        <div className="absolute inset-0 -z-10 opacity-60">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="curveGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#902887" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#c471ed" stopOpacity="0.1" />
                    </linearGradient>
                </defs>
                <path d="M calc(100% - 350px),-50 C calc(100% - 150px),100 100%,150 100%,400" stroke="url(#curveGradient2)" strokeWidth="1.5" fill="none" transform="rotate(10 100% 0)" />
                <path d="M calc(100% - 300px),-50 C calc(100% - 100px),120 100%,180 100%,450" stroke="url(#curveGradient2)" strokeWidth="1" fill="none" transform="rotate(10 100% 0)" />
                <path d="M 350,100% C 150,calc(100% - 100px) 0,calc(100% - 150px) 0,calc(100% - 400px)" stroke="url(#curveGradient2)" strokeWidth="1.5" fill="none" transform="rotate(10 0 100%)" />
                <path d="M 300,100% C 100,calc(100% - 120px) 0,calc(100% - 180px) 0,calc(100% - 450px)" stroke="url(#curveGradient2)" strokeWidth="1" fill="none" transform="rotate(10 0 100%)" />
            </svg>
        </div>

        {/* Adjusted grid and gap for closer content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          <div className="md:col-span-7 md:pr-8 text-center md:text-left">
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-5 text-[#902887]">
              Find Your Perfect Match Today!
            </h2>
            <p className="text-base lg:text-lg text-gray-800 mb-8 max-w-lg mx-auto md:mx-0">
              Start Your Journey To Meaningful Connections In Just A Few Taps. Download The App And Join A Growing Community Of Like-Minded Individuals.
            </p>
            <div className="flex items-center justify-center md:justify-start space-x-4">
              <a href="#" className="transform hover:scale-105 transition-transform">
                <img src="/Download Store.png" alt="Get it on Google Play" className="h-12 sm:h-14" />
              </a>
              {/* <a href="#" className="transform hover:scale-105 transition-transform">
                <img src="/images/app-store.png" alt="Download on the App Store" className="h-12 sm:h-14" />
              </a> */}
            </div>
          </div>
          <div className="md:col-span-5 flex justify-center md:justify-end mt-8 md:mt-0">
            <div className="w-60 sm:w-64">
                <img src="/last-section.png" alt="App Mockup" className="w-full h-auto drop-shadow-2xl"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;