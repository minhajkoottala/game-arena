// components/GameStartModal.jsx
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function GameStartModal({ lastHighscore = 0, onStart }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-gradient-to-br from-gray-900 to-slate-800 text-white rounded-2xl p-6 shadow-xl"
      >
        <h2 className="text-2xl font-bold mb-2">🦖 Dino Run</h2>
        <p className="text-sm text-slate-300 mb-3">
          Last highscore: <strong>{lastHighscore}</strong>
        </p>

        <div className="text-sm text-slate-300 mb-4">
          <ul className="list-disc ml-5 space-y-1">
            <li>Tap / Space to jump. Touch canvas to jump on mobile.</li>
            <li>Each 50 score = 1 token in Game Arena.</li>
            <li>Game speeds up gradually — stay focused.</li>
          </ul>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onStart}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
          >
            Start Game
          </button>
        </div>
      </motion.div>
    </div>
  );
}
