"use client"
import { X } from "lucide-react"
import { useState } from "react"

export default function BetaBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative bg-yellow-400 text-black">
      <div className="container mx-auto px-4 h-12 flex items-center justify-center text-center">
        <p className="text-sm font-medium">
          <span role="img" aria-label="rocket">
            🚀
          </span>{" "}
          Join Our Waiting List! Choose from 3 flexible plans with annual savings.
          <button
            onClick={() => window.dispatchEvent(new Event("openBetaPopup"))}
            className="ml-2 underline font-bold hover:text-gray-800"
          >
            Join Beta
          </button>
        </p>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 h-8 w-8 flex items-center justify-center hover:bg-yellow-500 rounded"
          aria-label="Close banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

// Named export for compatibility
export { BetaBanner }
