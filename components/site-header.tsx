"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "/markets", label: "Markets" },
  { href: "/invest", label: "Invest" },
  { href: "/staking", label: "Staking" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [authed, setAuthed] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll)
    const sync = () => setAuthed(localStorage.getItem("aurum_auth") === "1")
    sync()
    window.addEventListener("aurum:auth", sync)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("aurum:auth", sync)
    }
  }, [])

  function logout() {
    localStorage.removeItem("aurum_auth")
    window.dispatchEvent(new Event("aurum:auth"))
    window.location.href = "/"
  }

  return (
    <header className={cn("sticky top-0 z-50 w-full transition-all", scrolled ? "glass border-b border-white/10" : "bg-transparent")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-gold-300 to-gold-500 font-bold text-ink-950">A</span>
          <span className="text-lg font-semibold tracking-tight">Aurum<span className="gradient-text">Capital</span></span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {authed ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="gold" size="sm" onClick={logout}>Sign out</Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild variant="gold" size="sm">
                <Link href="/register">Get started</Link>
              </Button>
            </>
          )}
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className="block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              {authed ? (
                <>
                  <Button asChild variant="outline" size="sm" className="flex-1"><Link href="/dashboard">Dashboard</Link></Button>
                  <Button variant="gold" size="sm" className="flex-1" onClick={logout}>Sign out</Button>
                </>
              ) : (
                <>
                  <Button asChild variant="outline" size="sm" className="flex-1"><Link href="/login">Sign in</Link></Button>
                  <Button asChild variant="gold" size="sm" className="flex-1"><Link href="/register">Get started</Link></Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
