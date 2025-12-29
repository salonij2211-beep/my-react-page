import React from 'react';
import {Link} from 'react-router-dom'

const Nav = () => {
  return (
    <nav className="bg-white shadow-md px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-purple-600">
          MyLogo
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          <Link to={"/home"} className="hover:text-purple-600 cursor-pointer transition">Home</Link>
          <Link to={"/feature"} className="hover:text-purple-600 cursor-pointer transition">Features</Link>

          <Link  to={"/contact"} className="hover:text-purple-600 cursor-pointer transition">Contact</Link>
        </ul>

        {/* Mobile Button */}
        <button className="md:hidden text-purple-600 text-2xl">
          ☰
        </button>

      </div>
    </nav>
  );
};

export default Nav;
