import Link from "next/link"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ArbitrageHeader() {
  return (
    <header className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
      {/* Top Navigation */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-r from-cyan-500 to-blue-500">
              <span className="text-sm font-bold text-white">OS</span>
            </div>
            <div>
              <span className="text-lg font-bold text-white">ODDS</span>
              <span className="text-lg font-normal text-white">SHOPPER</span>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#" className="text-sm text-gray-300 hover:text-white">
            Portfolio EV™ Bets
          </Link>
          <Link href="#" className="text-sm text-gray-300 hover:text-white">
            Tails™ Expert Picks
          </Link>
          <div className="flex items-center gap-1">
            <Link href="#" className="text-sm text-gray-300 hover:text-white">
              Resources
            </Link>
            <svg className="h-4 w-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="outline" className="border-gray-700 text-white hover:bg-[#1a1a1a] bg-transparent">
            Log In
          </Button>
          <Button className="bg-green-600 text-white hover:bg-green-700">Sign Up</Button>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="border-t border-[#1a1a1a]">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="flex h-12 items-center gap-6">
            <Link href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Top Bets
            </Link>
            <Link href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              My Bets
            </Link>
            <Link href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
              Portfolio Lab
            </Link>
            <Link href="#" className="flex items-center gap-2 text-sm text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Arbitrage
            </Link>
            <Link href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                />
              </svg>
              More
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
