import React from 'react';
import { MIN_ANGLE, MAX_ANGLE, MIN_POWER, MAX_POWER } from '../constants';

interface ControlsGuideProps {
  angle: number;
  power: number;
}

const InfoBar: React.FC<{ label: string; value: number; min: number; max: number; unit: string }> = ({ label, value, min, max, unit }) => {
  const percentage = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex justify-between items-baseline">
        <p className="font-semibold">{label}:</p>
        <p className="font-bold text-lg">{value.toFixed(0)}{unit}</p>
      </div>
      <div className="w-full bg-gray-300 rounded-full h-2.5">
        <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

export const ControlsGuide: React.FC<ControlsGuideProps> = ({ angle, power }) => {
  return (
    <div className="absolute top-5 right-5 bg-white/90 p-4 rounded-lg shadow-lg border-2 border-gray-300 text-gray-700 w-64">
      <h3 className="font-bold text-xl mb-2 text-center border-b pb-2">Controls</h3>
      <div className="text-center mb-4">
        <p><span className="font-semibold">Drag Mouse</span> to aim</p>
        <p><span className="font-semibold">Release Mouse</span> to launch!</p>
      </div>
      <div className="space-y-3">
        <InfoBar label="Angle" value={angle} min={MIN_ANGLE} max={MAX_ANGLE} unit="°" />
        <InfoBar label="Power" value={power} min={MIN_POWER} max={MAX_POWER} unit="" />
      </div>
    </div>
  );
};