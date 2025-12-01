"use client"

import { motion } from "framer-motion"
import { Home, Gamepad2, Trophy, User, Settings } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const dockItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Gamepad2, label: "Games", href: "/games" },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard" }, // Placeholder route
  { icon: User, label: "Profile", href: "/profile" }, // Placeholder route
  { icon: Settings, label: "Settings", href: "/settings" }, // Placeholder route
]

export default function Dock() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="glass-dock px-4 py-3 rounded-2xl flex items-center gap-4"
      >
        {dockItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.label} href={item.href}>
              <motion.div
                whileHover={{ scale: 1.2, y: -10 }}
                whileTap={{ scale: 0.9 }}
                className={`p-3 rounded-xl transition-colors relative ${
                  isActive ? "bg-white/20" : "hover:bg-white/10"
                }`}
              >
                <item.icon className={`w-6 h-6 ${isActive ? "text-blue-400" : "text-white"}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full" />
                )}
              </motion.div>
            </Link>
          )
        })}
      </motion.div>
    </div>
  )
}
