"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Gamepad2, Trophy, ShieldCheck, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"
import LoginModal from "../components/LoginModal"
import SignupModal from "../components/SignupModal"

export default function LandingPage() {
  const [showSignIn, setShowSignIn] = useState(false)
  const [showSignUp, setShowSignUp] = useState(false)

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-indigo-500/30">
      
      {/* Background Mesh Gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/30 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center px-6 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent">
          Game Arena
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowSignIn(true)}
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition"
          >
            Login
          </button>
          <button 
            onClick={() => setShowSignUp(true)}
            className="px-5 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-gray-200 transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center text-center pt-20 pb-32 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-indigo-300 mb-6 inline-block backdrop-blur-md">
            The Future of Gaming
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
            Play. Compete. <br /> Earn.
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience a new era of competitive gaming. Join thousands of players, climb the leaderboards, and win real rewards.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowSignUp(true)}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold text-lg transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 group"
            >
              Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setShowSignIn(true)} // Or demo link
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-full font-semibold text-lg transition-all backdrop-blur-md"
            >
              View Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Bento Grid Features */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Large Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition duration-500 group overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] group-hover:bg-indigo-500/30 transition" />
            <Gamepad2 className="w-12 h-12 text-indigo-400 mb-4" />
            <h3 className="text-3xl font-bold mb-2">Immersive Games</h3>
            <p className="text-white/60 text-lg max-w-md">
              Dive into a curated collection of high-quality, addictive games designed for competitive play.
            </p>
          </motion.div>

          {/* Tall Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:row-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition duration-500 flex flex-col justify-between group overflow-hidden relative"
          >
             <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-yellow-500/10 to-transparent" />
            <div>
              <Trophy className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-3xl font-bold mb-2">Global Rankings</h3>
              <p className="text-white/60 text-lg">
                Compete against players worldwide and claim your spot on the leaderboard.
              </p>
            </div>
            <div className="mt-8 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 bg-black/20 p-3 rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">#{i}</div>
                  <div className="w-20 h-2 bg-white/20 rounded-full" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Small Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition duration-500"
          >
            <Zap className="w-10 h-10 text-orange-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Instant Rewards</h3>
            <p className="text-white/60">Win tokens and redeem them instantly via UPI.</p>
          </motion.div>

          {/* Small Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition duration-500"
          >
            <ShieldCheck className="w-10 h-10 text-green-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Secure & Safe</h3>
            <p className="text-white/60">Your data and earnings are protected with enterprise-grade security.</p>
          </motion.div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 text-center text-white/40 text-sm">
        <p>&copy; {new Date().getFullYear()} Game Arena. All rights reserved.</p>
      </footer>

      {/* Modals */}
      {showSignUp && <SignupModal onClose={() => setShowSignUp(false)} />}
      {showSignIn && <LoginModal onClose={() => setShowSignIn(false)} />}
    </div>
  )
}
