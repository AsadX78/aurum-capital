import Link from "next/link"
import { ArrowRight, ShieldCheck, LineChart, Lock, Globe2, Wallet, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { assets, formatUSD, formatPct } from "@/lib/data"
import { Sparkline } from "@/components/sparkline"

const features = [
  { icon: ShieldCheck, title: "Institutional custody", desc: "Assets secured with multi-party computation and insured cold storage." },
  { icon: LineChart, title: "Smart portfolios", desc: "Automated strategies rebalanced by quantitative models, not guesswork." },
  { icon: Lock, title: "Bank-grade security", desc: "SOC 2 Type II, end-to-end encryption, and hardware-backed 2FA." },
  { icon: Globe2, title: "Global access", desc: "Trade and earn across 40+ markets from a single unified account." },
  { icon: Wallet, title: "Yield engine", desc: "Stake and lend with transparent, on-chain-verifiable returns." },
  { icon: BadgeCheck, title: "Full compliance", desc: "Licensed, audited, and aligned with global regulatory standards." },
]

const stats = [
  { label: "Assets under management", value: "$4.2B+" },
  { label: "Active investors", value: "180K+" },
  { label: "Markets supported", value: "40+" },
  { label: "Uptime (12 mo)", value: "99.99%" },
]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <section className="relative py-20 text-center sm:py-28">
        <Badge variant="gold" className="mx-auto mb-6">Now live in 30+ jurisdictions</Badge>
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          The gold standard for <span className="gradient-text">digital asset wealth</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Aurum Capital brings institutional rigor to crypto investing — curated portfolios, insured custody, and transparent yield, all in one elegant platform.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg"><Link href="/register">Start investing <ArrowRight className="ml-1" /></Link></Button>
          <Button asChild variant="outline" size="lg"><Link href="/markets">Explore markets</Link></Button>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} className="glass border-white/10">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold gradient-text">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{s.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-12">
        <h2 className="mb-6 text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">Live market snapshot</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {assets.slice(0, 4).map((a) => {
            const positive = a.change24h >= 0
            return (
              <Card key={a.symbol} className="glass border-white/10">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{a.symbol}</div>
                      <div className="text-xs text-muted-foreground">{a.name}</div>
                    </div>
                    <Sparkline data={a.spark} positive={positive} className="h-8 w-20" />
                  </div>
                  <div className="mt-3 text-xl font-bold">{formatUSD(a.price)}</div>
                  <div className={positive ? "text-sm text-emerald-400" : "text-sm text-red-400"}>{formatPct(a.change24h)}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to invest with confidence</h2>
          <p className="mt-4 text-muted-foreground">A complete toolkit for building, protecting, and growing digital wealth.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="glass border-white/10 transition-transform hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-gold-500/15 text-gold-300">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-16">
        <Card className="overflow-hidden border-gold-500/20 bg-gradient-to-br from-gold-500/10 to-transparent">
          <CardContent className="flex flex-col items-center gap-6 p-10 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h3 className="text-2xl font-bold">Ready to build real wealth?</h3>
              <p className="mt-2 text-muted-foreground">Open an account in minutes. No minimum to start exploring.</p>
            </div>
            <Button asChild variant="gold" size="lg"><Link href="/register">Create free account <ArrowRight className="ml-1" /></Link></Button>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
