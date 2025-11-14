import React from 'react';
import { HiOutlineMenu } from 'react-icons/hi';

const Navbar = () => {
  return (
    <nav className='fixed top-0 left-0 right-0 z-50 bg-transparent '>
      <div className='flex items-center justify-between px-6 py-10'>
        {/* Left side - Menu and Brand */}
        <div className='flex items-center space-x-6'>
          <HiOutlineMenu className='w-6 h-6 text-gray-800 cursor-pointer hover:text-gray-600 transition-colors' />
          <h1 className='text-2xl font-bold text-gray-900 tracking-wider'>
            SHRI SHUBHRANG
          </h1>
        </div>

        {/* Right side - Navigation */}
        <div className='flex items-center space-x-8'>
          <button className='text-sm text-gray-700 hover:text-gray-900 transition-colors font-medium'>
            Login
          </button>
          <button className='text-sm text-gray-700 hover:text-gray-900 transition-colors font-medium'>
            Help
          </button>
          <button className='text-sm text-gray-700 hover:text-gray-900 transition-colors font-medium'>
            About Us
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
