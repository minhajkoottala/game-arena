"use client"

import { useState } from "react"
import ModalWrapper from "./ModalWrapper"
import { Send, CheckCircle, AlertCircle } from "lucide-react"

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
      const res = await fetch("/api/wallet/withdraw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tokens: option.tokens,
          amount: option.amount,
          upi: upi,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Withdrawal failed")
      }

      // Open WhatsApp (Optional, kept from previous logic)
      const messageText = `Withdrawal Request: Tokens: ${option.tokens}, Amount: ₹${option.amount}, UPI: ${upi}`
      const url = `https://wa.me/919947862056?text=${encodeURIComponent(messageText)}`
      window.open(url, "_blank")

      setMessage("Withdrawal successful! WhatsApp opened.")
      refreshTokens()
      setTimeout(onClose, 2000)
    } catch (err) {
      console.error("Withdrawal Error:", err)
      setMessage(err.message || "Error processing withdrawal.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <ModalWrapper isOpen={true} onClose={onClose} title={`Withdraw ₹${option.amount}`}>
      <div className="text-center mb-6">
        <p className="text-white/70">
          Cost: <span className="text-yellow-400 font-bold text-lg">{option.tokens}</span> tokens
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">UPI ID</label>
          <input
            type="text"
            placeholder="example@upi"
            value={upi}
            onChange={(e) => setUpi(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition mt-1"
          />
        </div>

        <button
          onClick={handleWithdraw}
          disabled={loading || !upi}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
            loading || !upi
              ? "bg-white/10 text-white/30 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-green-500/20"
          }`}
        >
          {loading ? (
            "Processing..."
          ) : (
            <>
              Confirm Withdrawal <Send className="w-4 h-4" />
            </>
          )}
        </button>

        {message && (
          <div className={`flex items-center justify-center gap-2 text-sm p-3 rounded-xl ${
            message.includes("Error") ? "bg-red-500/20 text-red-200" : "bg-green-500/20 text-green-200"
          }`}>
            {message.includes("Error") ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
            {message}
          </div>
        )}
      </div>
    </ModalWrapper>
  )
}
