import React from 'react';

interface GameControlsProps {
  onRetry: () => void;
  onNewPan: () => void;
}

const RetryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3" />
  </svg>
);

const NewPanIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5c0-1.38 1.12-2.5 2.5-2.5h5c1.38 0 2.5 1.12 2.5 2.5v0c0 1.38-1.12 2.5-2.5 2.5h-5C8.12 14 7 12.88 7 11.5v0zM12 9V5" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.5 14l-1.5 6h-10l-1.5-6" />
    </svg>
);

export const GameControls: React.FC<GameControlsProps> = ({ onRetry, onNewPan }) => {
  const buttonStyle = "w-full flex items-center justify-center px-4 py-2 bg-yellow-400 text-yellow-900 font-bold rounded-md border-2 border-yellow-600 hover:bg-yellow-500 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-700";

  return (
    <div className="absolute top-40 left-5 flex flex-col gap-2 w-40">
      <button onClick={onRetry} className={buttonStyle}>
        <RetryIcon />
        Retry Shot
      </button>
      <button onClick={onNewPan} className={buttonStyle}>
        <NewPanIcon />
        New Pan
      </button>
    </div>
  );
};