"use client"

import { useEffect, useState } from "react"
import ModalWrapper from "./ModalWrapper"
import WithdrawalModal from "./WithdrawalModal"
import { Coins, ArrowRight } from "lucide-react"

export default function RedeemModal({ onClose }) {
  const [tokens, setTokens] = useState(0)
  const [loading, setLoading] = useState(true)
  const [selectedOption, setSelectedOption] = useState(null)

  const redeemOptions = [
    { tokens: 250, amount: 10 },
    { tokens: 500, amount: 22 },
    { tokens: 1000, amount: 50 },
    { tokens: 10000, amount: 100 },
  ]

  useEffect(() => {
    fetchTokens()
  }, [])

  const fetchTokens = async () => {
    try {
      const res = await fetch("/api/auth/me")
      if (res.ok) {
        const data = await res.json()
        setTokens(data.user.tokens || 0)
      }
    } catch (error) {
      console.error("Error fetching tokens:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <ModalWrapper isOpen={!selectedOption} onClose={onClose} title="Redeem Tokens">
        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-2xl p-6 mb-6 text-center">
          <p className="text-sm text-yellow-200 mb-1">Your Balance</p>
          <div className="flex items-center justify-center gap-2">
            <Coins className="w-8 h-8 text-yellow-400" />
            <span className="text-4xl font-bold text-white">{loading ? "..." : tokens}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {redeemOptions.map((option, idx) => {
            const canAfford = tokens >= option.tokens
            return (
              <button
                key={idx}
                disabled={!canAfford}
                onClick={() => setSelectedOption(option)}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  canAfford 
                    ? "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20" 
                    : "bg-white/5 border-white/5 opacity-50 cursor-not-allowed"
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className="font-bold text-lg text-white">₹{option.amount}</span>
                  <span className="text-xs text-white/50">{option.tokens} Tokens</span>
                </div>
                <div className={`p-2 rounded-full ${canAfford ? "bg-green-500 text-white" : "bg-white/10 text-white/30"}`}>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            )
          })}
        </div>
      </ModalWrapper>

      {selectedOption && (
        <WithdrawalModal
          option={selectedOption}
          onClose={() => setSelectedOption(null)}
          refreshTokens={fetchTokens}
        />
      )}
    </>
  )
}
