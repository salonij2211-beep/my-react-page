import React from 'react';


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-4">
        
        {/* Copyright */}
        <p className="text-sm text-gray-400 text-center md:text-left">
          © 2025 MyCompany. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex space-x-6 text-2xl">
          <a href="#" className="hover:text-pink-500 transition">
            
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;


