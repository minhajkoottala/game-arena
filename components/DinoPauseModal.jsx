"use client"

import { Play, Volume2, VolumeX, X } from "lucide-react"
import { motion } from "framer-motion"

export default function DinoPauseModal({ score, isMuted, onResume, onToggleMute, onQuit }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative w-full max-w-sm bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Game Paused</h2>
          <p className="text-gray-600">Score: <span className="font-bold text-gray-800">{score}</span></p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {/* Resume */}
          <button
            onClick={onResume}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5" />
            Resume Game
          </button>

          {/* Mute Toggle */}
          <button
            onClick={onToggleMute}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            {isMuted ? "Unmute Music" : "Mute Music"}
          </button>

          {/* Quit */}
          <button
            onClick={onQuit}
            className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-600 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <X className="w-5 h-5" />
            Quit Game
          </button>
        </div>

        <p className="text-center text-xs text-gray-500 mt-4">
          Press <kbd className="px-2 py-1 bg-gray-100 rounded text-xs font-mono">ESC</kbd> to resume
        </p>
      </motion.div>
    </div>
  )
}
