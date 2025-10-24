import React from 'react';
import { Vector2D } from '../types';

interface EggTrailProps {
  points: Vector2D[];
}

export const EggTrail: React.FC<EggTrailProps> = ({ points }) => {
  return (
    <>
      {points.map((point, index) => (
        <div
          key={index}
          className="absolute w-4 h-4 bg-white rounded-full"
          style={{
            left: `${point.x}px`,
            top: `${point.y}px`,
            transform: 'translate(-50%, -50%)',
            opacity: (index / points.length) * 0.5,
            transition: 'opacity 0.2s',
          }}
        ></div>
      ))}
    </>
  );
};