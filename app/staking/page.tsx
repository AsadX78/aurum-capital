import { Lock, ShieldCheck, Coins } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { stakes } from "@/lib/data"

export const metadata = { title: "Staking — Aurum Capital" }

const riskColor = { Low: "success", Medium: "gold", High: "danger" } as const

export default function StakingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <Badge variant="gold">Yield engine</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Stake and earn, transparently</h1>
        <p className="mt-4 text-muted-foreground">Put idle assets to work with on-chain-verifiable rewards. Lockups and rates shown are illustrative demo values.</p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stakes.map((s) => (
          <Card key={s.symbol} className="glass border-white/10">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-500/15 text-sm font-bold text-gold-300">{s.symbol}</div>
                <div>
                  <CardTitle className="text-base">{s.name}</CardTitle>
                  <div className="text-xs text-muted-foreground">{s.symbol}</div>
                </div>
              </div>
              <Badge variant={riskColor[s.risk]}>{s.risk}</Badge>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-3xl font-bold gradient-text">{s.apy}%</div>
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">APY</div>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <div className="flex items-center gap-1 justify-end"><Lock className="h-3.5 w-3.5" /> {s.lockup}</div>
                </div>
              </div>
              <button className="mt-5 w-full rounded-md bg-gold-500 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-gold-400">Stake {s.symbol}</button>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-16 grid gap-5 sm:grid-cols-3">
        {[
          { icon: Coins, t: "Daily rewards", d: "Rewards accrue continuously and compound automatically." },
          { icon: ShieldCheck, t: "Slashing protection", d: "Diversified validators minimize slashing exposure." },
          { icon: Lock, t: "Flexible exits", d: "Most positions support instant or short lockup withdrawals." },
        ].map((f) => (
          <Card key={f.t} className="glass border-white/10">
            <CardContent className="p-6">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-gold-500/15 text-gold-300"><f.icon className="h-5 w-5" /></div>
              <h3 className="mt-4 font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
