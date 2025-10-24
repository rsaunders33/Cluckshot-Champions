import React from 'react';
import { Vector2D } from '../types';

interface SlingshotLineProps {
  startPos: Vector2D;
  endPos: Vector2D;
}

export const SlingshotLine: React.FC<SlingshotLineProps> = ({ startPos, endPos }) => {
  const dx = endPos.x - startPos.x;
  const dy = endPos.y - startPos.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${startPos.x}px`,
    top: `${startPos.y}px`,
    width: `${distance}px`,
    height: '4px',
    background: 'linear-gradient(to right, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0))',
    transformOrigin: '0 50%',
    transform: `rotate(${angle}deg)`,
    borderRadius: '2px',
    border: '1px solid rgba(0,0,0,0.2)',
  };

  return <div style={style}></div>;
};