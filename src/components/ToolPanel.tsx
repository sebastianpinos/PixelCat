
import React from 'react';
import { Brush, Eraser } from 'lucide-react';
import type { Tool } from '../types';

interface ToolPanelProps {
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  tool: Tool;
  setTool: (tool: Tool) => void;
}

const ToolPanel: React.FC<ToolPanelProps> = ({ selectedColor, setSelectedColor, tool, setTool }) => {
  return (
    <div className="w-64 p-4 bg-zinc-800 space-y-4">
      {/* Selector de color */}
      <div>
        <label className="block text-sm mb-2">Color:</label>
        <input
          type="color"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="w-full h-10 rounded"
        />
      </div>

      {/* Herramientas */}
      <div className="space-x-2">
        <button
          onClick={() => setTool('brush')}
          className={`p-2 rounded ${tool === 'brush' ? 'bg-blue-600' : 'bg-zinc-700'}`}
          title="Pincel"
        >
          <Brush size={16} />
        </button>
        <button
          onClick={() => setTool('eraser')}
          className={`p-2 rounded ${tool === 'eraser' ? 'bg-blue-600' : 'bg-zinc-700'}`}
          title="Borrador"
        >
          <Eraser size={16} />
        </button>
      </div>
    </div>
  );
};

export default ToolPanel;
