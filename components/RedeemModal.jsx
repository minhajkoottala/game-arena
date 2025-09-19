"use client"

export default function RedeemModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-6 w-96">
        <h2 className="text-2xl font-bold mb-4">Redeem Tokens</h2>
        <p className="text-gray-300 mb-6">Redeem your tokens for rewards.</p>
        <button
          onClick={onClose}
          className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  )
}
