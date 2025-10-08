
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
         <Link to="/" className="flex items-center justify-center space-x-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.993.883L4 8v9a1 1 0 001 1h10a1 1 0 001-1V8l-.007-.117A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4z" />
            </svg>
            <span className="text-2xl font-bold text-white">Food-Fusion</span>
          </Link>
        <p>&copy; {new Date().getFullYear()} Food-Fusion. All rights reserved.</p>
        <p className="text-gray-400 mt-2">A delicious project for modern web development.</p>
      </div>
    </footer>
  );
};

export default Footer;
