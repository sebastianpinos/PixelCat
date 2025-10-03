import React from 'react';

interface ExportButtonProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

const ExportButton: React.FC<ExportButtonProps> = ({ canvasRef }) => {
  const exportAsImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;

    const exportCtx = exportCanvas.getContext('2d');
    const ctx = canvas.getContext('2d');
    if (!exportCtx || !ctx) return;

    exportCtx.drawImage(canvas, 0, 0);

    const link = document.createElement('a');
    link.download = 'pixel-art.png';
    link.href = exportCanvas.toDataURL();
    link.click();
  };

  return (
    <button
      onClick={exportAsImage}
      className="w-full px-3 py-2 bg-green-600 hover:bg-green-700 rounded text-sm mt-4"
    >
      Exportar PNG
    </button>
  );
};

export default ExportButton;
