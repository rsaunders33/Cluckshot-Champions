
import React from 'react';
import { EggState } from '../types';

interface EggProps {
  state: EggState;
}

export const Egg: React.FC<EggProps> = ({ state }) => {
  if (state.status === 'in-flight') {
    return (
      <div
        className="absolute w-5 h-7 bg-orange-100 border border-gray-500 rounded-full"
        style={{
          left: `${state.position.x}px`,
          top: `${state.position.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      ></div>
    );
  }

  if (state.status === 'splattered') {
    return (
      <div
        className="absolute"
        style={{
          left: `${state.position.x}px`,
          top: `${state.position.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-16 h-16 bg-white rounded-full opacity-80 blur-sm"></div>
        <div className="absolute w-8 h-8 bg-yellow-400 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-90"></div>
      </div>
    );
  }
  
  // Fried egg is rendered inside the Pan component for better positioning.
  return null; 
};
