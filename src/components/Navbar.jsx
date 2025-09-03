"use client"

import React from "react"
import { Link } from "../router.jsx"

export default function Navbar({ children }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-md bg-blue-600" aria-hidden="true"></div>
          <Link to="/" className="text-lg font-semibold text-gray-900">
            DesignTools
          </Link>
        </div>

        {/* Desktop nav injected by parent */}
        {children}

        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}

function MobileMenu() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="relative">
      <button
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        Menu
      </button>
      {open && (
        <div
          id="mobile-menu"
          className="absolute right-0 mt-2 w-40 rounded-md border border-gray-200 bg-white p-2 shadow-md"
        >
          <nav className="flex flex-col items-stretch gap-1">
            <Link to="/" className="rounded px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              Home
            </Link>
            <Link to="/templates" className="rounded px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              Templates
            </Link>
            <Link to="/tools" className="rounded px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              Tools
            </Link>
          </nav>
        </div>
      )}
    </div>
  )
}
