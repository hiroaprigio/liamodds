import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

export function PremiumBanner() {
  return (
    <div className="mt-6 flex items-center justify-between rounded-lg border border-green-800/30 bg-green-950/20 p-4">
      <div className="flex items-center gap-3">
        <Zap className="h-5 w-5 text-yellow-400" />
        <p className="text-sm text-gray-300">
          Arbitrage opportunities above <span className="font-bold text-white">3% ROI</span> are only available with{" "}
          <span className="font-bold text-white">Premium</span>. Unlock{" "}
          <span className="text-green-400">higher-profit</span> bets in real time.
        </p>
      </div>
      <Button className="bg-cyan-500 text-white hover:bg-cyan-600">Unlock Higher Profits</Button>
    </div>
  )
}
