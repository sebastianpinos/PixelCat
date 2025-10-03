import React from 'react';
import type { Layer } from '../types';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';

interface LayersPanelProps {
  layers: Layer[];
  activeLayerId: number;
  setActiveLayerId: (id: number) => void;
  addLayer: () => void;
  deleteLayer: (id: number) => void;
  toggleLayerVisibility: (id: number) => void;
  moveLayerByIndex: (from: number, to: number) => void;
}

const LayersPanel: React.FC<LayersPanelProps> = ({
  layers,
  activeLayerId,
  setActiveLayerId,
  addLayer,
  deleteLayer,
  toggleLayerVisibility,
  moveLayerByIndex,
}) => {
  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const from = result.source.index;
    const to = result.destination.index;
    if (from !== to) moveLayerByIndex(from, to);
  };

  return (
    <div className="w-64 p-4 bg-zinc-800 border-l border-zinc-700 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">Capas</h2>
        <button
          onClick={addLayer}
          className="p-1 rounded bg-blue-600 hover:bg-blue-700"
          title="Agregar capa"
        >
          <Plus size={16} />
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="layers">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="space-y-2 max-h-[500px] overflow-y-auto"
            >
              {layers.map((layer, index) => (
                <Draggable key={layer.id} draggableId={layer.id.toString()} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`p-2 rounded border flex justify-between items-center ${
                        activeLayerId === layer.id
                          ? 'bg-blue-600 border-blue-400'
                          : 'bg-zinc-700 border-zinc-600'
                      }`}
                    >
                      <span
                        onClick={() => setActiveLayerId(layer.id)}
                        className="flex-1 cursor-pointer"
                      >
                        {layer.name}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleLayerVisibility(layer.id)}
                          className="p-1 hover:bg-zinc-600 rounded"
                          title="Mostrar/Ocultar"
                        >
                          {layer.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                        </button>
                        {layers.length > 1 && (
                          <button
                            onClick={() => deleteLayer(layer.id)}
                            className="p-1 hover:bg-red-700 rounded"
                            title="Eliminar capa"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default LayersPanel;
