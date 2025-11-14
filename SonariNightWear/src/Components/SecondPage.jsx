import React from 'react';

const SecondPage = () => {
  return (
    <div className='h-screen relative overflow-hidden bg-gray-50'>
      <div className='flex h-full'>
        {/* Left side - Image */}
        <div className='w-1/2 relative'>
          <div className='w-full h-full bg-gray-300 flex items-center justify-center'>
            <span className='text-gray-500 text-lg'>Second Page Image</span>
          </div>
        </div>

        {/* Right side - Content */}
        <div className='w-1/2 flex flex-col justify-center px-16'>
          <div className='max-w-lg'>
            <h3 className='text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-8'>
              COMPREHENSIVE REDESIGN OF AN ONLINE STORE FOR PREMIUM
            </h3>

            <div className='mb-8'>
              <span className='text-sm text-gray-400 tracking-wider'>
                [ABOUT PROJECT]
              </span>
            </div>

            <h4 className='text-xl font-semibold text-gray-900 mb-6'>
              UNDERWEAR AND HOMEWEAR FOR MEN AND WOMEN
            </h4>

            <div className='space-y-4 text-gray-600 leading-relaxed'>
              <p>
                The homepage design is minimalist, emphasizing the brand's
                premium quality and its commitment to simplicity and comfort.
              </p>
              <p>
                The top screen of the site is divided into two sections,
                reflecting both men's and women's collections. This creates a
                visual balance and immediately directs the user to both product
                lines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondPage;
