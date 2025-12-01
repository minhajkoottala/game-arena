"use client"

import { motion } from "framer-motion"

export default function GlassCard({ children, className = "", ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass-card rounded-3xl p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
