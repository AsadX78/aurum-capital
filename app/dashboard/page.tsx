"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, Coins, PiggyBank } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { holdings, formatUSD } from "@/lib/data"
import { Sparkline } from "@/components/sparkline"

export default function DashboardPage() {
  const total = holdings.reduce((s, h) => s + h.amount * h.price, 0)
  const cost = holdings.reduce((s, h) => s + h.amount * h.avgCost, 0)
  const pnl = total - cost
  const pnlPct = (pnl / cost) * 100
  const positive = pnl >= 0

  const tiles = [
    { icon: Wallet, label: "Total balance", value: formatUSD(total) },
    { icon: TrendingUp, label: "Unrealized P&L", value: `${positive ? "+" : "-"}${formatUSD(Math.abs(pnl))}`, sub: `${positive ? "+" : ""}${pnlPct.toFixed(2)}%` },
    { icon: Coins, label: "Staked value", value: formatUSD(18420.55) },
    { icon: PiggyBank, label: "Available", value: formatUSD(15000) },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Portfolio</h1>
          <p className="text-sm text-muted-foreground">Welcome back to your portfolio</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm"><Link href="/markets">Buy / Sell</Link></Button>
          <Button asChild variant="gold" size="sm"><Link href="/staking">Stake</Link></Button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Card key={t.label} className="glass border-white/10">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wide text-muted-foreground">{t.label}</span>
                <t.icon className="h-4 w-4 text-gold-400" />
              </div>
              <div className="mt-2 text-xl font-bold">{t.value}</div>
              {t.sub && <div className={positive ? "text-xs text-emerald-400" : "text-xs text-red-400"}>{t.sub}</div>}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-white/10">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Holdings</CardTitle>
            <Badge variant="success">Live</Badge>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid grid-cols-12 border-b border-white/10 px-5 py-3 text-xs uppercase tracking-wide text-muted-foreground">
              <div className="col-span-3">Asset</div>
              <div className="col-span-2 text-right">Amount</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-right">Value</div>
              <div className="col-span-3 text-right">P&L</div>
            </div>
            {holdings.map((h) => {
              const value = h.amount * h.price
              const hp = (h.price - h.avgCost) * h.amount
              const hpPct = ((h.price - h.avgCost) / h.avgCost) * 100
              const up = hp >= 0
              return (
                <div key={h.symbol} className="grid grid-cols-12 items-center border-b border-white/5 px-5 py-4 text-sm last:border-0">
                  <div className="col-span-3 flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-gold-500/15 text-xs font-bold text-gold-300">{h.symbol}</div>
                    <span className="font-medium">{h.symbol}</span>
                  </div>
                  <div className="col-span-2 text-right text-muted-foreground">{h.amount}</div>
                  <div className="col-span-2 text-right">{formatUSD(h.price)}</div>
                  <div className="col-span-2 text-right font-medium">{formatUSD(value)}</div>
                  <div className={`col-span-3 flex items-center justify-end gap-1 ${up ? "text-emerald-400" : "text-red-400"}`}>
                    {up ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                    {formatUSD(Math.abs(hp))} ({hpPct.toFixed(1)}%)
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card className="border-white/10">
          <CardHeader><CardTitle>Performance</CardTitle></CardHeader>
          <CardContent>
            <Sparkline data={[100, 104, 102, 108, 107, 112, 115, 119, 124]} positive className="h-32 w-full" />
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {[["24h", "+1.8%"], ["7d", "+5.4%"], ["30d", "+12.1%"], ["YTD", "+24.6%"]].map(([l, v]) => (
                <div key={l} className="rounded-md bg-white/5 p-3">
                  <div className="text-xs text-muted-foreground">{l}</div>
                  <div className="font-semibold text-emerald-400">{v}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
