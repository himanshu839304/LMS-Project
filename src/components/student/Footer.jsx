import React from 'react';
import { assets } from '../../assets/assets';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 w-full md:px-36">

      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between gap-10">

        {/* Logo & Description */}
        <div className="max-w-sm transition-transform duration-300 hover:scale-105">
          <img src={assets.logo_dark} alt="GreatStack Company Logo" className="mb-4 w-32" />
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos atque eaque, commodi vero dolores harum nihil architecto ratione laudantium rem.
          </p>
        </div>

        {/* Quick Links */}
        <nav aria-label="Footer Navigation" className="transition-all duration-300 hover:translate-y-1">
          <h3 className="text-lg md:text-xl font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white transition" aria-label="Go to Home">Home</a></li>
            <li><a href="#" className="hover:text-white transition" aria-label="View our Courses">Courses</a></li>
            <li><a href="#" className="hover:text-white transition" aria-label="Learn more About us">About</a></li>
            <li><a href="#" className="hover:text-white transition" aria-label="Contact us">Contact</a></li>
            <li><a href="#" className="hover:text-white transition" aria-label="Read our Privacy Policy">Privacy Policy</a></li>
          </ul>
        </nav>

        {/* Newsletter Subscription */}
        <div className="transition-all duration-300 hover:translate-y-1 max-w-sm">
          <h3 className="text-lg md:text-xl font-semibold mb-3">Subscribe to our newsletter</h3>
          <p className="text-sm text-white/80 mb-4">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 w-full rounded-l-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
              aria-label="Email address"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        © 2025 GreatStack. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;