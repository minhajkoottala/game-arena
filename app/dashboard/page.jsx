"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Gamepad2, Trophy, Wallet, User, Settings, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"

// Components
import StatusBar from "../../components/StatusBar"
import Dock from "../../components/Dock"
import AppIcon from "../../components/AppIcon"
import GlassCard from "../../components/GlassCard"
import LoginModal from "../../components/LoginModal"
import SignupModal from "../../components/SignupModal"
import ProtectedRoute from "../../components/ProtectedRoute"
import RedeemModal from "../../components/RedeemModal"
import SettingsModal from "../../components/SettingsModal"
import ProfileModal from "../../components/ProfileModal"

export default function DashboardPage() {
  const router = useRouter()
  const [showSignIn, setShowSignIn] = useState(false)
  const [showSignUp, setShowSignUp] = useState(false)
  const [showRedeem, setShowRedeem] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  return (
    <ProtectedRoute>
      <div className="min-h-screen overflow-hidden relative">
        {/* Status Bar */}
        <StatusBar />

        {/* Main Content Area (Home Screen Grid) */}
        <div className="container mx-auto px-4 pt-8 pb-32 flex flex-col items-center">
          
          {/* Date/Time Widget */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-12 text-center"
          >
            <h1 className="text-6xl font-thin tracking-tighter text-white drop-shadow-lg">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
            </h1>
            <p className="text-lg text-white/80 font-medium">
              {new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>

          {/* App Grid */}
          <div className="grid grid-cols-4 gap-6 sm:gap-10 max-w-2xl w-full place-items-center">
            
            <AppIcon
              icon={Gamepad2}
              label="Games"
              color="bg-indigo-500"
              href="/games"
            />

            <AppIcon
              icon={Trophy}
              label="Rankings"
              color="bg-yellow-500"
              href="/leaderboard"
            />

            <AppIcon
              icon={Wallet}
              label="Wallet"
              color="bg-green-500"
              onClick={() => setShowRedeem(true)}
            />

            <AppIcon
              icon={User}
              label="Profile"
              color="bg-gray-600"
              onClick={() => setShowProfile(true)}
            />

            <AppIcon
              icon={Settings}
              label="Settings"
              color="bg-slate-500"
              onClick={() => setShowSettings(true)}
            />

            <AppIcon
              icon={Sparkles}
              label="Dino Run"
              color="bg-orange-500"
              href="/games/dinorun"
            />
            
          </div>

        </div>

        {/* Dock Navigation */}
        <Dock />

        {/* Modals */}
        {showSignUp && <SignupModal onClose={() => setShowSignUp(false)} />}
        {showSignIn && <LoginModal onClose={() => setShowSignIn(false)} />}
        {showRedeem && <RedeemModal onClose={() => setShowRedeem(false)} />}
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
        {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      </div>
    </ProtectedRoute>
  )
}
