import React from 'react';
import ToolPanel from './ToolPanel';
import CanvasArea from './CanvasArea';
import ExportButton from './ExportButton';
import LayersPanel from './LayersPanel';
import { usePixelCanvas } from '../hooks/usePixelCanvas';

const PixelArtEditor: React.FC = () => {
  const {
    canvasRef,
    canvasSize,
    pixelSize,
    selectedColor,
    setSelectedColor,
    tool,
    setTool,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    layers,
    activeLayerId,
    setActiveLayerId,
    addLayer,
    deleteLayer,
    toggleLayerVisibility,
    moveLayerByIndex,
    clearActiveLayer,
    showGrid,
    setShowGrid
  } = usePixelCanvas();

  return (
    <div className="flex h-screen bg-zinc-900 text-white">
      {/* Herramientas */}
      <div className="w-64 p-4 bg-zinc-800 space-y-4">
        <ToolPanel
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          tool={tool}
          setTool={setTool}
        />
        <ExportButton canvasRef={canvasRef} />
        <button
          onClick={clearActiveLayer}
          className="w-full px-3 py-2 bg-red-600 hover:bg-red-700 rounded text-sm"
        >
          Limpiar capa activa
        </button>
        <label className="flex items-center space-x-2 text-sm">
          <input
            type="checkbox"
            checked={showGrid}
            onChange={(e) => setShowGrid(e.target.checked)}
            className="accent-blue-500"
          />
          <span>Mostrar grilla</span>
        </label>
      </div>

      {/* Canvas */}
      <CanvasArea
        canvasRef={canvasRef}
        canvasSize={canvasSize}
        pixelSize={pixelSize}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      />

      {/* Capas */}
      <LayersPanel
        layers={layers}
        activeLayerId={activeLayerId}
        setActiveLayerId={setActiveLayerId}
        addLayer={addLayer}
        deleteLayer={deleteLayer}
        toggleLayerVisibility={toggleLayerVisibility}
        moveLayerByIndex={moveLayerByIndex}
      />

    </div>
  );
};

export default PixelArtEditor;
