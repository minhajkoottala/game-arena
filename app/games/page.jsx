"use client"

import { useEffect, useState } from "react"
import { Coins, Rocket, Settings, User } from "lucide-react"
import Footer from "../../components/Footer"
import GameCard from "../../components/GameCard"
import SettingsModal from "../../components/SettingsModal"
import ProfileModal from "../../components/ProfileModal"
import RedeemModal from "../../components/RedeemModal"
import ProtectedRoute from "../../components/ProtectedRoute"
import { supabase } from "../../lib/supabaseClient"


function Greeting() {
  const [username, setUsername] = useState("")

  useEffect(() => {
    const fetchProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const { data, error } = await supabase
          .from("profiles")
          .select("username")
          .eq("id", user.id)
          .single()

        if (!error && data) {
          setUsername(data.username || "Friend")
        }
      }
    }
    fetchProfile()
  }, [])

  return (
    <div className="text-center mb-10">
      <h1 className="text-4xl md:text-3xl text-yellow-400 font-extrabold font-serif ">
        👋 Hi, {username}!
        <p className="text-lg md:text-base text-white">
          Lets play some games and earn!
        </p>
      </h1>
    </div>
  )
}

export default function DashboardPage() {
  const [showSettings, setShowSettings] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showRedeem, setShowRedeem] = useState(false)
const [tokens, setTokens] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTokens = async () => {
      // get logged-in user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser()

      if (userError || !user) {
        setLoading(false)
        return
      }

      // fetch tokens from profiles table
      const { data, error } = await supabase
        .from("profiles")
        .select("tokens")
        .eq("id", user.id)
        .single()

      if (error) {
        console.error("Error fetching tokens:", error)
      } else {
        setTokens(data?.tokens || 0)
      }

      setLoading(false)
    }

    fetchTokens()
  }, [])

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
            <Coins className="w-6 h-6 text-yellow-400" />
            {loading ? (
              <span className="text-gray-400">...</span>
            ) : (
              <span>{tokens}</span>
            )}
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

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-6 py-8">
          {/* Greeting goes here */}
          <Greeting />

          <h1 className="text-2xl font-bold mb-6">Game Library</h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <GameCard
              title="Dino Run"
              description="Jump over obstacles and survive!"
              href="/games/dino-run"
              Icon={Rocket} // Lucide icon instead of image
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
