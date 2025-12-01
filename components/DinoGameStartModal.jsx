"use client"

import { Play, X } from "lucide-react"
import { motion } from "framer-motion"

export default function DinoGameStartModal({ highScore, totalTokens, onStart, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dino Runner</h1>
          <div className="flex justify-center gap-6 text-sm text-gray-600">
            <div>
              <span className="font-semibold">High Score:</span> {highScore}
            </div>
            <div>
              <span className="font-semibold">Tokens:</span> {totalTokens}
            </div>
          </div>
        </div>

        {/* Rules */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <h3 className="font-bold text-gray-800 mb-3">How to Play</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-lg">🦖</span>
              <span>Press <kbd className="px-2 py-1 bg-white rounded text-xs font-mono">SPACE</kbd> or tap to jump</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">🌵</span>
              <span>Avoid the cactuses by jumping over them</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">⏸️</span>
              <span>Press <kbd className="px-2 py-1 bg-white rounded text-xs font-mono">ESC</kbd> to pause</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">🪙</span>
              <span><strong>Earn 1 token for every 50 points!</strong></span>
            </li>
          </ul>
        </div>

        {/* Reward Info */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-4 mb-6">
          <p className="text-center text-sm text-gray-700">
            💰 <strong>Token Rewards:</strong> Finish the game to earn tokens!
          </p>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <Play className="w-5 h-5" />
          Start Game
        </button>
      </motion.div>
    </div>
  )
}
