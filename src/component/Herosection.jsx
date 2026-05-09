import React, { useState } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { Link, Links } from "react-router-dom";

const Herosection = () => {
  const [donate, setDonate] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image - Fixed to cover properly */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-bg.jpg"
          alt="background"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-black/50 -z-10"></div>

      {/* Floating Action Buttons - Hidden on small screens to avoid clutter */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
        <button className="bg-blue-600 text-white py-3 px-7 shadow-lg">Buy Now</button>
        <button className="bg-white text-black py-3 px-6 shadow-lg">Customize</button>
      </div>

      <header className="absolute top-0 left-0 w-full z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
          <img
            src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo-white.svg"
            alt="logo"
            className="w-32 md:w-40"
          />

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex gap-8 text-white font-medium">
            <li className="text-[#5B9F0C] cursor-pointer">Home</li>
            <li className="hover:text-[#5B9F0C] cursor-pointer">About Us</li>
            <Link to={"/aboutPage"}><li className="hover:text-[#5B9F0C] cursor-pointer">Our Work</li></Link>
            
            <li className="hover:text-[#5B9F0C] cursor-pointer">Stories</li>
            <Link to={"/auth"}> <li className="hover:text-[#5B9F0C] cursor-pointer">Contact</li> </Link>
            
          </ul>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDonate(true)}
              className="hidden sm:block bg-white text-black px-6 py-2 rounded-xl font-semibold hover:bg-[#5B9F0C] hover:text-white transition"
            >
              {donate ? "Donated" : "Donate"}
            </button>

            {/* Mobile Menu Toggle */}
            <button className="lg:hidden text-white text-3xl" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <IoMdClose /> : <IoMdMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar/Menu */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-black/90 transition-all duration-300 ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
          <ul className="flex flex-col items-center gap-6 py-10 text-white font-medium">
            <li className="text-[#5B9F0C]">Home</li>
            <li>About Us</li>
            <li>Our Work</li>
            <li>Stories</li>
            <li>Contact</li>
            <button onClick={() => setDonate(true)} className="sm:hidden bg-[#5B9F0C] px-8 py-2 rounded-lg">
               {donate ? "Donated" : "Donate"}
            </button>
          </ul>
        </div>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-bold text-4xl md:text-6xl lg:text-7xl leading-tight text-white">
            {donate ? "Thank you for your donation" : "Empowering Change, One Step at a Time"}
          </h1>

          <p className="mt-6 text-base md:text-lg text-gray-200 max-w-xl mx-auto">
            Every small act of kindness creates a ripple of positive change. Join us in making a difference together.
          </p>

          <button className="mt-10 bg-[#5B9F0C] text-white py-3 px-10 rounded-xl font-bold text-lg hover:bg-green-700 transition">
            Donate Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
