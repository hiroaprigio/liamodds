"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RefreshCw, Save } from "lucide-react"

export function ArbitrageFilters() {
  const [wager, setWager] = useState("1000")
  const [autoRefresh, setAutoRefresh] = useState(false)

  return (
    <div className="space-y-4">
      {/* Top Filter Row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Wager Input */}
        <div className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#111] px-4 py-2">
          <span className="text-sm text-gray-400">$</span>
          <input
            type="text"
            value={wager}
            onChange={(e) => setWager(e.target.value)}
            className="w-20 bg-transparent text-sm text-white outline-none"
          />
          <span className="ml-2 text-sm text-gray-400">Wager</span>
          <svg className="ml-1 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* State Selector */}
        <div className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#111] px-4 py-2">
          <span className="text-sm text-gray-400">State</span>
          <span className="text-sm text-white">New Jersey</span>
          <svg className="ml-1 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Sportsbooks */}
        <div className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#111] px-4 py-2">
          <span className="text-sm text-gray-400">Sportsbooks</span>
          <span className="text-sm text-white">All</span>
          <svg className="ml-1 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>

        {/* Offer Type */}
        <div className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#111] px-4 py-2">
          <span className="text-sm text-gray-400">Offer Type</span>
          <span className="text-sm text-white">All</span>
          <svg className="ml-1 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Bottom Filter Row */}
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" className="border-[#2a2a2a] bg-[#111] text-white hover:bg-[#1a1a1a]">
          Arbs Only
        </Button>
        <Button variant="outline" className="border-[#2a2a2a] bg-[#111] text-white hover:bg-[#1a1a1a]">
          Low Hold
        </Button>
        <Button variant="outline" className="border-[#2a2a2a] bg-[#111] text-white hover:bg-[#1a1a1a]">
          Standard
        </Button>
        <Button variant="outline" className="border-[#2a2a2a] bg-[#111] text-white hover:bg-[#1a1a1a]">
          Live
        </Button>

        <Button variant="ghost" className="gap-2 text-gray-400 hover:text-white">
          <Save className="h-4 w-4" />
          Save Filters
        </Button>

        <Button
          variant="outline"
          className="gap-2 border-[#2a2a2a] bg-[#111] text-cyan-400 hover:bg-[#1a1a1a]"
          onClick={() => setAutoRefresh(!autoRefresh)}
        >
          Auto Refresh
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Button>

        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <RefreshCw className="h-4 w-4" />
        </Button>

        <span className="ml-auto text-sm text-gray-400">Last Updated: 18m ago</span>
      </div>
    </div>
  )
}
