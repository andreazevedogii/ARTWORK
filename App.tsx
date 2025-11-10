
import React, { useState, useCallback } from 'react';
import { Artwork, MockupSettings } from './types';
import Header from './components/Header';
import ArtworkUpload from './components/ArtworkUpload';
import MockupEditor from './components/MockupEditor';
import ResultsGallery from './components/ResultsGallery';
import { generateMockup } from './services/geminiService';

const App: React.FC = () => {
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [mockupSettings, setMockupSettings] = useState<MockupSettings>({
    preset: 'White Gallery',
    frame: 'Black Frame',
    wallColor: '#F3F4F6',
    angle: 'Frontal',
  });
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleArtworkUpload = (uploadedArtwork: Artwork) => {
    setArtwork(uploadedArtwork);
    setGeneratedImages([]); 
    setError(null);
  };

  const handleSettingsChange = (newSettings: Partial<MockupSettings>) => {
    setMockupSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleGenerateMockup = useCallback(async () => {
    if (!artwork) {
      setError("Please upload an artwork first.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const imageUrl = await generateMockup(artwork, mockupSettings);
      setGeneratedImages(prev => [...prev, imageUrl]);
    } catch (err) {
      console.error("Error generating mockup:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during mockup generation.");
    } finally {
      setIsLoading(false);
    }
  }, [artwork, mockupSettings]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Create Your Artwork Mockup</h2>
          <p className="mt-2 text-lg text-gray-600">Bring your art to life in just three simple steps.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-6 bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <ArtworkUpload onUpload={handleArtworkUpload} />
            {artwork && (
              <MockupEditor
                settings={mockupSettings}
                onSettingsChange={handleSettingsChange}
                onGenerate={handleGenerateMockup}
                isLoading={isLoading}
              />
            )}
          </div>
          <div className="lg:col-span-8">
            <ResultsGallery
              artwork={artwork}
              images={generatedImages}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Artwork Mockup Studio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
