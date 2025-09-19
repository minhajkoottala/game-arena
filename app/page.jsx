"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Gamepad2, Coins, Wallet } from "lucide-react"
import { FaPlay } from "react-icons/fa"
import Leaderboard from "../components/Leaderboard"
import Footer from "../components/Footer"
import { supabase } from "../lib/supabaseClient"
import { useRouter } from "next/navigation"
import SignInModal from "../components/LoginModal"
import SignUpModal from "../components/SignupModal"

export default function HomePage() {
  const [user, setUser] = useState(null)
  const router = useRouter()
  const [showSignIn, setShowSignIn] = useState(false)
  const [showSignUp, setShowSignUp] = useState(false)

  // Fetch current user and listen to auth changes
  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ?? null)
    }

    getUser()

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.subscription.unsubscribe()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] text-white flex flex-col items-center">
      
      {/* Game Name */}
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold mt-10 tracking-wide bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent text-center"
      >
        🎮 Game Arena
      </motion.h1>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mt-12 text-center max-w-2xl px-4"
      >
        <h2 className="text-3xl font-bold mb-4">Play. Compete. Conquer.</h2>
        <p className="text-lg text-gray-300 mb-6">
          Step into the arena, challenge your friends, and climb the leaderboard.  
          A vibeful, modern, addictive experience awaits 🚀
        </p>

        {/* Show Start Playing if logged in */}
        {user && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => router.push("/games")}
              className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl text-lg font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <FaPlay /> Start Playing
            </button>
          </div>
        )}
      </motion.div>

      {/* Leaderboard */}
      <Leaderboard />

      {/* Show Auth Buttons if NOT logged in */}
      {!user && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex gap-6"
        >
          <button
            onClick={() => setShowSignUp(true)}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl font-semibold hover:scale-105 transition-transform"
          >
            Sign Up
          </button>
          <button
            onClick={() => setShowSignIn(true)}
            className="px-6 py-2 bg-gradient-to-r from-green-400 to-emerald-600 rounded-xl font-semibold hover:scale-105 transition-transform"
          >
            Login
          </button>
        </motion.div>
      )}

      {/* Feature Boxes */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl px-6"
      >
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform">
          <Gamepad2 className="mx-auto text-4xl mb-3" />
          <h3 className="text-xl font-bold">Play Games</h3>
          <p className="text-gray-200 text-sm mt-2">Fun, challenging, and nonstop action 🎯</p>
        </div>

        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform">
          <Coins className="mx-auto text-4xl mb-3" />
          <h3 className="text-xl font-bold">Earn Tokens</h3>
          <p className="text-gray-900 text-sm mt-2 font-medium">Get rewarded as you play 🪙</p>
        </div>

        <div className="bg-gradient-to-r from-green-400 to-emerald-600 rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform">
          <Wallet className="mx-auto text-4xl mb-3" />
          <h3 className="text-xl font-bold">Redeem Real Cash</h3>
          <p className="text-gray-200 text-sm mt-2">Turn your wins into real rewards 💸</p>
        </div>
      </motion.div>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {showSignUp && <SignUpModal onClose={() => setShowSignUp(false)} />}
      {showSignIn && <SignInModal onClose={() => setShowSignIn(false)} />}
    </div>
  )
}
