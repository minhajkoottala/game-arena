"use client"

import { useState } from "react"
import { Sun, Moon, Music, Share2 } from "lucide-react"

export default function SettingsModal({ onClose }) {
  const [darkMode, setDarkMode] = useState(false)
  const [bgMusic, setBgMusic] = useState(true)

  const toggleDarkMode = () => setDarkMode(!darkMode)
  const toggleMusic = () => setBgMusic(!bgMusic)
  const shareLink = () => {
    navigator.clipboard.writeText(window.location.href)
    alert("Game link copied! 🚀")
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 rounded-3xl p-6 w-96 shadow-2xl text-white">
        <h2 className="text-2xl font-extrabold mb-6 text-center">Settings</h2>

        {/* Options Grid */}
        <div className="flex flex-col gap-4">
          {/* BG Music */}
          <div className="flex justify-between items-center bg-black/30 rounded-2xl p-4 hover:scale-105 transition transform cursor-pointer">
            <div className="flex items-center gap-3">
              <Music className="w-6 h-6" />
              <span className="font-semibold">Background Music</span>
            </div>
            {/* Toggle */}
            <div
              onClick={toggleMusic}
              className={`w-12 h-6 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer transition ${
                bgMusic ? "bg-green-500 justify-end" : "justify-start"
              }`}
            >
              <div className="w-4 h-4 bg-white rounded-full shadow-md transition-transform"></div>
            </div>
          </div>

          {/* Dark/Light Mode */}
          <div className="flex justify-between items-center bg-black/30 rounded-2xl p-4 hover:scale-105 transition transform cursor-pointer">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
              <span className="font-semibold">{darkMode ? "Dark Mode" : "Light Mode"}</span>
            </div>
            {/* Toggle */}
            <div
              onClick={toggleDarkMode}
              className={`w-12 h-6 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer transition ${
                darkMode ? "bg-yellow-400 justify-end" : "justify-start"
              }`}
            >
              <div className="w-4 h-4 bg-white rounded-full shadow-md transition-transform"></div>
            </div>
          </div>

          {/* Share Link */}
          <div
            onClick={shareLink}
            className="flex justify-between items-center bg-black/30 rounded-2xl p-4 hover:scale-105 transition transform cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Share2 className="w-6 h-6" />
              <span className="font-semibold">Share Game Link</span>
            </div>
            <span className="text-white/80">📋</span>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="mt-6 w-full px-4 py-2 bg-red-600 rounded-2xl font-bold hover:bg-red-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  )
}
