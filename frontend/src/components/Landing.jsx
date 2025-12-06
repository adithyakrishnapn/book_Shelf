import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBook } from 'react-icons/fa';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl animate-fade-in">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-600 rounded-full blur-xl opacity-75 animate-pulse"></div>
            <FaBook className="text-8xl text-indigo-600 relative" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-7xl font-bold text-gray-900 mb-4 leading-tight">
          Book <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Store</span>
        </h1>

        {/* Subtitle */}
        <p className="text-2xl text-gray-600 mb-12 font-light">
          Your Personal Library Management System
        </p>
      </div>
    </div>
  );
}

export default Landing;