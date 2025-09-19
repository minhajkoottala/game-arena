"use client"

import { motion } from "framer-motion"
import { Gamepad2 } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="w-full bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#020617] text-gray-300 mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Left: Logo & About */}
        <div>
          <div className="flex items-center gap-2 text-white text-xl font-bold mb-3">
            <Gamepad2 className="w-6 h-6 text-pink-500" />
            Game Arena
          </div>
          <p className="text-sm text-gray-400">
            Play addictive games, earn tokens, and redeem real cash.  
            Your arena of fun & rewards 🚀
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/games" className="hover:text-pink-400">Dashboard</Link>
            </li>
                      <li>
              <Link href="/about" className="hover:text-pink-400">About Us</Link>
            </li>
            <li>
                <Link href="/privacy" className="hover:text-pink-400">Privacy Policy</Link>
                </li>
            </ul>
        </div>

        {/* Right: Socials */}
        <div>
          <h3 className="text-white font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-pink-400">🐦 Twitter</a>
            <a href="#" className="hover:text-pink-400">📸 Instagram</a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 border-t border-gray-700 py-4">
        © {new Date().getFullYear()} Game Arena. All rights reserved.
      </div>
    </motion.footer>
  )
}
