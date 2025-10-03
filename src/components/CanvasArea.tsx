import React, { RefObject } from 'react';
import type { CanvasSize } from '../types';

interface CanvasAreaProps {
  canvasRef: RefObject<HTMLCanvasElement>;
  canvasSize: CanvasSize;
  pixelSize: number;
  onMouseDown: (e: React.MouseEvent<HTMLCanvasElement>) => void;
  onMouseMove: (e: React.MouseEvent<HTMLCanvasElement>) => void;
  onMouseUp: () => void;
}

const CanvasArea: React.FC<CanvasAreaProps> = ({
  canvasRef,
  canvasSize,
  pixelSize,
  onMouseDown,
  onMouseMove,
  onMouseUp,
}) => {
  return (
    <div className="flex-1 flex items-center justify-center p-4 bg-zinc-700">
      <canvas
        ref={canvasRef}
        width={canvasSize.width * pixelSize}
        height={canvasSize.height * pixelSize}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        className="border border-white cursor-crosshair"
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
};

export default CanvasArea;
