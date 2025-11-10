import React from 'react';
import { MockupSettings, Preset, Frame, Angle } from '../types';
import { SparklesIcon } from './icons';

interface MockupEditorProps {
  settings: MockupSettings;
  onSettingsChange: (newSettings: Partial<MockupSettings>) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const PRESETS: Preset[] = ['White Gallery', 'Minimalist Living Room', 'Modern Loft', 'Cozy Cafe'];
const FRAMES: Frame[] = ['No Frame', 'Black Frame', 'White Frame', 'Oak Wood Frame'];
const ANGLES: Angle[] = ['Frontal', '3/4 View', 'Side View'];

// Fix: Use a named interface for props to help TypeScript's inference with generic components.
interface OptionButtonProps<T> {
  value: T;
  selectedValue: T;
  onSelect: (value: T) => void;
  children: React.ReactNode;
}

// Fix: Changed from a generic arrow function component to a standard function declaration.
// This helps TypeScript correctly parse the generic component and avoid issues
// with the 'key' prop during type checking in JSX.
function OptionButton<T>({ value, selectedValue, onSelect, children }: OptionButtonProps<T>) {
    return (
        <button
            onClick={() => onSelect(value)}
            className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                selectedValue === value 
                    ? 'bg-indigo-600 text-white font-semibold shadow' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
        >
            {children}
        </button>
    );
}


const MockupEditor: React.FC<MockupEditorProps> = ({ settings, onSettingsChange, onGenerate, isLoading }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-700 flex items-center">
        <span className="bg-indigo-100 text-indigo-600 rounded-full h-8 w-8 text-sm font-bold flex items-center justify-center mr-3">2</span>
        Customize Your Mockup
      </h3>
      
      <div className="space-y-4">
        <ConfigSection title="Environment Preset">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map(p => (
              <OptionButton key={p} value={p} selectedValue={settings.preset} onSelect={value => onSettingsChange({ preset: value })}>{p}</OptionButton>
            ))}
          </div>
        </ConfigSection>

        <ConfigSection title="Frame Style">
          <div className="flex flex-wrap gap-2">
            {FRAMES.map(f => (
              <OptionButton key={f} value={f} selectedValue={settings.frame} onSelect={value => onSettingsChange({ frame: value })}>{f}</OptionButton>
            ))}
          </div>
        </ConfigSection>
        
        <ConfigSection title="Camera Angle">
          <div className="flex flex-wrap gap-2">
            {ANGLES.map(a => (
              <OptionButton key={a} value={a} selectedValue={settings.angle} onSelect={value => onSettingsChange({ angle: value })}>{a}</OptionButton>
            ))}
          </div>
        </ConfigSection>

        <ConfigSection title="Wall Color">
            <div className="relative">
                <input
                    type="color"
                    value={settings.wallColor}
                    onChange={(e) => onSettingsChange({ wallColor: e.target.value })}
                    className="w-16 h-10 p-1 border border-gray-300 rounded-md cursor-pointer"
                />
                 <span className="ml-3 font-mono text-sm text-gray-600 align-middle">{settings.wallColor.toUpperCase()}</span>
            </div>
        </ConfigSection>
      </div>
      
      <div>
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            'Generating...'
          ) : (
            <>
              <SparklesIcon className="h-5 w-5 mr-2" />
              Generate Mockup
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const ConfigSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="space-y-2">
      <h4 className="text-sm font-medium text-gray-700">{title}</h4>
      {children}
    </div>
);


export default MockupEditor;