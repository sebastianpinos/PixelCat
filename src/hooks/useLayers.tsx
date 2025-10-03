import { useState } from 'react';
import type { Layer } from '../types';

export const useLayers = () => {
  const [layers, setLayers] = useState<Layer[]>([
    { id: 1, name: 'Capa 1', visible: true, pixels: {} }
  ]);
  const [activeLayerId, setActiveLayerId] = useState<number>(1);

  const activeLayer = layers.find(layer => layer.id === activeLayerId)!;

  const updateActiveLayerPixels = (newPixels: Record<string, string>) => {
    setLayers(prev =>
      prev.map(layer =>
        layer.id === activeLayerId
          ? { ...layer, pixels: newPixels }
          : layer
      )
    );
  };

  const addLayer = () => {
    const newId = Math.max(...layers.map(l => l.id)) + 1;
    const newLayer: Layer = {
      id: newId,
      name: `Capa ${newId}`,
      visible: true,
      pixels: {}
    };
    setLayers(prev => [...prev, newLayer]);
    setActiveLayerId(newId);
  };

  const deleteLayer = (id: number) => {
    if (layers.length === 1) return;
    setLayers(prev => prev.filter(layer => layer.id !== id));
    if (activeLayerId === id) {
      const remaining = layers.find(layer => layer.id !== id);
      if (remaining) setActiveLayerId(remaining.id);
    }
  };

  const toggleLayerVisibility = (id: number) => {
    setLayers(prev =>
      prev.map(layer =>
        layer.id === id ? { ...layer, visible: !layer.visible } : layer
      )
    );
  };

  const moveLayerByIndex = (from: number, to: number) => {
    const updated = [...layers];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    setLayers(updated);
  };



  const clearActiveLayer = () => {
    setLayers(prev =>
      prev.map(layer =>
        layer.id === activeLayerId
          ? { ...layer, pixels: {} }
          : layer
      )
    );
  };

  return {
    layers,
    setLayers,
    activeLayer,
    activeLayerId,
    setActiveLayerId,
    addLayer,
    deleteLayer,
    toggleLayerVisibility,
    moveLayerByIndex,
    clearActiveLayer,
    updateActiveLayerPixels
  };
};
