
import React from 'react';
import { Vector2D } from '../types';

interface TrajectoryProps {
  points: Vector2D[];
}

export const Trajectory: React.FC<TrajectoryProps> = ({ points }) => {
  return (
    <>
      {points.map((point, index) => (
        <div
          key={index}
          className="absolute w-2 h-2 bg-white rounded-full"
          style={{
            left: `${point.x}px`,
            top: `${point.y}px`,
            transform: 'translate(-50%, -50%)'
          }}
        ></div>
      ))}
    </>
  );
};