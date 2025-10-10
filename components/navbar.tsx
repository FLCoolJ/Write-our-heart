"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: "How It Works", href: "/how-it-works" },
    { name: "Pricing", href: "/pricing" },
    { name: "Samples", href: "/samples" },
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <nav className="bg-gray-900 border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/images/logo-symbol.png" alt="Write Our Heart Logo" width={32} height={32} />
            <span className="font-bold text-lg text-white hidden sm:inline">Write Our Heart</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-yellow-500 transition text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
            <Button
              onClick={() => window.dispatchEvent(new Event("openBetaPopup"))}
              className="bg-yellow-500 hover:bg-yellow-600 text-black"
            >
              Join Beta
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-gray-300 hover:text-yellow-500 transition text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Button
              onClick={() => {
                window.dispatchEvent(new Event("openBetaPopup"))
                setIsOpen(false)
              }}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black"
            >
              Join Beta
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}

// Named export for compatibility
export { Navbar }
