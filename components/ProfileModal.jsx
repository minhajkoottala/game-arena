"use client"

import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"
import { toast } from "react-hot-toast"

export default function ProfileModal({ onClose }) {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState("")
  const [studyingIn, setStudyingIn] = useState("")
  const [avatarUrl, setAvatarUrl] = useState("")

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        setUser(session.user)
        // Fetch profile info from "profiles" table if exists
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single()
        if (data) {
          setUsername(data.username || "")
          setStudyingIn(data.studying_in || "")
          setAvatarUrl(data.avatar_url || "")
        }
      }
    }
    getUser()
  }, [])

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      toast.error("File size should be less than 2MB")
      return
    }

    const fileExt = file.name.split(".").pop()
    const fileName = `${user.id}.${fileExt}`
    const filePath = `${fileName}`

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, { upsert: true })

    if (uploadError) {
      toast.error(uploadError.message)
    } else {
      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath)
      setAvatarUrl(data.publicUrl)
      // Update user profile table
      await supabase.from("profiles").upsert({
        id: user.id,
        avatar_url: data.publicUrl,
        username,
        studying_in: studyingIn,
      })
      toast.success("Profile photo updated!")
    }
  }

  const handleSaveProfile = async () => {
    await supabase.from("profiles").upsert({
      id: user.id,
      username,
      studying_in: studyingIn,
      avatar_url: avatarUrl,
    })
    toast.success("Profile updated!")
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success("Logged out!")
    onClose()
  }

  const handleDeleteAccount = async () => {
    const confirm = window.confirm("Are you sure you want to delete your account? This cannot be undone.")
    if (!confirm) return

    // Delete profile info
    await supabase.from("profiles").delete().eq("id", user.id)
    // Delete Supabase auth user
    await supabase.auth.admin.deleteUser(user.id) // Note: requires service role key if using admin API
    toast.success("Account deleted!")
    onClose()
  }

  if (!user) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 w-96 text-white">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-4">
          {avatarUrl ? (
            <img src={avatarUrl} alt="avatar" className="w-24 h-24 rounded-full mb-2 object-cover" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-600 mb-2 flex items-center justify-center text-xl">👤</div>
          )}
          <input type="file" accept="image/*" onChange={handleAvatarUpload} className="text-sm text-gray-300" />
        </div>

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-3 p-2 rounded bg-gray-700 text-white placeholder-gray-400"
        />

        {/* Studying In */}
        <input
          type="text"
          placeholder="Studying In"
          value={studyingIn}
          onChange={(e) => setStudyingIn(e.target.value)}
          className="w-full mb-3 p-2 rounded bg-gray-700 text-white placeholder-gray-400"
        />

        <div className="flex flex-col gap-3 mt-4">
          <button
            onClick={handleSaveProfile}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold transition"
          >
            Save Profile
          </button>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded font-semibold transition"
          >
            Logout
          </button>
          <button
            onClick={handleDeleteAccount}
            className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded font-semibold transition"
          >
            Delete Account
          </button>
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-800 rounded font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
