"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function AppIcon({ icon: Icon, label, href, onClick, color = "bg-blue-500", image }) {
  const Content = () => (
    <div className="flex flex-col items-center gap-2 group cursor-pointer">
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`w-16 h-16 sm:w-20 sm:h-20 ${color} rounded-[22%] flex items-center justify-center shadow-lg relative overflow-hidden border border-white/10`}
      >
        {/* Glossy reflection effect */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none" />
        
        {/* Inner Shadow for depth */}
        <div className="absolute inset-0 shadow-[inset_0_0_10px_rgba(0,0,0,0.2)] pointer-events-none rounded-[22%]" />
        
        {image ? (
          <img src={image} alt={label} className="w-full h-full object-cover" />
        ) : (
          <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white drop-shadow-md relative z-10" />
        )}
      </motion.div>
      <span className="text-xs sm:text-sm font-medium text-white drop-shadow-md text-center max-w-[80px] truncate">
        {label}
      </span>
    </div>
  )

  if (href) {
    return (
      <Link href={href}>
        <Content />
      </Link>
    )
  }

  return (
    <button onClick={onClick} className="outline-none">
      <Content />
    </button>
  )
}
