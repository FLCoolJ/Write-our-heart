"use client"

import { useState, useEffect } from "react"

export function BetaPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Auto-open after 20 seconds
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 20000)

    // Listen for manual trigger
    const handleOpenPopup = () => setIsOpen(true)
    window.addEventListener("openBetaPopup", handleOpenPopup)

    return () => {
      clearTimeout(timer)
      window.removeEventListener("openBetaPopup", handleOpenPopup)
    }
  }, [])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" onClick={() => setIsOpen(false)} />

      {/* Popup content */}
      <div className="relative bg-white rounded-lg max-w-md w-full mx-4 p-8 shadow-xl">
        {/* X button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-2 text-black">Help Us Perfect Write Our Heart</h2>
        <p className="text-gray-600 mb-6">Join 50 beta families testing personalized poetry cards</p>

        <form
          action="https://formsubmit.co/info@writeourheart.com"
          method="POST"
          className="space-y-4"
          onSubmit={() => {
            setTimeout(() => setIsOpen(false), 1000)
          }}
        >
          <input
            type="email"
            name="email"
            placeholder="Your email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/20 outline-none text-black"
          />
          <input
            type="text"
            name="name"
            placeholder="First name"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/20 outline-none text-black"
          />
          <button
            type="submit"
            className="w-full bg-[#F59E0B] text-white py-3 rounded-lg font-semibold hover:bg-[#D97706] transition"
          >
            Reserve My Beta Spot
          </button>
        </form>

        <p className="text-sm text-gray-500 text-center mt-4">
          Beta testers get founding member pricing locked in forever + 2 free cards
        </p>
      </div>
    </div>
  )
}
