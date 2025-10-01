"use client"

import { useState } from "react"
import { supabase } from "../lib/supabaseClient"
import { X } from "lucide-react"

export default function WithdrawalModal({ option, onClose, refreshTokens }) {
  const [upi, setUpi] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const handleWithdraw = async () => {
    if (!upi) {
      setMessage("Please provide your UPI ID")
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      // Get logged-in user
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("User not logged in")

      // Deduct tokens in DB
      const { error: deductError } = await supabase.rpc("deduct_tokens", {
        user_id: user.id,
        tokens_to_deduct: option.tokens,
      })
      if (deductError) throw deductError

      // Prepare withdrawal details
      const withdrawalDetails = {
        user: user.email || user.id,
        tokens: option.tokens,
        amount: option.amount,
        upi: upi,
        time: new Date().toLocaleString(),
      }

      // Insert log into DB
      const { error: logError } = await supabase.from("withdrawal_logs").insert([
        {
          user_id: user.id,
          tokens: withdrawalDetails.tokens,
          amount: withdrawalDetails.amount,
          upi: withdrawalDetails.upi,
          time: new Date().toISOString(),
          message: `User ${withdrawalDetails.user} requested withdrawal of ${withdrawalDetails.tokens} tokens for ₹${withdrawalDetails.amount}`
        },
      ])
      if (logError) console.error("DB Log Insert Error:", logError)

      // Open WhatsApp link directly
      const phone = "919947862056" // include country code
      const messageText = `
Withdrawal Request:
User: ${withdrawalDetails.user}
Tokens: ${withdrawalDetails.tokens}
Amount: ₹${withdrawalDetails.amount}
UPI: ${withdrawalDetails.upi}
Time: ${withdrawalDetails.time}
      `
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(messageText)}`
      window.open(url, "_blank")

      setMessage("WhatsApp opened ✅ Please send the message")
      refreshTokens()
      setTimeout(onClose, 1500)
    } catch (err) {
      console.error("Withdrawal Error:", JSON.stringify(err) || err)
      setMessage("Error processing withdrawal ❌")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-2xl p-6 w-[400px] shadow-xl border border-white/10 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white transition"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold text-yellow-400 mb-4 text-center">
          Withdraw ₹{option.amount}
        </h2>
        <p className="text-gray-300 text-center mb-4">
          Cost: <span className="text-yellow-300 font-bold">{option.tokens}</span> tokens
        </p>

        <input
          type="text"
          placeholder="Enter your UPI ID"
          value={upi}
          onChange={(e) => setUpi(e.target.value)}
          className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 mb-4"
        />

        <button
          onClick={handleWithdraw}
          disabled={loading || !upi}
          className={`w-full py-2 rounded font-medium transition ${
            loading || !upi
              ? "bg-gray-600 text-gray-300 cursor-not-allowed"
              : "bg-yellow-500 hover:bg-yellow-600 text-black"
          }`}
        >
          {loading ? "Processing..." : "Confirm Withdrawal"}
        </button>

        {message && <p className="mt-3 text-center text-sm text-gray-200">{message}</p>}
      </div>
    </div>
  )
}
