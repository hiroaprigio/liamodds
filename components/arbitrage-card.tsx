import { Button } from "@/components/ui/button"

interface Bet {
  sportsbook: string
  line: string
  odds: string
  stake: string
  payout: string
}

interface ArbitrageCardProps {
  matchup: {
    team1: string
    team2: string
    market: string
    logo: string
  }
  datetime: string
  roi: string
  profit: string
  bets: Bet[]
}

export function ArbitrageCard({ matchup, datetime, roi, profit, bets }: ArbitrageCardProps) {
  return (
    <div className="rounded-lg border border-[#2a2a2a] bg-[#111] p-6">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-[#1a1a1a] text-2xl">{matchup.logo}</div>
          <div>
            <h3 className="font-semibold text-white">
              {matchup.team1} @ {matchup.team2}
            </h3>
            <p className="text-sm text-gray-400">{matchup.market}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">{datetime}</p>
          <p className="text-lg font-bold text-green-400">
            {profit} • {roi}
          </p>
        </div>
      </div>

      {/* Bets */}
      <div className="space-y-3">
        {bets.map((bet, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-br from-purple-500 to-blue-500">
                <span className="text-xs font-bold text-white">{bet.sportsbook.substring(0, 2).toUpperCase()}</span>
              </div>
              <div>
                <p className="font-semibold text-white">{bet.sportsbook}</p>
              </div>
              <div className="ml-8">
                <p className="text-sm text-gray-400">{bet.line}</p>
                <p className="font-semibold text-cyan-400">{bet.odds}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm text-gray-400">Stake</p>
                <p className="font-semibold text-white">{bet.stake}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Payout</p>
                <p className="font-semibold text-green-400">{bet.payout}</p>
              </div>
              <Button className="bg-cyan-600 text-white hover:bg-cyan-700">Bet</Button>
            </div>
          </div>
        ))}

        {/* Place Both Button */}
        {bets.length === 2 && (
          <div className="flex justify-end pt-2">
            <Button className="gap-2 bg-cyan-500 text-white hover:bg-cyan-600">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Place Both
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
