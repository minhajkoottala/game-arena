"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import DinoGameStartModal from "../../../components/DinoGameStartModal"
import DinoPauseModal from "../../../components/DinoPauseModal"
import DinoGameOverModal from "../../../components/DinoGameOverModal"
import { toast } from "react-hot-toast"

export default function DinoRunGame() {
  const router = useRouter()
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  
  // Game state
  const [gameState, setGameState] = useState("start") // "start", "playing", "paused", "gameOver"
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [totalTokens, setTotalTokens] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [quittedGame, setQuittedGame] = useState(false)

  // Game constants
  const GRAVITY = 0.6
  const JUMP_VELOCITY = -16.5 // Increased jump height
  const GROUND_HEIGHT = 150
  const GAME_SPEED = 8
  
  // Game objects
  const dinoRef = useRef({
    x: 50,
    y: 0,
    width: 44,
    height: 47,
    velocityY: 0,
    isJumping: false
  })
  
  const obstaclesRef = useRef([])
  const scoreRef = useRef(0)
  const frameCountRef = useRef(0)

  // Fetch user tokens and high score
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await fetch("/api/auth/me")
        if (res.ok) {
          const data = await res.json()
          setTotalTokens(data.user.tokens || 0)
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
      }
      
      const saved = localStorage.getItem("dinoHighScore")
      if (saved) setHighScore(parseInt(saved))
    }
    fetchUserData()
  }, [])

  // Save tokens to database
  const saveTokens = async (tokensEarned) => {
    if (tokensEarned <= 0) return
    
    try {
      const res = await fetch("/api/games/add-tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tokens: tokensEarned })
      })
      
      if (res.ok) {
        const data = await res.json()
        setTotalTokens(data.newTotal)
        toast.success(`+${tokensEarned} tokens earned!`)
      }
    } catch (error) {
      console.error("Error saving tokens:", error)
    }
  }

  // Jump function
  const jump = useCallback(() => {
    if (gameState === "playing" && !dinoRef.current.isJumping) {
      dinoRef.current.velocityY = JUMP_VELOCITY
      dinoRef.current.isJumping = true
    }
  }, [gameState])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault()
        if (gameState === "playing") {
          jump()
        }
      } else if (e.code === "Escape") {
        e.preventDefault()
        if (gameState === "playing") {
          setGameState("paused")
        } else if (gameState === "paused") {
          setGameState("playing")
        }
      }
    }
    
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [gameState, jump])

  // Touch controls
  const handleTouch = () => {
    if (gameState === "playing") {
      jump()
    }
  }

  // Start game
  const startGame = () => {
    setQuittedGame(false)
    setGameState("playing")
  }

  // Resume game
  const resumeGame = () => {
    setGameState("playing")
  }

  // Quit game
  const quitGame = () => {
    setQuittedGame(true)
    gameOver()
  }

  // Spawn obstacle
  const spawnObstacle = useCallback((canvas) => {
    const lastObstacle = obstaclesRef.current[obstaclesRef.current.length - 1]
    
    // Allow grouping: 20% chance for 2-3 cactuses close together
    const shouldGroup = Math.random() < 0.2
    let minGap
    
    if (shouldGroup && lastObstacle) {
      // Small gap for grouping (40-80px)
      minGap = 40 + Math.random() * 40
    } else {
      // Normal gap (400-700px)
      minGap = 400 + Math.random() * 300
    }
    
    if (!lastObstacle || canvas.width - lastObstacle.x > minGap) {
      const height = 40 + Math.floor(Math.random() * 3) * 20 // 40, 60, or 80px
      obstaclesRef.current.push({
        x: canvas.width,
        y: canvas.height - GROUND_HEIGHT - height,
        width: 20,
        height: height
      })
    }
  }, [])

  // Check collision
  const checkCollision = () => {
    const dino = dinoRef.current
    
    for (let obs of obstaclesRef.current) {
      if (
        dino.x < obs.x + obs.width &&
        dino.x + dino.width > obs.x &&
        dino.y + dino.height > obs.y
      ) {
        return true
      }
    }
    return false
  }

  // Game over
  const gameOver = () => {
    setGameState("gameOver")
    const finalScore = scoreRef.current
    
    if (finalScore > highScore) {
      setHighScore(finalScore)
      localStorage.setItem("dinoHighScore", finalScore.toString())
    }
    
    // Award tokens only if didn't quit
    if (!quittedGame) {
      const tokensEarned = Math.floor(finalScore / 50)
      if (tokensEarned > 0) {
        saveTokens(tokensEarned)
      }
    }
  }

  // Play again
  const playAgain = () => {
    dinoRef.current = {
      x: 50,
      y: 0,
      width: 44,
      height: 47,
      velocityY: 0,
      isJumping: false
    }
    obstaclesRef.current = []
    scoreRef.current = 0
    frameCountRef.current = 0
    setScore(0)
    setQuittedGame(false)
    setGameState("start")
  }

  // Game loop
  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext("2d")
    const dino = dinoRef.current
    const groundY = canvas.height - GROUND_HEIGHT

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw sky (white background like Chrome)
    ctx.fillStyle = "#f7f7f7"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw ground
    ctx.fillStyle = "#535353"
    ctx.fillRect(0, groundY, canvas.width, 2)

    if (gameState === "playing") {
      // Update dino physics
      dino.velocityY += GRAVITY
      dino.y += dino.velocityY
      
      const maxY = groundY - dino.height
      if (dino.y >= maxY) {
        dino.y = maxY
        dino.velocityY = 0
        dino.isJumping = false
      }

      // Spawn obstacles randomly
      frameCountRef.current++
      if (frameCountRef.current % 90 === 0 || Math.random() < 0.01) {
        spawnObstacle(canvas)
      }

      // Update obstacles
      obstaclesRef.current = obstaclesRef.current
        .map(obs => ({ ...obs, x: obs.x - GAME_SPEED }))
        .filter(obs => obs.x + obs.width > 0)

      // Update score
      scoreRef.current = Math.floor(frameCountRef.current / 10)
      setScore(scoreRef.current)

      // Check collision
      if (checkCollision()) {
        gameOver()
      }
    }

    // Draw dino (Chrome style - simple T-Rex shape)
    ctx.fillStyle = "#535353"
    
    // Body
    ctx.fillRect(dino.x + 6, dino.y + 20, 20, 20)
    
    // Head
    ctx.fillRect(dino.x + 26, dino.y + 14, 18, 18)
    
    // Eye
    ctx.fillStyle = "#fff"
    ctx.fillRect(dino.x + 38, dino.y + 18, 3, 3)
    ctx.fillStyle = "#535353"
    
    // Legs
    if (!dino.isJumping) {
      const legOffset = Math.floor(frameCountRef.current / 6) % 2 === 0 ? 0 : 4
      ctx.fillRect(dino.x + 10, dino.y + 40, 5, 7)
      ctx.fillRect(dino.x + 16 + legOffset, dino.y + 40, 5, 7)
    } else {
      ctx.fillRect(dino.x + 10, dino.y + 40, 5, 7)
      ctx.fillRect(dino.x + 16, dino.y + 40, 5, 7)
    }
    
    // Arms
    ctx.fillRect(dino.x + 4, dino.y + 24, 5, 8)
    
    // Tail
    ctx.fillRect(dino.x, dino.y + 22, 7, 6)

    // Draw obstacles (cactus style)
    ctx.fillStyle = "#535353"
    obstaclesRef.current.forEach(obs => {
      // Main stem
      ctx.fillRect(obs.x + 5, obs.y, 10, obs.height)
      
      // Arms
      ctx.fillRect(obs.x, obs.y + 10, 5, 15)
      ctx.fillRect(obs.x + 15, obs.y + 15, 5, 10)
    })

    // Draw score
    ctx.fillStyle = "#535353"
    ctx.font = "16px monospace"
    ctx.textAlign = "right"
    ctx.fillText(`HI ${highScore.toString().padStart(5, "0")}  ${score.toString().padStart(5, "0")}`, canvas.width - 20, 30)

    animationRef.current = requestAnimationFrame(gameLoop)
  }, [gameState, score, highScore, spawnObstacle])

  // Start game loop
  useEffect(() => {
    animationRef.current = requestAnimationFrame(gameLoop)
    return () => cancelAnimationFrame(animationRef.current)
  }, [gameLoop])

  // Resize canvas
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current
      if (canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const tokensEarned = quittedGame ? 0 : Math.floor(score / 50)

  return (
    <div className="fixed inset-0 bg-white overflow-hidden">
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        onClick={handleTouch}
        className="w-full h-full cursor-pointer"
      />

      {/* Modals */}
      {gameState === "start" && (
        <DinoGameStartModal
          highScore={highScore}
          totalTokens={totalTokens}
          onStart={startGame}
          onClose={() => router.push("/dashboard")}
        />
      )}

      {gameState === "paused" && (
        <DinoPauseModal
          score={score}
          isMuted={isMuted}
          onResume={resumeGame}
          onToggleMute={() => setIsMuted(!isMuted)}
          onQuit={quitGame}
        />
      )}

      {gameState === "gameOver" && (
        <DinoGameOverModal
          score={score}
          highScore={highScore}
          tokensEarned={tokensEarned}
          totalTokens={totalTokens}
          onPlayAgain={playAgain}
          onBackToDashboard={() => router.push("/dashboard")}
        />
      )}
    </div>
  )
}
