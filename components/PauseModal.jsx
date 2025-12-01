// components/PauseModal.jsx
"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PauseModal({ onResume, onQuit, muted, toggleMute }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-lg text-center"
      >
        <h3 className="text-xl font-semibold mb-2">⏸ Paused</h3>
        <p className="text-sm text-slate-600 mb-4">Take a breather — resume when ready.</p>

        <div className="flex flex-col gap-3">
          <button onClick={onResume} className="px-4 py-2 rounded-lg bg-emerald-500 text-white">
            Resume
          </button>

          <button onClick={toggleMute} className="px-4 py-2 rounded-lg bg-gray-100">
            {muted ? "Enable Music" : "Disable Music"}
          </button>

          <button onClick={onQuit} className="px-4 py-2 rounded-lg bg-red-500 text-white">
            Quit to Games
          </button>
        </div>
      </motion.div>
    </div>
  );
}
