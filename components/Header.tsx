"use client";

import React, { useState } from 'react';

// Hamburger Icon Component
const HamburgerIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

// Close (X) Icon Component
const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ['Home', 'Projects', 'Groups', 'How It Works'];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-md shadow-sm z-50">
      <div className="container mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center">
              {/* Add your logo in /public/images/logo.png */}
              <img src="/logo.png" alt="Soul Deeds Logo" className="h-10 w-auto" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-10">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-gray-700 hover:text-[#87117c] font-medium transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
             {/* Desktop Sign Up Button */}
            <button className="hidden sm:block bg-[#87117c] hover:bg-[#6f0e65] text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#87117c]">
              Sign Up for Early Access
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-800 hover:text-[#87117c] focus:outline-none"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-xl">
          <nav className="flex flex-col items-center p-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-700 hover:text-[#87117c] transition-colors duration-300 py-2 text-lg font-medium"
              >
                {link}
              </a>
            ))}
            {/* Mobile Sign Up Button */}
            <button className="w-full mt-4 bg-[#87117c] hover:bg-[#6f0e65] text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#87117c]">
              Sign Up for Early Access
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;