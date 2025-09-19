"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "../lib/supabaseClient"

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session?.user) {
        router.push("/") // Redirect to homepage if not logged in
      } else {
        setUser(session.user)
      }
      setLoading(false)
    }

    checkUser()

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        router.push("/")
      } else {
        setUser(session.user)
      }
    })

    return () => subscription.subscription.unsubscribe()
  }, [router])

  if (loading) return <p className="text-center mt-20 text-white">Loading...</p>

  return <>{user && children}</>
}
