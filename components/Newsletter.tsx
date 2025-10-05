import React from 'react';

const Newsletter: React.FC = () => {
  return (
    <section className="relative my-12">
      {/* Background shape with color and waves */}
      <div className="absolute inset-0 bg-[#f2eeee] -z-10">
        {/* Top Wave */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="relative block w-full h-[100px] md:h-[150px]">
            <path fill="#ffffff" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,224C384,235,480,245,576,250.7C672,256,768,256,864,240C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
          </svg>
        </div>
        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="relative block w-full h-[100px] md:h-[150px]">
              <path fill="#ffffff" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,224C384,235,480,245,576,250.7C672,256,768,256,864,240C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </div>
      
      {/* Content with padding to fit inside the waves */}
      <div className="container mx-auto px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="px-8 md:px-0">
             <img 
                src="/new-letter.png" 
                alt="Illustration of a newsletter being sent from a laptop" 
                className="w-full h-auto max-w-lg mx-auto"
             />
          </div>
          <div>
            <p className="text-gray-500 mb-2">Get Our Weekly</p>
            <h2 className="text-5xl font-extrabold text-[#87117c] mb-4 relative">
              Newsletter
              <span className="absolute -bottom-2 left-0 w-24 h-1.5 bg-[#87117c] rounded-full"></span>
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-lg mt-6">
              Receive weekly articles rooted in faith, relationships, and soulful living, carefully curated to guide you towards building meaningful connections, living with purpose, and finding love that aligns with your values.
            </p>
            <form className="mt-8 max-w-lg">
              <div className="flex items-center bg-white border-2 border-gray-200/80 rounded-full p-1.5 pr-2 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#87117c] focus-within:border-transparent shadow-sm">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-5 py-2.5 bg-transparent border-none focus:outline-none focus:ring-0 text-gray-800 placeholder-gray-500"
                    required
                  />
                  <button type="submit" className="flex-shrink-0 bg-[#87117c] text-white font-semibold py-3 px-8 rounded-full shadow-md hover:bg-opacity-90 transition-all duration-300 whitespace-nowrap">
                    SUBSCRIBE
                  </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;