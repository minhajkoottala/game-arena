"use client"

import { useState, useEffect } from "react"
import { Wifi, Battery, Signal } from "lucide-react"

export default function StatusBar() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full px-6 py-2 flex justify-between items-center text-white text-sm font-medium z-50">
      {/* Left: Time */}
      <div className="w-20">
        <span>{time}</span>
      </div>

      {/* Center: Dynamic Island / Notch Placeholder (Optional) */}
      <div className="hidden sm:block w-32 h-7 bg-black rounded-full absolute left-1/2 -translate-x-1/2 top-2" />

      {/* Right: Status Icons */}
      <div className="flex items-center gap-2 w-20 justify-end">
        <Signal className="w-4 h-4" />
        <Wifi className="w-4 h-4" />
        <Battery className="w-5 h-5" />
      </div>
    </div>
  )
}
