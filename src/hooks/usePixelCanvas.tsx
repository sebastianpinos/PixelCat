import { useRef, useEffect, useState } from 'react';
import { useLayers } from './useLayers';
import type { CanvasSize, Coordinates, Layer, Tool } from '../types';

export const usePixelCanvas = () => {
  const [canvasSize] = useState<CanvasSize>({ width: 32, height: 32 });
  const [pixelSize] = useState<number>(16);
  const [selectedColor, setSelectedColor] = useState<string>('#000000');
  const [tool, setTool] = useState<Tool>('brush');
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [showGrid, setShowGrid] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const {
    layers,
    activeLayer,
    activeLayerId,
    setActiveLayerId,
    addLayer,
    deleteLayer,
    toggleLayerVisibility,
    moveLayerByIndex,
    clearActiveLayer,
    updateActiveLayerPixels,
    setLayers,
  } = useLayers();

  const [history, setHistory] = useState<Layer[][]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const getPixelCoords = (e: React.MouseEvent<HTMLCanvasElement>): Coordinates => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const x = Math.floor((e.clientX - rect.left) / pixelSize);
    const y = Math.floor((e.clientY - rect.top) / pixelSize);
    return { x, y };
  };

  const saveHistory = () => {
    const snapshot = JSON.parse(JSON.stringify(layers));
    const trimmed = history.slice(0, historyIndex + 1);
    setHistory([...trimmed, snapshot]);
    setHistoryIndex(prev => prev + 1);
  };

  const setPixel = (x: number, y: number, color: string | null) => {
    const key = `${x},${y}`;
    const newPixels = { ...activeLayer.pixels };

    if (color) newPixels[key] = color;
    else delete newPixels[key];

    saveHistory();
    updateActiveLayerPixels(newPixels);
  };

  const undo = () => {
    if (historyIndex <= 0) return;
    const newIndex = historyIndex - 1;
    const previousState = history[newIndex];
    setHistoryIndex(newIndex);
    setLayers(previousState);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = getPixelCoords(e);
    setIsDrawing(true);
    if (tool === 'brush') setPixel(x, y, selectedColor);
    if (tool === 'eraser') setPixel(x, y, null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const { x, y } = getPixelCoords(e);
    if (tool === 'brush') setPixel(x, y, selectedColor);
    if (tool === 'eraser') setPixel(x, y, null);
  };

  const handleMouseUp = () => setIsDrawing(false);

  const renderCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    layers.forEach(layer => {
      if (layer.visible) {
        for (const [key, color] of Object.entries(layer.pixels)) {
          const [x, y] = key.split(',').map(Number);
          ctx.fillStyle = color;
          ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        }
      }
    });

    if (showGrid) {
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= canvasSize.width; x++) {
        ctx.beginPath();
        ctx.moveTo(x * pixelSize, 0);
        ctx.lineTo(x * pixelSize, canvasSize.height * pixelSize);
        ctx.stroke();
      }

      for (let y = 0; y <= canvasSize.height; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * pixelSize);
        ctx.lineTo(canvasSize.width * pixelSize, y * pixelSize);
        ctx.stroke();
      }
    }
  };

  useEffect(() => {
    renderCanvas();
  }, [layers, pixelSize, showGrid]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
        undo();
        return;
      }

      if (e.key === 'Delete') {
        deleteLayer(activeLayerId);
        return;
      }

      // Herramientas rápidas
      if (e.key === 'b') setTool('brush');
      if (e.key === 'e') setTool('eraser');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tool, activeLayerId, undo]);

  return {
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
    setShowGrid,
    undo,
    setPixel
  };
};
