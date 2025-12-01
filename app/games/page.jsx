"use client"

import { useEffect, useState } from "react"
import { Coins, Rocket, Search, User, Settings } from "lucide-react"

// Components
import StatusBar from "../../components/StatusBar"
import Dock from "../../components/Dock"
import AppIcon from "../../components/AppIcon"
import GlassCard from "../../components/GlassCard"
import SettingsModal from "../../components/SettingsModal"
import ProfileModal from "../../components/ProfileModal"
import RedeemModal from "../../components/RedeemModal"
import ProtectedRoute from "../../components/ProtectedRoute"

export default function GamesPage() {
  const [showSettings, setShowSettings] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showRedeem, setShowRedeem] = useState(false)
  const [tokens, setTokens] = useState(null)
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/auth/me")
        if (res.ok) {
          const data = await res.json()
          setUsername(data.user.username || "Friend")
          setTokens(data.user.tokens || 0)
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <ProtectedRoute>
      <div className="min-h-screen pb-32">
        <StatusBar />

        <div className="container mx-auto px-4 pt-6">
          
          {/* Header / Search Bar */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4 px-2">App Library</h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search Games" 
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 transition"
              />
            </div>
          </div>

          {/* User Stats Widget */}
          <GlassCard className="mb-8 flex justify-between items-center">
            <div>
              <p className="text-sm text-white/60">Welcome back,</p>
              <h2 className="text-xl font-bold">{username}</h2>
            </div>
            <button 
              onClick={() => setShowRedeem(true)}
              className="flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/50 px-4 py-2 rounded-full"
            >
              <Coins className="w-5 h-5 text-yellow-400" />
              <span className="font-bold text-yellow-100">{loading ? "..." : tokens}</span>
            </button>
          </GlassCard>

          {/* Categories */}
          <div className="space-y-8">
            
            {/* Arcade Category */}
            <section>
              <h3 className="text-lg font-semibold text-white/70 mb-4 px-2">Arcade</h3>
              <GlassCard className="grid grid-cols-4 gap-4 p-4">
                <AppIcon 
                  icon={Rocket} 
                  label="Dino Run" 
                  color="bg-orange-500" 
                  href="/games/dinorun" 
                />
                {/* Placeholders for other games */}
                <div className="w-full aspect-square bg-white/5 rounded-[22%] animate-pulse" />
                <div className="w-full aspect-square bg-white/5 rounded-[22%] animate-pulse" />
                <div className="w-full aspect-square bg-white/5 rounded-[22%] animate-pulse" />
              </GlassCard>
            </section>

            {/* Utilities Category */}
            <section>
              <h3 className="text-lg font-semibold text-white/70 mb-4 px-2">Utilities</h3>
              <GlassCard className="grid grid-cols-4 gap-4 p-4">
                <AppIcon 
                  icon={User} 
                  label="Profile" 
                  color="bg-blue-600" 
                  onClick={() => setShowProfile(true)} 
                />
                <AppIcon 
                  icon={Settings} 
                  label="Settings" 
                  color="bg-gray-600" 
                  onClick={() => setShowSettings(true)} 
                />
              </GlassCard>
            </section>

          </div>
        </div>

        <Dock />

        {/* Modals */}
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
        {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
        {showRedeem && <RedeemModal onClose={() => setShowRedeem(false)} />}
      </div>
    </ProtectedRoute>
  )
}
