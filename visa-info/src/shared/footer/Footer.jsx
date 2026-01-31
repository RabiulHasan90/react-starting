import React from 'react';
import { FaFacebook, FaTwitter, FaYoutube, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#032343] text-white relative">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Logo & Contact Info */}
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent 
                         bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500">
            Evan Eyan Fabrics
          </h1>
          <p className="text-gray-300 text-sm">Premium Quality Fabrics for Every Occasion</p>

          <div className="space-y-2 text-gray-300">
            <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors cursor-pointer">
              <FaPhoneAlt /> <span>+880 1617743906</span>
            </div>
            <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors cursor-pointer">
              <FaEnvelope /> <span>support@evaneyan.com</span>
            </div>
            <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors cursor-pointer">
              <FaMapMarkerAlt /> <span>Dhaka, Bangladesh</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h6 className="text-lg font-semibold text-white">Quick Links</h6>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Home</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Services</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Portfolio</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="space-y-4">
          <h6 className="text-lg font-semibold text-white">Follow Us</h6>
          <div className="flex items-center gap-4 text-2xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
              <FaTwitter />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
              <FaYoutube />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="bg-[#021b32] text-center text-gray-400 text-sm py-4 mt-4 border-t border-gray-700 shadow-inner">
        © {new Date().getFullYear()} Evan Eyan Fabrics — All Rights Reserved.
      </div>
    </footer>
  );
}
