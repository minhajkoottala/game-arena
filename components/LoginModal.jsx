"use client"

import { useState } from "react"
import { supabase } from "../lib/supabaseClient"
import { useRouter } from "next/navigation"

export default function LoginModal({ onClose }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      alert(error.message)
    } else {
      onClose()
      router.push("/games") // redirect after login
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 rounded-2xl p-6 w-80 shadow-2xl text-white flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="p-2 rounded bg-black/50 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="p-2 rounded bg-black/50 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          disabled={loading}
          className="bg-green-500 rounded-xl py-2 font-bold hover:bg-green-600 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <button
          onClick={onClose}
          className="mt-2 py-2 rounded-xl bg-red-600 hover:bg-red-700 transition font-semibold"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
