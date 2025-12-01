"use client"

import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"
import ModalWrapper from "./ModalWrapper"
import { User, LogOut, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ProfileModal({ onClose }) {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState("")
  const [studyingIn, setStudyingIn] = useState("")
  const [avatarUrl, setAvatarUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me")
        if (res.ok) {
          const data = await res.json()
          setUser(data.user)
          setUsername(data.user.username || "")
          setStudyingIn(data.user.studyingIn || "")
          setAvatarUrl(data.user.avatarUrl || "")
        }
      } catch (error) {
        console.error("Failed to fetch user", error)
      }
    }
    fetchUser()
  }, [])

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/user/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, studyingIn, avatarUrl }),
      })

      if (res.ok) {
        toast.success("Profile updated!")
        router.refresh()
      } else {
        throw new Error("Update failed")
      }
    } catch (error) {
      toast.error("Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    toast.success("Logged out!")
    onClose()
    router.push("/")
    router.refresh()
  }

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you sure? This cannot be undone.")) {
      // Implement delete API if needed
      toast.error("Account deletion not implemented yet.")
    }
  }

  if (!user) return null

  return (
    <ModalWrapper isOpen={true} onClose={onClose} title="Edit Profile">
      <div className="flex flex-col items-center mb-6">
        <div className="relative group cursor-pointer">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 shadow-lg">
            {avatarUrl ? (
              <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-white/10 flex items-center justify-center">
                <User className="w-10 h-10 text-white/50" />
              </div>
            )}
          </div>
          {/* Avatar upload disabled for now */}
        </div>
        <p className="text-sm text-white/50 mt-2">@{user.username}</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition mt-1"
            placeholder="Enter username"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">Studying In</label>
          <input
            type="text"
            value={studyingIn}
            onChange={(e) => setStudyingIn(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition mt-1"
            placeholder="School / College"
          />
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <button
          onClick={handleSaveProfile}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
        
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-all"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
          <button
            onClick={handleDeleteAccount}
            className="flex items-center justify-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 font-semibold py-3 rounded-xl transition-all"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>
    </ModalWrapper>
  )
}
