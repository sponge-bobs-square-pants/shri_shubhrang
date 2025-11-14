import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import FirstPage from '../Components/FirstPage';
import SecondPage from '../Components/SecondPage';

const HomePage = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const handleScroll = (e) => {
    const deltaY = e.deltaY;
    if (deltaY > 0 && currentPage === 0) {
      setCurrentPage(1);
    } else if (deltaY < 0 && currentPage === 1) {
      setCurrentPage(0);
    }
  };

  return (
    <div className='h-screen overflow-hidden' onWheel={handleScroll}>
      {/* Fixed Navbar */}
      <Navbar />

      {/* Page Container */}
      <div
        className='h-screen transition-transform duration-700 ease-in-out bg-white'
        style={{ transform: `translateY(-${currentPage * 100}vh)` }}
      >
        {/* First Page */}
        <FirstPage />

        {/* Second Page */}
        <SecondPage />
      </div>

      {/* Page Indicators */}
      <div className='fixed right-8 top-1/2 transform -translate-y-1/2 z-50'>
        <div className='flex flex-col space-y-3'>
          {[0, 1].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-2 h-2 rounded-full transition-colors ${
                currentPage === page ? 'bg-gray-900' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
