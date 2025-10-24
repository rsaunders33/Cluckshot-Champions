import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameArea } from './components/GameArea';
import { Chicken } from './components/Chicken';
import { Pan } from './components/Pan';
import { Egg } from './components/Egg';
import { EggTrail } from './components/EggTrail';
import { Trajectory } from './components/Trajectory';
import { Scoreboard } from './components/Scoreboard';
import { ControlsGuide } from './components/ControlsGuide';
import { GameControls } from './components/GameControls';
import { GameState, EggState, Vector2D } from './types';
import { 
  GRAVITY, MIN_ANGLE, MAX_ANGLE, 
  MIN_POWER, MAX_POWER, TRAJECTORY_POINTS, 
  POWER_MOUSE_SENSITIVITY, ANGLE_MOUSE_SENSITIVITY
} from './constants';
import { audioService } from './services/audioService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Ready);
  const [score, setScore] = useState<number>(0);
  const [angle, setAngle] = useState<number>(45);
  const [power, setPower] = useState<number>(50);
  const [panPosition, setPanPosition] = useState<Vector2D>({ x: 0, y: 0 });
  const [chickenPosition, setChickenPosition] = useState<Vector2D>({ x: 80, y: 400 });
  const [eggState, setEggState] = useState<EggState | null>(null);
  const [eggTrail, setEggTrail] = useState<Vector2D[]>([]);
  
  const [isAiming, setIsAiming] = useState<boolean>(false);
  const startDragPos = useRef<Vector2D | null>(null);
  const startAimValues = useRef<{ angle: number; power: number } | null>(null);

  const gameAreaRef = useRef<HTMLDivElement>(null);

  const setNewPanPosition = useCallback((currentChickenPos: Vector2D) => {
    if (!gameAreaRef.current) return;

    const { width, height } = gameAreaRef.current.getBoundingClientRect();
    const groundY = height * 0.85;
    const panHeight = 50;
    const panOnGroundY = groundY - panHeight / 2 - 10; 

    const calculateLandingX = (p: number, a: number): number => {
      const angleRad = a * (Math.PI / 180);
      let pos = { ...currentChickenPos };
      let vel = {
        x: p * Math.cos(angleRad),
        y: -p * Math.sin(angleRad),
      };
      while (pos.y < groundY && pos.x < width * 2) {
        const timeStep = 0.1;
        pos.x += vel.x * timeStep;
        pos.y += vel.y * timeStep;
        vel.y += GRAVITY * timeStep;
      }
      return pos.x;
    };

    const maxReachableX = calculateLandingX(MAX_POWER, 45);
    const minReachableX = calculateLandingX(MIN_POWER, MAX_ANGLE);

    const minSpawnX = width * 0.3; 
    const maxSpawnX = width - 100; 

    const finalMinX = Math.max(minReachableX, minSpawnX);
    const finalMaxX = Math.min(maxReachableX, maxSpawnX);

    if (finalMinX >= finalMaxX) {
      console.error("Could not find a valid, reachable position for the pan.");
      setPanPosition({ x: width * 0.7, y: panOnGroundY });
      return;
    }

    const randomX = finalMinX + Math.random() * (finalMaxX - finalMinX);
    setPanPosition({ x: randomX, y: panOnGroundY });
  }, []);

  const setupGame = useCallback(() => {
    if (gameAreaRef.current) {
      const { height } = gameAreaRef.current.getBoundingClientRect();
      const groundTop = height * 0.8;
      const chickenY = groundTop - 48;
      const newChickenPos = { x: 80, y: chickenY };
      setChickenPosition(newChickenPos);
      setNewPanPosition(newChickenPos);
    }
  }, [setNewPanPosition]);

  useEffect(() => {
    if (gameAreaRef.current) {
      setupGame();
    }
    window.addEventListener('resize', setupGame);
    return () => window.removeEventListener('resize', setupGame);
  }, [setupGame, gameAreaRef.current]);

  const resetForNewRound = useCallback(() => {
    setEggState(null);
    setEggTrail([]);
    setGameState(GameState.Ready);
    setNewPanPosition(chickenPosition);
  }, [setNewPanPosition, chickenPosition]);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState === GameState.Ready) {
      audioService.init();
      setIsAiming(true);
      setGameState(GameState.Aiming);
      startDragPos.current = { x: e.clientX, y: e.clientY };
      startAimValues.current = { angle, power };
    }
  }, [gameState, angle, power]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (isAiming && startDragPos.current && startAimValues.current) {
      const dx = e.clientX - startDragPos.current.x;
      const dy = e.clientY - startDragPos.current.y;
      
      const newPower = startAimValues.current.power + dx * POWER_MOUSE_SENSITIVITY;
      const newAngle = startAimValues.current.angle - dy * ANGLE_MOUSE_SENSITIVITY;

      setPower(Math.max(MIN_POWER, Math.min(MAX_POWER, newPower)));
      setAngle(Math.max(MIN_ANGLE, Math.min(MAX_ANGLE, newAngle)));
    }
  }, [isAiming]);

  const handleMouseUp = useCallback(() => {
    if (isAiming) {
      setIsAiming(false);
      startDragPos.current = null;
      startAimValues.current = null;
      setGameState(GameState.InFlight);
      audioService.playLaunchSound();

      const angleRad = angle * (Math.PI / 180);
      setEggState({
        position: { ...chickenPosition },
        velocity: {
          x: power * Math.cos(angleRad),
          y: -power * Math.sin(angleRad),
        },
        status: 'in-flight'
      });
    }
  }, [isAiming, angle, power, chickenPosition]);

  const calculateTrajectory = (): Vector2D[] => {
    const points: Vector2D[] = [];
    const angleRad = angle * (Math.PI / 180);
    const initialVelocity = {
      x: power * Math.cos(angleRad),
      y: -power * Math.sin(angleRad),
    };
    
    let pos = { ...chickenPosition };
    let vel = { ...initialVelocity };

    for (let t = 0; t < TRAJECTORY_POINTS; t += 1) {
      if (vel.y > 0) {
        break;
      }
      const timeStep = 0.1;
      pos.x += vel.x * timeStep;
      pos.y += vel.y * timeStep;
      vel.y += GRAVITY * timeStep;
      if (t % 2 === 0) {
        points.push({ ...pos });
      }
    }
    return points;
  };

  const handleRetryShot = () => {
    if (gameState === GameState.InFlight) return;
    setEggState(null);
    setEggTrail([]);
    setGameState(GameState.Ready);
  };
  
  const handleNewPan = () => {
    if (gameState === GameState.InFlight) return;
    setNewPanPosition(chickenPosition);
    setEggState(null);
    setEggTrail([]);
    setGameState(GameState.Ready);
  };
  
  useEffect(() => {
    let animationFrameId: number;

    const gameLoop = () => {
      if (gameState === GameState.InFlight && eggState && eggState.status === 'in-flight' && gameAreaRef.current) {
        setEggState(prev => {
          if (!prev || prev.status !== 'in-flight') return prev;

          const timeStep = 0.1;
          const newPos = {
            x: prev.position.x + prev.velocity.x * timeStep,
            y: prev.position.y + prev.velocity.y * timeStep,
          };
          const newVel = {
            x: prev.velocity.x,
            y: prev.velocity.y + GRAVITY * timeStep,
          };

          setEggTrail(trail => [...trail, newPos].slice(-15)); // Keep last 15 points

          const { height } = gameAreaRef.current!.getBoundingClientRect();
          const groundY = height * 0.85;

          const panWidth = 100;
          const panHeight = 50;
          const panTopEdge = panPosition.y + panHeight * 0.2;
          const panBottomEdge = panPosition.y + panHeight * 0.5;

          if (newPos.x > panPosition.x && newPos.x < panPosition.x + panWidth &&
              newPos.y > panTopEdge && newPos.y < panBottomEdge) {
            setGameState(GameState.Result);
            setScore(s => s + 1);
            audioService.playSizzleSound();
            setTimeout(resetForNewRound, 2000);
            return { ...prev, position: {x: panPosition.x + 40, y: panPosition.y + 10}, status: 'fried' };
          }
          
          if (newPos.y > groundY) {
            setGameState(GameState.Result);
            audioService.playSplatSound();
            setTimeout(resetForNewRound, 2000);
            return { ...prev, position: { ...newPos, y: groundY }, status: 'splattered' };
          }

          return { position: newPos, velocity: newVel, status: 'in-flight' };
        });
      }
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    if (gameState === GameState.InFlight) {
      animationFrameId = requestAnimationFrame(gameLoop);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameState, eggState, panPosition, resetForNewRound]);

  const trajectoryPoints = (gameState === GameState.Aiming || gameState === GameState.Ready) ? calculateTrajectory() : [];

  return (
    <div className="w-screen h-screen bg-cyan-400 overflow-hidden font-sans select-none">
      <GameArea 
        ref={gameAreaRef} 
        onMouseDown={handleMouseDown} 
        onMouseMove={handleMouseMove} 
        onMouseUp={handleMouseUp} 
        onMouseLeave={handleMouseUp}
      >
        <Chicken angle={angle} position={chickenPosition} />
        <Pan position={panPosition} isCooking={eggState?.status === 'fried'} key={panPosition.x} />
        {eggState && <Egg state={eggState} />}
        <EggTrail points={eggTrail} />
        <Trajectory points={trajectoryPoints} />
      </GameArea>
      <Scoreboard score={score} />
      <GameControls onRetry={handleRetryShot} onNewPan={handleNewPan} />
      <ControlsGuide angle={angle} power={power} />
    </div>
  );
};

export default App;