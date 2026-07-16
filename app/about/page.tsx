import { ShieldCheck, BadgeCheck, Globe2, Lock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export const metadata = { title: "About — Aurum Capital" }

export default function AboutPage() {
  const values = [
    { icon: ShieldCheck, t: "Trust first", d: "We earn it through audits, insurance, and radical transparency." },
    { icon: BadgeCheck, t: "Regulatory by design", d: "Licensed and aligned with global compliance frameworks." },
    { icon: Globe2, t: "Access for all", d: "Institutional quality investing, available to everyone." },
    { icon: Lock, t: "Security obsession", d: "Your assets, your keys, protected at every layer." },
  ]
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Building the future of digital wealth</h1>
        <p className="mt-4 text-muted-foreground">Aurum Capital was founded to bring the discipline of traditional finance to the speed of crypto — without sacrificing safety or simplicity.</p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {values.map((v) => (
          <Card key={v.t} className="glass border-white/10">
            <CardContent className="p-6">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-gold-500/15 text-gold-300"><v.icon className="h-5 w-5" /></div>
              <h3 className="mt-4 text-lg font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-12 border-gold-500/20 bg-gradient-to-br from-gold-500/10 to-transparent">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold">Our numbers</h2>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[["$4.2B+", "AUM"], ["180K+", "Investors"], ["40+", "Markets"], ["99.99%", "Uptime"]].map(([v, l]) => (
              <div key={l}>
                <div className="text-2xl font-bold gradient-text">{v}</div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <p className="mt-8 text-center text-xs text-muted-foreground/70">Aurum Capital Technologies Ltd. is a demo project. Figures shown are illustrative.</p>
    </div>
  )
}
