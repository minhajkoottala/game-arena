"use client"

import { Home, RotateCcw } from "lucide-react"
import { motion } from "framer-motion"

export default function DinoGameOverModal({ 
  score, 
  highScore, 
  tokensEarned, 
  totalTokens, 
  onPlayAgain, 
  onBackToDashboard 
}) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Game Over!</h2>
          
          {/* Scores */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-xs text-gray-500 uppercase mb-1">Score</p>
              <p className="text-3xl font-bold text-gray-800">{score}</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-xs text-gray-500 uppercase mb-1">High Score</p>
              <p className="text-3xl font-bold text-gray-800">{highScore}</p>
            </div>
          </div>

          {/* Tokens */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-4">
            <div className="flex justify-between items-center">
              <div className="text-left">
                <p className="text-xs text-gray-600 uppercase mb-1">Tokens Earned</p>
                <p className="text-2xl font-bold text-yellow-600">+{tokensEarned}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600 uppercase mb-1">Total Tokens</p>
                <p className="text-2xl font-bold text-gray-800">{totalTokens}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ad Space */}
        <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-2xl p-6 mb-6 text-center">
          <p className="text-gray-400 text-sm">Advertisement Space</p>
          <p className="text-gray-300 text-xs mt-1">300x250</p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onBackToDashboard}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={onPlayAgain}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
        </div>
      </motion.div>
    </div>
  )
}
