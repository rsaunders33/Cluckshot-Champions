
import React, { useEffect, useState } from 'react';

interface ScoreboardProps {
  score: number;
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ score }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (score > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 300); // Animation duration
      return () => clearTimeout(timer);
    }
  }, [score]);

  const animationClass = animate ? 'animate-score-bump' : '';
  const style = { animation: animate ? 'score-bump 0.3s ease-out' : 'none' };


  return (
    <div className="absolute top-5 left-5 bg-yellow-300/80 p-4 rounded-lg shadow-lg border-4 border-yellow-500 text-center">
      <h2 className="text-xl font-bold text-yellow-900 uppercase">Score</h2>
      <p 
        key={score}
        className="text-4xl font-bold text-white"
        style={{ textShadow: '2px 2px 0px #b45309', ...style }}
      >
        {score}
      </p>
    </div>
  );
};