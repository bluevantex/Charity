import React from 'react';
import { FaLongArrowAltRight } from "react-icons/fa";

function Create() {
  return (
    <div className="bg-[#F7F9F1] w-full">
      {/* Section 1: Image and Text */}
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 py-12 lg:px-20 lg:py-24 gap-10">
        <div className="w-full lg:w-1/2">
          <img 
            className="rounded-2xl w-full h-auto object-cover"
            src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05.jpg"
            alt="Join movement"
          />
        </div>
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <p className="tracking-widest text-sm font-bold text-gray-600">GET INVOLVED</p>
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight">Join our movement for change</h1>
          <p className="text-gray-700">Join our non-profit organisation and be a part of our movement for positive change. We empower communities, support vulnerable individuals and strive towards building an equitable society.</p>
          <p className="text-gray-700">Become part of a transformative movement by supporting our non-profit organization. Together we can make lasting change.</p>
          <button className="w-fit border border-[#1F3A2E] rounded-2xl px-8 py-3 font-semibold hover:bg-[#1F3A2E] hover:text-white transition">
            Register Now
          </button>
        </div>
      </div>

      {/* Section 2: Tales of Transformation */}
      <div className="bg-white px-6 py-16 lg:px-20">
        <div className="max-w-3xl mx-auto text-center flex flex-col gap-4 mb-16">
          <h1 className="text-3xl md:text-5xl font-semibold">Inspiring tales of transformation</h1>
          <p className="text-gray-600">Get inspired by the remarkable stories of transformation through our non-profit organization. Join us in making a positive impact today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 border-t pt-16">
          {/* Card 1 */}
          <div className="flex flex-col gap-4">
            <img 
              className="rounded-2xl w-full md:-mt-24 shadow-lg"
              src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-06.jpg"
              alt="Story one"
            />
            <h3 className="text-2xl font-medium mt-4">The Special One</h3>
            <p className="text-gray-600">Join our non-profit organisation to help create a brighter future for those in need. Every donation counts towards making a difference.</p>
            <a href="#" className="font-semibold flex items-center gap-2 hover:text-[#5B9F0C] transition">
              Read more <FaLongArrowAltRight />
            </a>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col gap-4">
            <img 
              className="rounded-2xl w-full md:-mt-24 shadow-lg"
              src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-07.jpg"
              alt="Story two"
            />
            <h3 className="text-2xl font-medium mt-4">Empowering Youth</h3>
            <p className="text-gray-600">Join our non-profit organisation to help create a brighter future for those in need. Every donation counts towards making a difference.</p>
            <a href="#" className="font-semibold flex items-center gap-2 hover:text-[#5B9F0C] transition">
              Read more <FaLongArrowAltRight />
            </a>
          </div>
        </div>
      </div>

      {/* Section 3: Partners */}
      <div className="bg-[#F7F9F1] py-16 px-6">
        <h2 className="text-center text-xl font-semibold mb-10 text-gray-500">Our Partners</h2>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
          <img className="h-8 md:h-10" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-01.svg" alt="Partner" />
          <img className="h-8 md:h-10" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-02.svg" alt="Partner" />
          <img className="h-8 md:h-10" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-03.svg" alt="Partner" />
          <img className="h-8 md:h-10" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-04.svg" alt="Partner" />
          <img className="h-8 md:h-10" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-05.svg" alt="Partner" />
          <img className="h-8 md:h-10" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-06.svg" alt="Partner" />
        </div>
      </div>
    </div>
  );
}

export default Create;
