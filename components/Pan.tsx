
import React from 'react';
import { Vector2D } from '../types';

interface PanProps {
  position: Vector2D;
  isCooking: boolean;
}

const Sizzle: React.FC = () => (
  <>
    {[...Array(3)].map((_, i) => (
      <div
        key={i}
        className="absolute text-gray-500 text-xs animate-ping opacity-75"
        style={{
          left: `${Math.random() * 60 + 20}%`,
          top: `${Math.random() * 40 + 10}%`,
          animationDelay: `${i * 0.2}s`,
        }}
      >
        ~
      </div>
    ))}
  </>
);

export const Pan: React.FC<PanProps> = ({ position, isCooking }) => {
  return (
    <div
      className="absolute"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '100px',
        height: '50px',
        filter: 'drop-shadow(5px 5px 5px rgba(0,0,0,0.3))',
        animation: 'pan-enter 0.3s ease-out'
      }}
    >
      <div className="absolute w-full h-2 bg-gray-600 top-1/2 -translate-y-1/2 rounded-full"></div>
      <div className="absolute w-20 h-20 bg-gray-800 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-gray-400">
        <div className="w-full h-full bg-gray-700 rounded-full transform scale-90"></div>
      </div>

      {isCooking && (
        <div className="absolute w-12 h-12 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-full h-full bg-white rounded-full opacity-90 animate-pulse"></div>
          <div className="absolute w-6 h-6 bg-yellow-400 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          <Sizzle />
        </div>
      )}
    </div>
  );
};