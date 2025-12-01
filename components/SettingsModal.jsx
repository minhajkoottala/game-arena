"use client"

import { useState } from "react"
import { Sun, Moon, Music, Share2, Volume2, VolumeX } from "lucide-react"
import ModalWrapper from "./ModalWrapper"
import { toast } from "react-hot-toast"

export default function SettingsModal({ onClose }) {
  const [darkMode, setDarkMode] = useState(true) // Default to true for this theme
  const [bgMusic, setBgMusic] = useState(true)

  const toggleDarkMode = () => setDarkMode(!darkMode)
  const toggleMusic = () => setBgMusic(!bgMusic)
  const shareLink = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success("Link copied to clipboard!")
  }

  const OptionRow = ({ icon: Icon, label, value, onClick, type = "toggle" }) => (
    <div 
      onClick={onClick}
      className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl cursor-pointer transition-colors border border-white/5"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-white/10 rounded-full">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="font-medium text-white">{label}</span>
      </div>
      
      {type === "toggle" && (
        <div className={`w-11 h-6 rounded-full p-1 transition-colors ${value ? "bg-green-500" : "bg-white/20"}`}>
          <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${value ? "translate-x-5" : "translate-x-0"}`} />
        </div>
      )}
    </div>
  )

  return (
    <ModalWrapper isOpen={true} onClose={onClose} title="Settings">
      <div className="space-y-3">
        <OptionRow 
          icon={bgMusic ? Volume2 : VolumeX} 
          label="Background Music" 
          value={bgMusic} 
          onClick={toggleMusic} 
        />
        
        <OptionRow 
          icon={darkMode ? Moon : Sun} 
          label="Dark Mode" 
          value={darkMode} 
          onClick={toggleDarkMode} 
        />

        <div 
          onClick={shareLink}
          className="flex items-center justify-between p-4 bg-blue-500/20 hover:bg-blue-500/30 rounded-2xl cursor-pointer transition-colors border border-blue-500/30 mt-6"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500 rounded-full">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-medium text-white">Share Game Link</span>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-xs text-white/30">Game Arena v1.0.0</p>
      </div>
    </ModalWrapper>
  )
}
