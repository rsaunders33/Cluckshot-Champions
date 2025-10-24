import React from 'react';
import { Vector2D } from '../types';

interface ChickenProps {
  angle: number;
  position: Vector2D;
}

export const Chicken: React.FC<ChickenProps> = ({ angle, position }) => {
  const cannonAngle = -angle + 10;
  return (
    <div
      className="absolute w-32 h-32"
      style={{
        left: `${position.x - 50}px`,
        top: `${position.y - 80}px`,
        transform: 'scaleX(-1)',
        filter: 'drop-shadow(5px 5px 5px rgba(0,0,0,0.3))',
        animation: 'chicken-idle 2s ease-in-out infinite'
      }}
    >
      {/* Chicken Body */}
      <div className="absolute bottom-0 left-8 w-24 h-24 bg-white rounded-full"></div>
      {/* Chicken Head */}
      <div className="absolute top-0 left-0 w-16 h-16 bg-white rounded-full"></div>
      {/* Eye */}
      <div className="absolute top-5 left-5 w-4 h-4 bg-black rounded-full"></div>
      {/* Beak */}
      <div className="absolute top-8 left-[-10px] w-0 h-0 
        border-t-[10px] border-t-transparent
        border-r-[20px] border-r-yellow-500
        border-b-[10px] border-b-transparent"></div>
      {/* Wattle */}
      <div className="absolute top-12 left-2 w-3 h-5 bg-red-600 rounded-full"></div>
      {/* Comb */}
      <div className="absolute top-[-10px] left-5 w-8 h-4 bg-red-600 rounded-t-full"></div>

      {/* Rear "Cannon" Visual that rotates */}
      <div
        className="absolute w-8 h-4 bg-gray-400 rounded-md"
        style={{
          left: `85px`,
          top: `65px`,
          transformOrigin: '0% 50%',
          transform: `rotate(${cannonAngle}deg) scaleX(-1)`,
          transition: 'transform 0.1s ease-out'
        }}
      ></div>
    </div>
  );
};