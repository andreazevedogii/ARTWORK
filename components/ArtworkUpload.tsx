import React, { useState, useCallback, useRef } from 'react';
import { Artwork } from '../types';
import { fileToBase64 } from '../utils/fileUtils';
import { UploadIcon } from './icons';

interface ArtworkUploadProps {
  onUpload: (artwork: Artwork) => void;
}

const ArtworkUpload: React.FC<ArtworkUploadProps> = ({ onUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (file: File | null) => {
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Invalid file type. Please upload a JPG, PNG, or WEBP file.');
      return;
    }
    setError(null);

    const base64 = await fileToBase64(file);
    const artworkData: Artwork = {
      file,
      base64,
      mimeType: file.type,
    };
    onUpload(artworkData);
    setPreview(URL.createObjectURL(file));
  }, [onUpload]);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileChange(e.target.files ? e.target.files[0] : null);
  };
  
  const onDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
  };
  
  const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    handleFileChange(e.dataTransfer.files ? e.dataTransfer.files[0] : null);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-700 flex items-center">
        <span className="bg-indigo-100 text-indigo-600 rounded-full h-8 w-8 text-sm font-bold flex items-center justify-center mr-3">1</span>
        Upload Your Artwork
      </h3>
      <div className="space-y-2">
          <label 
            className="relative block w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500 transition-colors"
            onDragOver={onDragOver}
            onDrop={onDrop}
          >
            {preview ? (
              <img src={preview} alt="Artwork preview" className="mx-auto max-h-40 rounded-md object-contain" />
            ) : (
              <div className="space-y-1">
                <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-indigo-600">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
              </div>
            )}
            <input 
              ref={fileInputRef}
              type="file" 
              className="sr-only" 
              onChange={onFileChange}
              accept="image/png, image/jpeg, image/webp"
            />
          </label>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
};

export default ArtworkUpload;
