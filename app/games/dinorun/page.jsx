"use client";

import { Pause, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import GameOverModal from "../../../components/GameOverModal";
import GameStartModal from "../../../components/GameStartModal";
import PauseModal from "../../../components/PauseModal";

export default function DinoRunGame() {
  const router = useRouter();
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const obstaclesRef = useRef([]);

  // Game state
  const [gameState, setGameState] = useState("start");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [tokens, setTokens] = useState(0);
  const [muted, setMuted] = useState(false);
  const [gameTime, setGameTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Game objects
  const [dino, setDino] = useState({
    x: 50,
    y: window.innerHeight - 90, // Position ON the ground (groundY - height)
    width: 40,
    height: 40,
    velocityY: 0,
    isJumping: false,
    isDucking: false,
  });
  const [obstacles, setObstacles] = useState([]);
  const [groundX, setGroundX] = useState(0);
  const [canvasWidth, setCanvasWidth] = useState(window.innerWidth);
  const [canvasHeight, setCanvasHeight] = useState(window.innerHeight);

  // Pattern-based obstacle spawning
  const [spawnQueue, setSpawnQueue] = useState([]);

  // Sky animation state
  const [clouds, setClouds] = useState([]);
  const [sky, setSky] = useState({
    sunX: 100,
    sunY: 50,
    isDay: true,
    timeOfDay: 0, // 0 = sunrise, 0.5 = noon, 1 = sunset
  });

  // Initialize clouds
  const initializeClouds = useCallback(() => {
    const newClouds = [];
    for (let i = 0; i < 5; i++) {
      newClouds.push({
        x: Math.random() * canvasWidth,
        y: 20 + Math.random() * 60,
        size: 20 + Math.random() * 15,
        speed: 0.2 + Math.random() * 0.3,
        opacity: 0.3 + Math.random() * 0.4,
      });
    }
    setClouds(newClouds);
  }, [canvasWidth]);

  // Update sky animation
  const updateSky = useCallback(() => {
    const cycleDuration = 120; // 2 minutes for full day/night cycle
    const timeOfDay = (gameTime % cycleDuration) / cycleDuration;

    // Calculate sun position (arc from left to right)
    const sunX = canvasWidth * timeOfDay;
    const sunY = 30 + Math.sin(timeOfDay * Math.PI) * 40;

    // Determine if it's day or night
    const isDay = timeOfDay < 0.25 || timeOfDay > 0.75;

    setSky({
      sunX,
      sunY,
      isDay,
      timeOfDay,
    });

    // Update cloud positions
    setClouds((prev) =>
      prev.map((cloud) => ({
        ...cloud,
        x: (cloud.x + cloud.speed) % (canvasWidth + 50),
      }))
    );
  }, [gameTime, canvasWidth]);

  const generateSpawnQueue = useCallback(() => {
    const patterns = [
      // Single obstacles with various gap patterns
      [true, false, false, false, false], // Big gap
      [true, false, false], // Medium gap
      [true, false], // Small gap
      [true, false, false, false, false, false, false], // Very big gap

      // Double obstacles (stacked)
      [true, true, false, false, false], // Two obstacles close, then big gap
      [true, true, false, false], // Two obstacles close, then medium gap
      [true, true, false], // Two obstacles close, then small gap

      // Triple obstacles (stacked)
      [true, true, true, false, false, false, false], // Three obstacles, then big gap
      [true, true, true, false, false], // Three obstacles, then medium gap

      // Mixed patterns
      [true, false, true, false, false, false], // Gap, obstacle, gap, big gap
      [true, false, false, true, false, false, false], // Medium gap, obstacle, big gap
    ];
    const pattern = patterns[Math.floor(Math.random() * patterns.length)];
    setSpawnQueue(pattern);
  }, []);

  // Game settings
  const GRAVITY = 0.6;
  const JUMP_FORCE = -12;
  const BASE_GAME_SPEED = 6;

  // Load high score
  useEffect(() => {
    const savedHighScore = localStorage.getItem("dinoHighScore");
    if (savedHighScore) setHighScore(parseInt(savedHighScore));
  }, []);

  // Responsive canvas
  useEffect(() => {
    const resizeCanvas = () => {
      setCanvasWidth(window.innerWidth);
      setCanvasHeight(window.innerHeight);
      setDino((prev) => ({ ...prev, y: window.innerHeight - 90 })); // Position ON the ground
      initializeClouds(); // Reinitialize clouds on resize
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [initializeClouds]);

  // Game speed
  const getGameSpeed = () => BASE_GAME_SPEED + Math.min(gameTime / 10, 5);

  // Spawn obstacle with dynamic gap system
  const spawnObstacle = useCallback(() => {
    if (spawnQueue.length === 0) {
      generateSpawnQueue();
      return;
    }

    const next = spawnQueue[0];
    const last = obstaclesRef.current[obstaclesRef.current.length - 1];
    const speed = getGameSpeed();

    // Dynamic gap calculation based on pattern
    let gap = 0;

    if (!next) {
      // When pattern says no obstacle, calculate gap based on remaining pattern
      const remainingPattern = spawnQueue.slice(1);
      const consecutiveFalse = remainingPattern.findIndex(
        (item) => item === true
      );

      if (consecutiveFalse === -1) {
        // All remaining are false - very big gap
        gap = 300 + Math.random() * 200;
      } else if (consecutiveFalse === 0) {
        // Next one is obstacle - small gap
        gap = 80 + Math.random() * 40;
      } else if (consecutiveFalse === 1) {
        // Gap then obstacle - medium gap
        gap = 120 + Math.random() * 60;
      } else {
        // Multiple gaps then obstacle - big gap
        gap = 180 + Math.random() * 120;
      }
    } else {
      // When pattern says obstacle, use small gap for stacking
      gap = 20 + Math.random() * 30; // Very small gap for stacking
    }

    // Minimum safety check
    const minSafeGap = 60;
    gap = Math.max(gap, minSafeGap);

    if (!last || canvasWidth - last.x >= gap) {
      if (next) {
        const newObstacle = {
          x: canvasWidth,
          y: canvasHeight - 90, // Position ON the ground (groundY - height)
          width: 20,
          height: 40,
          type: "cactus",
        };
        setObstacles((prev) => {
          const updated = [...prev, newObstacle];
          obstaclesRef.current = updated;
          return updated;
        });
      }
      setSpawnQueue((prev) => prev.slice(1));
    }
  }, [spawnQueue, canvasWidth, generateSpawnQueue, gameTime]);

  // Jump
  const jump = useCallback(() => {
    const groundY = canvasHeight - 50;
    const dinoGroundY = groundY - dino.height; // Position dino ON the ground, not IN it
    if (gameState === "playing" && dino.y >= dinoGroundY) {
      setDino((prev) => ({ ...prev, velocityY: JUMP_FORCE, isJumping: true }));
    }
  }, [gameState, dino.y, canvasHeight, dino.height]);

  // Duck
  const duck = useCallback(() => {
    if (gameState === "playing") {
      setDino((prev) => ({ ...prev, isDucking: true }));
    }
  }, [gameState]);

  const stopDuck = useCallback(() => {
    setDino((prev) => ({ ...prev, isDucking: false }));
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (gameState === "start") setGameState("playing");
        else if (gameState === "playing") jump();
      } else if (e.code === "ArrowDown") {
        e.preventDefault();
        duck();
      } else if (e.code === "Escape") {
        if (gameState === "playing") setGameState("paused");
        else if (gameState === "paused") setGameState("playing");
      }
    };
    const handleKeyUp = (e) => {
      if (e.code === "ArrowDown") stopDuck();
    };
    window.addEventListener("keydown", handleKeyPress);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameState, jump, duck, stopDuck]);

  // Main game loop
  const gameLoop = useCallback(() => {
    if (gameState !== "playing") return;

    // Dino physics
    setDino((prev) => {
      const newY = prev.y + prev.velocityY;
      const newVelocityY = prev.velocityY + GRAVITY;
      const groundY = canvasHeight - 50;
      const dinoGroundY = groundY - prev.height; // Position dino ON the ground, not IN it
      const isOnGround = newY >= dinoGroundY;
      return {
        ...prev,
        y: isOnGround ? dinoGroundY : newY,
        velocityY: isOnGround ? 0 : newVelocityY,
        isJumping: !isOnGround,
      };
    });

    // Move obstacles
    const speed = getGameSpeed();
    setObstacles((prev) =>
      prev
        .map((obs) => ({ ...obs, x: obs.x - speed }))
        .filter((obs) => obs.x + obs.width > 0)
    );
    obstaclesRef.current = obstacles;

    // Spawn new obstacles
    spawnObstacle();

    // Update sky animation
    updateSky();

    // Move ground
    setGroundX((prev) => (prev - speed) % 40);

    // Update time, score, tokens
    setGameTime((prev) => prev + 0.016);
    setScore(Math.floor((gameTime + 0.016) * 6));
    setTokens(Math.floor((gameTime + 0.016) / 50));

    // Collision detection
    const dinoRect = {
      x: dino.x,
      y: dino.y,
      width: dino.width,
      height: dino.isDucking ? dino.height / 2 : dino.height,
    };
    for (let obs of obstaclesRef.current) {
      if (
        dinoRect.x < obs.x + obs.width &&
        dinoRect.x + dinoRect.width > obs.x &&
        dinoRect.y < obs.y + obs.height &&
        dinoRect.y + dinoRect.height > obs.y
      ) {
        handleGameOver();
        return;
      }
    }

    animationRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, dino, obstacles, gameTime, spawnObstacle, updateSky]);

  // Start game loop
  useEffect(() => {
    if (gameState === "playing") {
      animationRef.current = requestAnimationFrame(gameLoop);
    } else {
      cancelAnimationFrame(animationRef.current);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [gameState, gameLoop]);

  // Draw canvas
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Sky gradient based on time of day
    const { timeOfDay, isDay } = sky;
    let gradient;

    if (isDay) {
      // Day sky gradient
      if (timeOfDay < 0.1) {
        // Sunrise
        gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "#FF6B6B");
        gradient.addColorStop(0.5, "#FFE66D");
        gradient.addColorStop(1, "#87CEEB");
      } else if (timeOfDay < 0.4) {
        // Morning
        gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "#87CEEB");
        gradient.addColorStop(0.5, "#B0E0E6");
        gradient.addColorStop(1, "#F0F8FF");
      } else if (timeOfDay < 0.6) {
        // Noon
        gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "#87CEEB");
        gradient.addColorStop(1, "#F0F8FF");
      } else {
        // Afternoon
        gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "#FFB347");
        gradient.addColorStop(0.5, "#FFCCCB");
        gradient.addColorStop(1, "#FFE4E1");
      }
    } else {
      // Night sky gradient
      gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#191970");
      gradient.addColorStop(0.5, "#483D8B");
      gradient.addColorStop(1, "#2F4F4F");
    }

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw clouds
    clouds.forEach((cloud) => {
      ctx.globalAlpha = cloud.opacity;
      ctx.fillStyle = isDay ? "#FFFFFF" : "#C0C0C0";

      // Draw cloud as multiple circles
      ctx.beginPath();
      ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2);
      ctx.arc(
        cloud.x + cloud.size * 0.5,
        cloud.y,
        cloud.size * 0.8,
        0,
        Math.PI * 2
      );
      ctx.arc(
        cloud.x - cloud.size * 0.5,
        cloud.y,
        cloud.size * 0.8,
        0,
        Math.PI * 2
      );
      ctx.arc(
        cloud.x,
        cloud.y - cloud.size * 0.3,
        cloud.size * 0.6,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Draw sun/moon
    ctx.fillStyle = isDay ? "#FFD700" : "#F5F5DC";
    ctx.beginPath();
    ctx.arc(sky.sunX, sky.sunY, isDay ? 15 : 12, 0, Math.PI * 2);
    ctx.fill();

    // Add sun rays during day
    if (isDay) {
      ctx.strokeStyle = "#FFD700";
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const x1 = sky.sunX + Math.cos(angle) * 20;
        const y1 = sky.sunY + Math.sin(angle) * 20;
        const x2 = sky.sunX + Math.cos(angle) * 30;
        const y2 = sky.sunY + Math.sin(angle) * 30;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    // Ground with day/night color variation
    const groundY = canvas.height - 50;
    const groundColor = isDay ? "#8B4513" : "#654321";
    ctx.fillStyle = groundColor;
    ctx.fillRect(0, groundY, canvas.width, 50);
    ctx.strokeStyle = isDay ? "#5C3317" : "#4A2C17";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, groundY, canvas.width, 50);

    // Dino with day/night color variation
    const dinoColor = isDay ? "#535353" : "#404040";
    ctx.fillStyle = dinoColor;
    if (dino.isDucking)
      ctx.fillRect(dino.x, dino.y + 20, dino.width, dino.height / 2);
    else ctx.fillRect(dino.x, dino.y, dino.width, dino.height);

    // Obstacles with day/night color variation
    obstacles.forEach((obs) => {
      ctx.fillStyle = dinoColor;
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
    });

    // Score & tokens with day/night color variation
    const textColor = isDay ? "#535353" : "#FFFFFF";
    ctx.fillStyle = textColor;
    ctx.font = "14px monospace";
    ctx.fillText(`HI ${highScore.toString().padStart(5, "0")}`, 20, 20);
    ctx.fillText(score.toString().padStart(5, "0"), 20, 40);
    ctx.fillText(`Tokens: ${tokens}`, 20, 60);

    if (gameState === "start")
      ctx.fillText("Press SPACE to start", canvas.width / 2 - 60, 150);
  }, [dino, obstacles, score, highScore, tokens, gameState, sky, clouds]);

  useEffect(() => draw(), [draw]);

  // Game over
  const handleGameOver = () => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("dinoHighScore", score.toString());
    }
    setGameState("gameOver");
  };

  const handlePlayAgain = () => {
    setScore(0);
    setTokens(0);
    setGameTime(0);
    setDino({
      x: 50,
      y: canvasHeight - 90, // Position ON the ground (groundY - height)
      width: 40,
      height: 40,
      velocityY: 0,
      isJumping: false,
      isDucking: false,
    });
    setObstacles([]);
    obstaclesRef.current = [];
    setGroundX(0);
    setSpawnQueue([]);
    // Reset sky animation
    setSky({
      sunX: 100,
      sunY: 50,
      isDay: true,
      timeOfDay: 0,
    });
    initializeClouds();
    setGameState("start");
  };

  const handleBackToMenu = () => router.push("/games");
  const toggleMute = () => setMuted(!muted);

  // Fullscreen functionality
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error("Error toggling fullscreen:", error);
    }
  };

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  return (
    <div
      className={`${
        isFullscreen
          ? "fixed inset-0 z-50"
          : "min-h-screen bg-white flex flex-col items-center justify-center p-4"
      }`}
    >
      <div className={`${isFullscreen ? "w-full h-full" : "relative w-full"}`}>
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          className={`${
            isFullscreen
              ? "w-full h-full"
              : "w-full h-auto border-2 border-gray-300"
          } bg-white`}
          onClick={jump}
        />
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          {/* Fullscreen toggle button */}
          <button
            onClick={toggleFullscreen}
            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? (
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M15 9v-4.5M15 9h4.5M15 9l5.25-5.25M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 15v4.5M15 15h4.5m0 0l5.25 5.25"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            )}
          </button>

          {gameState === "playing" && (
            <button
              onClick={() => setGameState("paused")}
              className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              <Pause className="w-4 h-4 text-gray-600" />
            </button>
          )}
          {gameState === "paused" && (
            <button
              onClick={() => setGameState("playing")}
              className="p-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              <Play className="w-4 h-4 text-gray-600" />
            </button>
          )}
        </div>
      </div>

      {gameState === "start" && (
        <GameStartModal
          lastHighscore={highScore}
          onStart={() => setGameState("playing")}
        />
      )}
      {gameState === "paused" && (
        <PauseModal
          onResume={() => setGameState("playing")}
          onQuit={handleBackToMenu}
          muted={muted}
          toggleMute={toggleMute}
        />
      )}
      {gameState === "gameOver" && (
        <GameOverModal
          score={score}
          highscore={highScore}
          tokens={tokens}
          onBackToMenu={handleBackToMenu}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </div>
  );
}
