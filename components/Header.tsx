
import React from 'react';
import { PaintBrushIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <PaintBrushIcon className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Artwork Mockup Studio</h1>
          </div>
          <a
            href="https://ai.google.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
          >
            Powered by Gemini
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
