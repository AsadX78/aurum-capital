import Link from "next/link"
import { ArrowRight, TrendingUp, PieChart, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { plans } from "@/lib/data"

export const metadata = { title: "Invest — Aurum Capital" }

const strategies = [
  { name: "Core Balanced", desc: "70% BTC/ETH, 30% altcoins. Moderate risk, long horizon.", apy: "8.7%" },
  { name: "Yield Max", desc: "Staking + lending heavy. Higher yield, higher volatility.", apy: "12.4%" },
  { name: "Capital Preserver", desc: "Stablecoin-anchored with light exposure. Low risk.", apy: "5.2%" },
]

export default function InvestPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <Badge variant="gold">Managed portfolios</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Invest on autopilot, with oversight</h1>
        <p className="mt-4 text-muted-foreground">Choose a strategy and let Aurum&apos;s quantitative engine handle allocation, rebalancing, and risk. (Demo — no real funds.)</p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {strategies.map((s) => (
          <Card key={s.name} className="glass border-white/10">
            <CardHeader>
              <CardTitle>{s.name}</CardTitle>
              <CardDescription>{s.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-text">{s.apy}</div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Target APY</div>
              <Button asChild variant="gold" className="mt-5 w-full"><Link href="/register">Invest now <ArrowRight className="ml-1" /></Link></Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-16 grid gap-5 sm:grid-cols-3">
        {[
          { icon: TrendingUp, t: "Auto-rebalancing", d: "Drift is corrected daily against your target weights." },
          { icon: PieChart, t: "Full transparency", d: "Every position and fee is visible in real time." },
          { icon: ShieldCheck, t: "Risk controls", d: "Volatility guards pause deployment in extreme conditions." },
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

      <section className="mt-16">
        <h2 className="text-2xl font-bold">Compare plans</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <Card key={p.name} className={p.highlight ? "border-gold-500/40 shadow-glow" : "border-white/10"}>
              <CardHeader>
                {p.highlight && <Badge variant="gold" className="mb-2 w-fit">Most popular</Badge>}
                <CardTitle>{p.name}</CardTitle>
                <CardDescription>Min {p.min} · Target {p.apy}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2"><span className="text-gold-400">✓</span>{f}</li>
                  ))}
                </ul>
                <Button asChild variant={p.highlight ? "gold" : "outline"} className="mt-5 w-full"><Link href="/register">Get started</Link></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
