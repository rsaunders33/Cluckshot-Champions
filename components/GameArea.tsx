import React, { forwardRef, ReactNode, MouseEvent } from 'react';

interface GameAreaProps {
  children: ReactNode;
  onMouseDown: (e: MouseEvent<HTMLDivElement>) => void;
  onMouseMove: (e: MouseEvent<HTMLDivElement>) => void;
  onMouseUp: (e: MouseEvent<HTMLDivElement>) => void;
  onMouseLeave: (e: MouseEvent<HTMLDivElement>) => void;
}

const Cloud: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute w-48 h-24" style={style}>
    <div className="absolute w-24 h-24 bg-white/80 rounded-full bottom-0 left-10"></div>
    <div className="absolute w-20 h-20 bg-white/80 rounded-full bottom-0 left-0"></div>
    <div className="absolute w-28 h-28 bg-white/80 rounded-full bottom-0 right-0"></div>
    <div className="absolute w-16 h-16 bg-white/80 rounded-full top-0 left-16"></div>
  </div>
);

const GrassTuft: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
    <div className="absolute w-8 h-4 bottom-0 overflow-hidden" style={style}>
        <div className="w-full h-full bg-green-700 rounded-t-full"></div>
    </div>
);

const Bush: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
    <div className="absolute w-24 h-12" style={style}>
        <div className="absolute w-12 h-12 bg-green-700 rounded-full bottom-0 left-0 shadow-inner"></div>
        <div className="absolute w-16 h-16 bg-green-800 rounded-full bottom-0 left-1/2 -translate-x-1/2 shadow-inner"></div>
        <div className="absolute w-12 h-12 bg-green-700 rounded-full bottom-0 right-0 shadow-inner"></div>
    </div>
);

const Tree: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
    <div className="absolute" style={style}>
        {/* Trunk */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-48 bg-yellow-900 rounded-t-md"></div>
        {/* Leaves */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-48 h-48">
            <div className="absolute w-32 h-32 bg-green-600 rounded-full top-0 left-0 shadow-lg"></div>
            <div className="absolute w-32 h-32 bg-green-700 rounded-full top-8 right-0 shadow-lg"></div>
            <div className="absolute w-32 h-32 bg-green-600 rounded-full bottom-0 left-1/2 -translate-x-1/2 shadow-lg"></div>
        </div>
    </div>
);


export const GameArea = forwardRef<HTMLDivElement, GameAreaProps>(
  ({ children, onMouseDown, onMouseMove, onMouseUp, onMouseLeave }, ref) => {
    return (
      <div 
        ref={ref}
        className="relative w-full h-full cursor-crosshair bg-gradient-to-b from-sky-400 to-sky-600"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
      >
        {/* Background elements */}
        <div className="absolute top-[10%] left-[10%] w-24 h-24 bg-yellow-300 rounded-full"></div>
        {/* More and better clouds */}
        <Cloud style={{ top: '15%', animation: 'move-clouds 50s linear infinite', opacity: 0.7, transform: 'scale(1.2)', animationDelay: '-10s' }} />
        <Cloud style={{ top: '25%', animation: 'move-clouds 30s linear infinite', transform: 'scale(0.8)', opacity: 0.9, animationDelay: '-5s' }} />
        <Cloud style={{ top: '35%', animation: 'move-clouds 60s linear infinite', transform: 'scale(1)', opacity: 0.6, animationDelay: '-25s' }} />
        <Cloud style={{ top: '10%', animation: 'move-clouds 25s linear infinite', transform: 'scale(0.6)', opacity: 1, animationDelay: '0s' }} />
        <Cloud style={{ top: '40%', animation: 'move-clouds 75s linear infinite', transform: 'scale(1.5)', opacity: 0.5, animationDelay: '-40s' }} />


        <div className="absolute bottom-0 left-0 w-full h-[20%] bg-green-600"></div>
        <div className="absolute bottom-[20%] left-0 w-full h-2 bg-green-800"></div>
        <div className="absolute bottom-0 left-0 w-full h-[25%] bg-green-500 opacity-50"></div>
        
        {/* New scenery */}
        <Tree style={{ bottom: '20%', right: '10%', transform: 'scale(0.8)', filter: 'drop-shadow(5px 0px 10px rgba(0,0,0,0.2))' }} />
        <Bush style={{ bottom: '20%', left: '25%', transform: 'scale(0.7)' }} />
        <Bush style={{ bottom: '20%', right: '30%', transform: 'scale(0.9)' }} />
        <Bush style={{ bottom: '20%', right: '25%', transform: 'scale(0.6)' }} />

        <GrassTuft style={{ left: '30%', bottom: '20%' }} />
        <GrassTuft style={{ left: '50%', bottom: '20%', transform: 'scale(0.8)' }} />
        <GrassTuft style={{ left: '75%', bottom: '20%' }} />
        
        {/* Barn */}
        <div className="absolute bottom-[20%] left-[5%] w-48 h-48 bg-red-800 shadow-lg" style={{filter: 'drop-shadow(5px -5px 10px rgba(0,0,0,0.3))'}}>
           <div className="absolute w-full h-full border-r-4 border-black/20"></div>
           <div className="absolute w-full h-2 bg-black/20 top-1/2"></div>
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 
            border-l-[110px] border-l-transparent
            border-b-[60px] border-b-red-900
            border-r-[110px] border-r-transparent
            -translate-y-full"
          ></div>
        </div>

        {children}
      </div>
    );
  }
);