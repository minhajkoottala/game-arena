// components/GameOverModal.jsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, RotateCcw } from "lucide-react";

export default function GameOverModal({ score = 0, highscore = 0, tokens = 0, onBackToMenu, onPlayAgain }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-lg text-center"
      >
        <Trophy className="mx-auto text-yellow-400 mb-2" />
        <h2 className="text-2xl font-bold mb-1">Game Over</h2>
        <p className="text-sm text-slate-600 mb-3">Score: <strong>{score}</strong></p>
        <p className="text-sm text-slate-600 mb-3">Highscore: <strong>{highscore}</strong></p>
        <p className="mb-4">Tokens earned: <strong>{tokens}</strong></p>

        <div className="flex justify-end gap-3">
          <button onClick={onBackToMenu} className="px-3 py-2 rounded-lg bg-gray-100">
            Back to Games
          </button>
          <button onClick={onPlayAgain} className="px-3 py-2 rounded-lg bg-emerald-600 text-white flex items-center gap-2">
            <RotateCcw />
            Play Again
          </button>
        </div>
      </motion.div>
    </div>
  );
}
