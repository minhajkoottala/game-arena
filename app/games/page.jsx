"use client"

import { useState } from "react"
import { Coins, Rocket, Settings, User } from "lucide-react"
import Footer from "../../components/Footer"
import GameCard from "../../components/GameCard"
import SettingsModal from "../../components/SettingsModal"
import ProfileModal from "../../components/ProfileModal"
import RedeemModal from "../../components/RedeemModal"
import ProtectedRoute from "../../components/ProtectedRoute"



export default function DashboardPage() {
  const [showSettings, setShowSettings] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showRedeem, setShowRedeem] = useState(false)

  const totalTokens = 150 // Later fetch from DB

  return (
        <ProtectedRoute>

    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
        {/* Left - Coins */}
        <button
          onClick={() => setShowRedeem(true)}
          className="flex items-center gap-2 hover:text-yellow-400 transition"
        >
          <Coins className="w-6 h-6" />
          <span>{totalTokens}</span>
        </button>

        {/* Right - Settings + Profile */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowSettings(true)}
            className="hover:text-blue-400 transition"
          >
            <Settings className="w-6 h-6" />
          </button>
          <button
            onClick={() => setShowProfile(true)}
            className="hover:text-green-400 transition"
          >
            <User className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Game Library */}
  <main className="flex-1 container mx-auto px-6 py-8">
  <h1 className="text-2xl font-bold mb-6">Game Library</h1>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
    <GameCard
      title="Dino Run"
      description="Jump over obstacles and survive!"
      href="/games/dino-run"
      Icon={Rocket} // Lucide icon
    />
  </div>
</main>


      {/* Footer */}
      <Footer />

      {/* Modals */}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      {showRedeem && <RedeemModal onClose={() => setShowRedeem(false)} />}
    </div>
        </ProtectedRoute>
  )
}
