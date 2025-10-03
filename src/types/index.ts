export type Tool = 'brush' | 'eraser';

export interface CanvasSize {
  width: number;
  height: number;
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface Layer {
  id: number;
  name: string;
  visible: boolean;
  pixels: Record<string, string>;
}
