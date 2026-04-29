import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;

type Point = { x: number; y: number };

const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food doesn't spawn on the snake
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys and space
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) return;

      const { x, y } = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        };

        // Check Wall Collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check Self Collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check Food Collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            setHighScore(Math.max(highScore, newScore));
            return newScore;
          });
          generateFood(newSnake);
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [direction, food, gameOver, score, isPaused, generateFood, highScore]);

  return (
    <div className="flex flex-col items-center justify-center p-6 border-2 border-neon-cyan rounded-xl bg-gray-900/50 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,255,0.2)]">
      <div className="flex justify-between w-full max-w-[400px] mb-4 text-neon-cyan font-mono text-sm uppercase tracking-widest">
        <span>Score: {score}</span>
        <span>High Score: {highScore}</span>
      </div>

      <div 
        className="relative bg-gray-950 border border-gray-800 shadow-inner overflow-hidden"
        style={{
          width: 400,
          height: 400,
        }}
      >
        {/* Draw Grid Background Lines (Optional visual flair) */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{
               backgroundImage: 'linear-gradient(#0ff 1px, transparent 1px), linear-gradient(90deg, #0ff 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }}>
        </div>

        {/* Draw Food */}
        <div
          className="absolute bg-neon-pink rounded-full w-full h-full shadow-[0_0_10px_#f0f]"
          style={{
            width: 20,
            height: 20,
            left: food.x * (400 / GRID_SIZE),
            top: food.y * (400 / GRID_SIZE),
          }}
        />

        {/* Draw Snake */}
        {snake.map((segment, index) => (
          <div
            key={index}
            className={`absolute ${index === 0 ? 'bg-white shadow-[0_0_10px_#fff] z-10' : 'bg-neon-cyan opacity-80'} rounded-sm`}
            style={{
              width: 20,
              height: 20,
              left: segment.x * (400 / GRID_SIZE),
              top: segment.y * (400 / GRID_SIZE),
            }}
          />
        ))}

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20">
            <h2 className="text-3xl font-bold text-neon-pink mb-4 animate-pulse uppercase tracking-widest font-mono">Game Over</h2>
            <button
              onClick={resetGame}
              className="px-6 py-2 border-2 border-neon-cyan text-neon-cyan rounded hover:bg-neon-cyan hover:text-black transition-colors font-mono tracking-widest uppercase transition-all duration-300 shadow-[0_0_10px_rgba(0,255,255,0.5)] hover:shadow-[0_0_20px_rgba(0,255,255,0.8)]"
            >
              Restart
            </button>
          </div>
        )}
        
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
            <h2 className="text-2xl font-bold text-neon-cyan animate-pulse uppercase tracking-widest font-mono">Paused</h2>
          </div>
        )}
      </div>

      <div className="mt-6 text-gray-500 font-mono text-xs text-center uppercase tracking-wider">
        Use WASD or Arrows to move. Space to pause.
      </div>
    </div>
  );
}
