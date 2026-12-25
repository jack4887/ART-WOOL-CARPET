import React, { useState } from 'react';
import { X, Maximize2, Move, RotateCw, ZoomIn, ZoomOut, ShoppingBag, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const RoomVisualizerModal: React.FC = () => {
  const { isRoomVisualizerOpen, setIsRoomVisualizerOpen, visualizerProduct, addToCart, formatPrice } = useStore();

  const [selectedRoom, setSelectedRoom] = useState(0);
  const [carpetScale, setCarpetScale] = useState(1);
  const [carpetRotate, setCarpetRotate] = useState(-15); // perspective skew
  const [carpetOpacity, setCarpetOpacity] = useState(0.9);
  const [carpetX, setCarpetX] = useState(0);
  const [carpetY, setCarpetY] = useState(60);

  if (!isRoomVisualizerOpen || !visualizerProduct) return null;

  const roomBackgrounds = [
    {
      id: 'living-room',
      title: 'Modern Luxury Living Room',
      url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'dining-room',
      title: 'Contemporary Dining Room',
      url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'bedroom',
      title: 'Serene Master Bedroom',
      url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'majlis',
      title: 'Royal Arabic Majlis',
      url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-stone-900 rounded-3xl border border-stone-800 w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* MODAL HEADER */}
        <div className="px-6 py-4 bg-stone-950 border-b border-stone-800 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Maximize2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Virtual Room Visualizer</h2>
              <p className="text-xs text-stone-400">
                Visualizing <span className="text-amber-400 font-semibold">{visualizerProduct.name}</span> in interior environments
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsRoomVisualizerOpen(false)}
            className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* VISUALIZER CANVAS AREA */}
        <div className="relative flex-1 bg-stone-950 overflow-hidden flex items-center justify-center min-h-[380px]">
          {/* Room Background Image */}
          <img
            src={roomBackgrounds[selectedRoom].url}
            alt="Room Background"
            className="w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Interactive Carpet Overlay with 3D perspective skew */}
          <div
            className="absolute transition-transform duration-100 cursor-grab active:cursor-grabbing shadow-2xl"
            style={{
              transform: `translate(${carpetX}px, ${carpetY}px) scale(${carpetScale}) rotateX(60deg) rotateZ(${carpetRotate}deg)`,
              opacity: carpetOpacity,
              transformStyle: 'preserve-3d'
            }}
          >
            <img
              src={visualizerProduct.images[0]}
              alt="Carpet Overlay"
              className="w-80 h-auto rounded-lg shadow-2xl border-2 border-stone-800/40"
            />
          </div>

          {/* Room Selection Floating Dock */}
          <div className="absolute top-4 left-4 z-20 flex gap-2 bg-stone-950/80 backdrop-blur-md p-2 rounded-2xl border border-stone-800">
            {roomBackgrounds.map((rm, idx) => (
              <button
                key={rm.id}
                onClick={() => setSelectedRoom(idx)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all ${
                  selectedRoom === idx
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {rm.title.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Controls Overlay (Zoom, Rotate, Position) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-stone-950/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-stone-800 text-stone-300 text-xs shadow-xl">
            <span className="text-stone-500 font-semibold uppercase tracking-wider text-[10px]">Controls:</span>

            <button
              onClick={() => setCarpetScale((s) => Math.min(s + 0.1, 1.8))}
              className="flex items-center gap-1 p-1.5 bg-stone-800 hover:bg-stone-700 rounded-lg text-amber-400"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCarpetScale((s) => Math.max(s - 0.1, 0.5))}
              className="flex items-center gap-1 p-1.5 bg-stone-800 hover:bg-stone-700 rounded-lg text-amber-400"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCarpetRotate((r) => r + 15)}
              className="flex items-center gap-1 p-1.5 bg-stone-800 hover:bg-stone-700 rounded-lg text-amber-400"
              title="Rotate Skew"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setCarpetX(0);
                setCarpetY(60);
                setCarpetScale(1);
                setCarpetRotate(-15);
              }}
              className="text-stone-400 hover:text-white text-[11px] font-medium underline"
            >
              Reset
            </button>
          </div>
        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4 text-white">
          <div>
            <p className="font-serif text-sm font-bold text-stone-200">{visualizerProduct.name}</p>
            <p className="text-xs text-stone-400">
              Material: <span className="text-amber-400">{visualizerProduct.specifications.material}</span> • Price: <span className="font-bold text-white">{formatPrice(visualizerProduct.basePrice)}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                addToCart(visualizerProduct, visualizerProduct.sizes[0]);
                setIsRoomVisualizerOpen(false);
              }}
              className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Visualized Size to Cart</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
