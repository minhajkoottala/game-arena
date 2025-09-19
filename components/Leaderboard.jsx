"use client"

import { motion } from "framer-motion"
import { Trophy } from "lucide-react"

export default function Leaderboard() {
  const players = [
    { name: "PlayerOne", score: 1200 },
    { name: "ShadowNinja", score: 980 },
    { name: "PixelHero", score: 860 },
    { name: "NeoRunner", score: 750 },
  ]

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.7 }}
      className="mt-12 w-full max-w-xl bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="text-yellow-400" />
        <h3 className="text-2xl font-bold">Leaderboard</h3>
      </div>
      <ul className="space-y-3">
        {players.map((player, idx) => (
          <li
            key={idx}
            className="flex justify-between bg-black/30 rounded-lg px-4 py-2 text-lg hover:bg-black/40 transition"
          >
            <span>{player.name}</span>
            <span className="font-bold">{player.score}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
