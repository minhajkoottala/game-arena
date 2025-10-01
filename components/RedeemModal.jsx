"use client"

import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"
import { X } from "lucide-react"
import WithdrawalModal from "./WithdrawalModal"

export default function RedeemModal({ onClose }) {
  const [tokens, setTokens] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedOption, setSelectedOption] = useState(null)

  // Redeem options
  const redeemOptions = [
    { tokens: 250, amount: 10 },
    { tokens: 500, amount: 22 },
    { tokens: 1000, amount: 50 },
    { tokens: 10000, amount: 100 },
  ]

  useEffect(() => {
    const fetchTokens = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser()

      if (userError || !user) {
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("tokens")
        .eq("id", user.id)
        .single()

      if (error) {
        console.error("Error fetching tokens:", error)
      } else {
        setTokens(data?.tokens || 0)
      }

      setLoading(false)
    }

    fetchTokens()
  }, [])

  const refreshTokens = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (user) {
      const { data } = await supabase
        .from("profiles")
        .select("tokens")
        .eq("id", user.id)
        .single()
      setTokens(data?.tokens || 0)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-900 backdrop-blur-md rounded-2xl p-6 w-[420px] relative shadow-2xl border border-white/10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white transition"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">
          Redeem Tokens
        </h2>

        {loading ? (
          <p className="text-gray-400 text-center">Loading...</p>
        ) : (
          <p className="text-gray-200 mb-6 text-center">
            You currently have{" "}
            <span className="text-yellow-300 font-extrabold">{tokens}</span>{" "}
            tokens.
          </p>
        )}

        {/* Redeem Options */}
        <div className="grid grid-cols-2 gap-4">
          {redeemOptions.map((option, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-xl p-4 flex flex-col items-center shadow hover:scale-105 transition cursor-pointer"
            >
              <p className="text-yellow-300 font-bold">{option.tokens} tokens</p>
              <p className="text-green-400">₹{option.amount}</p>
              <button
                disabled={tokens < option.tokens}
                onClick={() => setSelectedOption(option)}
                className={`mt-3 px-3 py-1 rounded text-sm font-medium transition ${
                  tokens >= option.tokens
                    ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                    : "bg-gray-600 text-gray-300 cursor-not-allowed"
                }`}
              >
                Redeem
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Withdrawal Modal */}
      {selectedOption && (
        <WithdrawalModal
          option={selectedOption}
          onClose={() => setSelectedOption(null)}
          refreshTokens={refreshTokens}
        />
      )}
    </div>
  )
}
