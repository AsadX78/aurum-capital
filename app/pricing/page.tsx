import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { plans } from "@/lib/data"

export const metadata = { title: "Pricing — Aurum Capital" }

export default function PricingPage() {
  const faqs = [
    { q: "Is there a management fee?", a: "A flat 0.5% annual advisory fee, deducted from yield — never from principal." },
    { q: "Can I withdraw anytime?", a: "Flexible-tier strategies allow instant withdrawals; managed plans follow their stated liquidity window." },
    { q: "Are returns guaranteed?", a: "No. All targets are illustrative. Crypto is volatile and principal can fluctuate." },
  ]
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, transparent pricing</h1>
        <p className="mt-4 text-muted-foreground">No hidden fees. Pay only for the tier of service you use.</p>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.name} className={p.highlight ? "border-gold-500/40 shadow-glow" : "border-white/10"}>
            <CardHeader>
              {p.highlight && <Badge variant="gold" className="mb-2 w-fit">Recommended</Badge>}
              <CardTitle className="text-xl">{p.name}</CardTitle>
              <CardDescription>From {p.min}</CardDescription>
              <div className="pt-2 text-4xl font-bold gradient-text">{p.apy}<span className="text-base font-normal text-muted-foreground"> APY</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />{f}</li>
                ))}
              </ul>
              <Button asChild variant={p.highlight ? "gold" : "outline"} className="mt-6 w-full"><Link href="/register">Choose {p.name}</Link></Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-center text-2xl font-bold">Frequently asked</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((f) => (
            <Card key={f.q} className="border-white/10">
              <CardContent className="p-5">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
