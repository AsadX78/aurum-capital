import { formatUSD, formatPct, assets } from "@/lib/data"
import { Sparkline } from "@/components/sparkline"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export const metadata = { title: "Markets — Aurum Capital" }

function fmtCompact(n: number) {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n)
}

export default function MarketsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Markets</h1>
          <p className="mt-2 text-muted-foreground">Real-time prices across the Aurum Capital universe. (Simulated demo data.)</p>
        </div>
        <Badge variant="success">Markets open</Badge>
      </div>

      <Card className="mt-8 border-white/10">
        <CardContent className="p-0">
          <div className="grid grid-cols-12 border-b border-white/10 px-5 py-3 text-xs uppercase tracking-wide text-muted-foreground">
            <div className="col-span-3">Asset</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-2 text-right">24h</div>
            <div className="col-span-2 text-right">Mkt Cap</div>
            <div className="col-span-1 text-right">Vol</div>
            <div className="col-span-2 text-right">7d</div>
          </div>
          {assets.map((a) => {
            const positive = a.change24h >= 0
            return (
              <div key={a.symbol} className="grid grid-cols-12 items-center border-b border-white/5 px-5 py-4 text-sm transition-colors last:border-0 hover:bg-white/5">
                <div className="col-span-3 flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-gold-500/15 text-xs font-bold text-gold-300">{a.symbol.slice(0, 3)}</div>
                  <div>
                    <div className="font-semibold">{a.symbol}</div>
                    <div className="text-xs text-muted-foreground">{a.name}</div>
                  </div>
                </div>
                <div className="col-span-2 text-right font-medium">{formatUSD(a.price)}</div>
                <div className={`col-span-2 text-right ${positive ? "text-emerald-400" : "text-red-400"}`}>{formatPct(a.change24h)}</div>
                <div className="col-span-2 text-right text-muted-foreground">${fmtCompact(a.marketCap)}</div>
                <div className="col-span-1 text-right text-muted-foreground">${fmtCompact(a.volume24h)}</div>
                <div className="col-span-2 flex justify-end"><Sparkline data={a.spark} positive={positive} className="h-8 w-24" /></div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
