import React, { useState } from 'react';
import HomePageImage from '../assets/homepage/image2.jpeg';

const FirstPage = () => {
  const [activeHotspot, setActiveHotspot] = useState(null);

  // Hotspot data - you can customize these
  const hotspots = [
    {
      id: 1,
      x: '65%',
      y: '49%',
      title: 'Quality Craftsmanship',
      description: 'Expertly crafted with attention to detail',
    },
    {
      id: 2,
      x: '46%',
      y: '45%',
      title: 'Quality Craftsmanship',
      description: 'Expertly crafted with attention to detail',
    },
  ];

  const handleHotspotClick = (hotspot) => {
    setActiveHotspot(activeHotspot?.id === hotspot.id ? null : hotspot);
  };

  return (
    <div className='h-screen relative overflow-hidden'>
      {/* Hero Image */}
      <div className='absolute inset-0'>
        <div className='w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center'>
          <div className='relative w-3/4 h-3/4 flex items-center justify-center mx-auto'>
            <img
              src={HomePageImage}
              alt='Hero'
              className='w-full h-full object-cover rounded-lg'
              style={{ display: 'block' }}
            />

            {/* Hotspots */}
            {hotspots.map((hotspot) => (
              <div
                key={hotspot.id}
                className='absolute'
                style={{
                  left: hotspot.x,
                  top: hotspot.y,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* Hotspot Button */}
                <button
                  onClick={() => handleHotspotClick(hotspot)}
                  className='w-6 h-6 bg-transparent backdrop-blur-md border border-gray-200 rounded-full shadow-lg hover:scale-110 transition-transform duration-200 flex items-center justify-center group relative'
                >
                  {/* Pulsing animation */}
                  <div
                    className='absolute w-6 h-6 bg-white rounded-full animate-ping opacity-50'
                    style={{ animationDuration: '2s' }}
                  ></div>
                  <div className='relative w-2 h-2 bg-gray-200 rounded-full'></div>
                </button>

                {/* Hotspot Tooltip */}
                {activeHotspot?.id === hotspot.id && (
                  <div
                    className='absolute bg-white rounded-lg shadow-xl border border-gray-200 p-4 min-w-48 z-10'
                    style={{
                      left: '50%',
                      top: '-20px',
                      transform: 'translate(-50%, -100%)',
                    }}
                  >
                    {/* Arrow pointing down */}
                    <div className='absolute top-full left-1/2 transform -translate-x-1/2'>
                      <div className='w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white'></div>
                      <div className='w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-200 absolute top-0.5 left-1/2 transform -translate-x-1/2'></div>
                    </div>

                    <h3 className='font-semibold text-gray-900 mb-2'>
                      {hotspot.title}
                    </h3>
                    <p className='text-sm text-gray-600'>
                      {hotspot.description}
                    </p>

                    {/* Close button */}
                    <button
                      onClick={() => setActiveHotspot(null)}
                      className='absolute top-2 right-2 w-5 h-5 text-gray-400 hover:text-gray-600 flex items-center justify-center'
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400'>
        <div className='flex flex-col items-center space-y-2'>
          <span className='text-sm'>Scroll</span>
          <div className='w-px h-8 bg-gray-400'></div>
        </div>
      </div>
    </div>
  );
};

export default FirstPage;
