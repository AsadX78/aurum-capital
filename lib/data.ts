export interface Asset {
  symbol: string
  name: string
  price: number
  change24h: number
  marketCap: number
  volume24h: number
  spark: number[]
}

export const assets: Asset[] = [
  { symbol: "BTC", name: "Bitcoin", price: 67432.18, change24h: 2.41, marketCap: 1328000000000, volume24h: 28400000000, spark: [61, 62, 61.5, 63, 64.2, 65, 64.8, 66, 67.4] },
  { symbol: "ETH", name: "Ethereum", price: 3521.74, change24h: 3.88, marketCap: 423000000000, volume24h: 15200000000, spark: [31, 31.5, 32, 33, 33.4, 34, 34.2, 35, 35.2] },
  { symbol: "SOL", name: "Solana", price: 172.93, change24h: -1.22, marketCap: 79000000000, volume24h: 4200000000, spark: [18, 17.6, 17.9, 17.4, 17.6, 17.2, 17.3, 17.1, 17.29] },
  { symbol: "USDC", name: "USD Coin", price: 1.0, change24h: 0.01, marketCap: 34000000000, volume24h: 6100000000, spark: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
  { symbol: "XRP", name: "XRP", price: 0.6213, change24h: 5.12, marketCap: 34000000000, volume24h: 2100000000, spark: [0.55, 0.57, 0.56, 0.58, 0.59, 0.6, 0.61, 0.62, 0.621] },
  { symbol: "ADA", name: "Cardano", price: 0.4471, change24h: -2.04, marketCap: 15800000000, volume24h: 880000000, spark: [0.48, 0.47, 0.46, 0.47, 0.45, 0.45, 0.44, 0.45, 0.447] },
  { symbol: "AVAX", name: "Avalanche", price: 38.21, change24h: 4.33, marketCap: 14500000000, volume24h: 720000000, spark: [34, 34.5, 35, 35.6, 36, 36.5, 37, 37.8, 38.2] },
  { symbol: "DOT", name: "Polkadot", price: 7.12, change24h: 1.08, marketCap: 9600000000, volume24h: 410000000, spark: [6.8, 6.9, 6.85, 7, 7.05, 7, 7.1, 7.08, 7.12] },
]

export interface Holding {
  symbol: string
  name: string
  amount: number
  avgCost: number
  price: number
}

export const holdings: Holding[] = [
  { symbol: "BTC", name: "Bitcoin", amount: 0.842, avgCost: 58200, price: 67432.18 },
  { symbol: "ETH", name: "Ethereum", amount: 12.4, avgCost: 2980, price: 3521.74 },
  { symbol: "SOL", name: "Solana", amount: 210, avgCost: 142, price: 172.93 },
  { symbol: "USDC", name: "USD Coin", amount: 15000, avgCost: 1, price: 1.0 },
]

export interface Plan {
  name: string
  min: string
  apy: string
  highlight?: boolean
  features: string[]
}

export const plans: Plan[] = [
  {
    name: "Starter",
    min: "$500",
    apy: "5.2%",
    features: ["Auto-rebalancing", "Daily reporting", "Email support", "Mobile app access"],
  },
  {
    name: "Wealth",
    min: "$25,000",
    apy: "8.7%",
    highlight: true,
    features: ["Everything in Starter", "Dedicated advisor", "Tax-loss harvesting", "Priority withdrawals", "Quarterly reviews"],
  },
  {
    name: "Private",
    min: "$250,000",
    apy: "12.4%",
    features: ["Everything in Wealth", "Bespoke strategies", "OTC desk access", "24/7 concierge", "Institutional custody"],
  },
]

export interface Stake {
  symbol: string
  name: string
  apy: number
  lockup: string
  risk: "Low" | "Medium" | "High"
}

export const stakes: Stake[] = [
  { symbol: "ETH", name: "Ethereum", apy: 4.1, lockup: "Flexible", risk: "Low" },
  { symbol: "SOL", name: "Solana", apy: 7.3, lockup: "Flexible", risk: "Medium" },
  { symbol: "DOT", name: "Polkadot", apy: 11.8, lockup: "28 days", risk: "Medium" },
  { symbol: "AVAX", name: "Avalanche", apy: 9.2, lockup: "14 days", risk: "Medium" },
  { symbol: "ADA", name: "Cardano", apy: 3.6, lockup: "Flexible", risk: "Low" },
]

export function formatUSD(n: number, opts: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", ...opts }).format(n)
}

export function formatPct(n: number) {
  return `${n >= 0 ? "+" : ""}${n.toFixed(2)}%`
}
