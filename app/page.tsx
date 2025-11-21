import { ArbitrageHeader } from "@/components/arbitrage-header"
import { ArbitrageFilters } from "@/components/arbitrage-filters"
import { PremiumBanner } from "@/components/premium-banner"
import { ArbitrageCard } from "@/components/arbitrage-card"

export default function ArbitragePage() {
  const arbitrageOpportunities = [
    {
      matchup: {
        team1: "Jerami Grant",
        team2: "Golden State Warriors",
        market: "Rebounds",
        logo: "🏀",
      },
      datetime: "Sat 11/22 @ 12:00am GMT-3",
      roi: "+4.3% ROI",
      profit: "+$43.06",
      bets: [
        {
          sportsbook: "HardRockNJ",
          line: "Under 3.5",
          odds: "+100",
          stake: "$521.53",
          payout: "$1,043.06",
        },
        {
          sportsbook: "FanDuel",
          line: "Over 3.5",
          odds: "-118",
          stake: "$478.47",
          payout: "$1,043.06",
        },
      ],
    },
    {
      matchup: {
        team1: "Kobe Paysour",
        team2: "Duke Blue Devils",
        market: "Total Receiving Yards",
        logo: "🏈",
      },
      datetime: "Sat 11/22 @ 05:30pm GMT-3",
      roi: "+3.0% ROI",
      profit: "+$29.88",
      bets: [
        {
          sportsbook: "HardRockNJ",
          line: "Over 49.5",
          odds: "+135",
          stake: "$438.25",
          payout: "$1,029.88",
        },
        {
          sportsbook: "ESPNBet",
          line: "Under 49.5",
          odds: "-120",
          stake: "$561.75",
          payout: "$1,029.88",
        },
      ],
    },
    {
      matchup: {
        team1: "Darius Slayton",
        team2: "Detroit Lions",
        market: "Total Receptions",
        logo: "🏈",
      },
      datetime: "Sun 11/23 @ 03:00pm GMT-3",
      roi: "+2.7% ROI",
      profit: "+$27.35",
      bets: [
        {
          sportsbook: "Bally",
          line: "Over 3.5",
          odds: "+145",
          stake: "$419.33",
          payout: "$1,027.35",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <ArbitrageHeader />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold text-white">Arbitrage Bet Finder Tool</h1>

        <ArbitrageFilters />

        <PremiumBanner />

        <div className="mt-6 space-y-4">
          {arbitrageOpportunities.map((opportunity, index) => (
            <ArbitrageCard key={index} {...opportunity} />
          ))}
        </div>
      </main>
    </div>
  )
}
