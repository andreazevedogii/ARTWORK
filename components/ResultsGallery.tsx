
import React from 'react';
import { Artwork } from '../types';
import Loader from './Loader';
import { DownloadIcon, ImageIcon } from './icons';

interface ResultsGalleryProps {
  artwork: Artwork | null;
  images: string[];
  isLoading: boolean;
  error: string | null;
}

const ResultsGallery: React.FC<ResultsGalleryProps> = ({ artwork, images, isLoading, error }) => {
  const handleDownload = (imageUrl: string, index: number) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    const fileName = artwork?.file.name.split('.').slice(0, -1).join('.') || 'artwork';
    link.download = `${fileName}-mockup-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 min-h-[600px] flex flex-col">
      <h3 className="text-xl font-semibold text-gray-700 flex items-center mb-4">
        <span className="bg-indigo-100 text-indigo-600 rounded-full h-8 w-8 text-sm font-bold flex items-center justify-center mr-3">3</span>
        Your Results
      </h3>
      <div className="flex-grow w-full bg-gray-100 rounded-lg p-4 flex items-center justify-center">
        {isLoading && images.length === 0 && <Loader text="Generating your first mockup..."/>}
        {!isLoading && images.length === 0 && !error && (
            <div className="text-center text-gray-500">
                <ImageIcon className="mx-auto h-16 w-16 text-gray-300" />
                <p className="mt-2 text-sm">Your generated mockups will appear here.</p>
                <p className="mt-1 text-xs">Upload an artwork and customize the settings to get started.</p>
            </div>
        )}
        {error && <p className="text-red-500 max-w-md text-center">{error}</p>}
        {images.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                {images.map((img, index) => (
                    <div key={index} className="relative group aspect-w-16 aspect-h-12 bg-gray-200 rounded-lg overflow-hidden">
                        <img src={img} alt={`Mockup ${index + 1}`} className="object-cover w-full h-full" />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                            <button
                                onClick={() => handleDownload(img, index)}
                                className="opacity-0 group-hover:opacity-100 transform group-hover:scale-100 scale-90 transition-all duration-300 bg-white text-gray-800 rounded-full p-3 shadow-lg hover:bg-gray-100"
                            >
                                <DownloadIcon className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                ))}
                 {isLoading && <div className="aspect-w-16 aspect-h-12 flex items-center justify-center"><Loader text="Generating more..."/></div>}
            </div>
        )}
      </div>
    </div>
  );
};

export default ResultsGallery;
