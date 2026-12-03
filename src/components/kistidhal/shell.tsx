import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ShieldCheck, Leaf, Menu, FlaskConical, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, disclosure, footer } from "@/data/mock";
export function Brand() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="KistiDhal home">
      <span className="relative flex h-10 w-10 shadow-card items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <ShieldCheck size={23} />
        <Leaf size={12} className="absolute -right-1 -bottom-0.5 rounded-full bg-primary" />
      </span>
      <span className="flex flex-col">
        <span className="bn text-xl font-bold leading-7 text-primary">কিস্তিঢাল</span>
        <span className="text-[11px] font-medium leading-4 tracking-wide text-muted-foreground">
          KistiDhal
        </span>
      </span>
    </Link>
  );
}
export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="shell-header sticky top-0 z-40 border-b bg-card/95 backdrop-blur-md">
        <div className="container-page flex h-full items-center justify-between gap-4">
          <Brand />
          <nav className="hidden h-full lg:flex" aria-label="Main navigation">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-item ${pathname === n.to ? "active" : ""}`}
                aria-current={pathname === n.to ? "page" : undefined}
              >
                <span className="bn">{n.bn}</span>
                <span className="en">{n.en}</span>
              </Link>
            ))}
          </nav>
          <span className="hidden xl:inline-flex">
            <span className="pill border bg-background text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-low" />
              Round 1 prototype
            </span>
          </span>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto overscroll-contain">
              <SheetTitle>
                <span className="bn text-primary">কিস্তিঢাল</span>
              </SheetTitle>
              <SheetDescription>KistiDhal · Round 1 prototype</SheetDescription>
              <nav className="mt-7 flex flex-col gap-1" aria-label="Mobile navigation">
                {navItems.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    aria-current={pathname === n.to ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`drawer-link flex min-h-16 items-center justify-between rounded-xl px-4 ${pathname === n.to ? "bg-secondary text-primary" : "text-foreground"}`}
                  >
                    <span className="bilingual">
                      <span className="bn">{n.bn}</span>
                      <span className="en">{n.en}</span>
                    </span>
                    <ArrowRight size={16} />
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <div className="mock-banner">
        <FlaskConical size={13} className="shrink-0" />
        <span>{disclosure}</span>
      </div>
    </>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-primary/15 bg-card">
      <div className="container-page flex flex-col items-start justify-between gap-3 py-6 md:flex-row md:items-center">
        <span className="flex items-center gap-2 text-xs font-medium text-primary">
          <ShieldCheck size={15} />
          KistiDhal <span className="text-muted-foreground">· Climate resilience, earlier.</span>
        </span>
        <p className="max-w-prose text-left text-xs md:text-right text-muted-foreground">
          {footer}
        </p>
      </div>
    </footer>
  );
}
