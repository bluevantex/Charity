import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-10 py-20 grid grid-cols-4 gap-16">

        {/* Logo + Text */}
        <div>
          <img
            src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo.svg"
            alt="logo"
            className="mb-6"
          />

          <p className="text-gray-600 leading-relaxed max-w-xs">
            The power of giving: Support a cause and make a difference through charity.
          </p>
        </div>

        {/* About */}
        <div>
          <h3 className="text-xl font-semibold mb-6">About Us</h3>

          <ul className="space-y-3 text-gray-600">
            <li>Our History</li>
            <li>What We Believe</li>
            <li>Our Programs</li>
            <li>Partners</li>
          </ul>
        </div>

        {/* Giving */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Ways To Give</h3>

          <ul className="space-y-3 text-gray-600">
            <li>Fundraise</li>
            <li>Planned Giving</li>
            <li>Brand Partnership</li>
            <li>Legacy Giving</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Contact Info</h3>

          <ul className="space-y-3 text-gray-600 max-w-xs">
            <li>1234 Thornridge Cir. Syracuse, Connecticut 56789</li>
            <li>(406) 555-0121</li>
            <li>mail@example.com</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-10 py-6 flex justify-between items-center">

          <p className="text-gray-600">
            © 2026 Non-Profit Organization. All rights reserved.
          </p>

          <div className="flex gap-6 text-lg">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;