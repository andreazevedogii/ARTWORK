export interface Artwork {
  file: File;
  base64: string;
  mimeType: string;
}

export type Preset = 'White Gallery' | 'Minimalist Living Room' | 'Modern Loft' | 'Cozy Cafe';
export type Frame = 'No Frame' | 'Black Frame' | 'White Frame' | 'Oak Wood Frame';
export type Angle = 'Frontal' | '3/4 View' | 'Side View';

export interface MockupSettings {
  preset: Preset;
  frame: Frame;
  wallColor: string;
  angle: Angle;
}
