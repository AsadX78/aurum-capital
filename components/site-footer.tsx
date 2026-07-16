import Link from "next/link"

export function SiteFooter() {
  const cols = [
    { title: "Platform", items: ["Markets", "Invest", "Staking", "Pricing", "API"] },
    { title: "Company", items: ["About", "Careers", "Press", "Blog"] },
    { title: "Legal", items: ["Terms", "Privacy", "Compliance", "Disclosures"] },
    { title: "Support", items: ["Help Center", "Contact", "Status", "Security"] },
  ]
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-gold-300 to-gold-500 font-bold text-ink-950">A</span>
              <span className="text-lg font-semibold">Aurum<span className="gradient-text">Capital</span></span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">Institutional-grade digital asset investing. Built for the long term.</p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold">{c.title}</h4>
              <ul className="mt-3 space-y-2">
                {c.items.map((i) => (
                  <li key={i}><span className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground">{i}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Aurum Capital Technologies Ltd. All rights reserved.</p>
          <p className="max-w-xl text-muted-foreground/70">Demo environment. All market data and balances are simulated for illustration only. Not financial advice.</p>
        </div>
      </div>
    </footer>
  )
}
