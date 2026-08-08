import { Link } from "@tanstack/react-router";
import { Bookmark, Compass, Map as MapIcon, MessageSquarePlus, User } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/explore", label: "Explore" },
  { to: "/map", label: "Map" },
  { to: "/contribute", label: "Contribute" },
  { to: "/about", label: "About" },
] as const;

const MOBILE_NAV = [
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/map", label: "Map", icon: MapIcon },
  { to: "/contribute", label: "Contribute", icon: MessageSquarePlus },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight">
          Haven
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11">
            <Link to="/saved" aria-label="Saved places">
              <Bookmark aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11">
            <Link to="/profile" aria-label="Your profile">
              <User aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild className="ml-1 hidden rounded-full sm:inline-flex">
            <Link to="/explore">Find a place</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function MobileNav() {
  return (
    <nav
      aria-label="Mobile"
      className="sticky bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur md:hidden"
    >
      <ul className="mx-auto flex max-w-md">
        {MOBILE_NAV.map(({ to, label, icon: Icon }) => (
          <li key={to} className="flex-1">
            <Link
              to={to}
              className="flex min-h-14 flex-col items-center justify-center gap-1 text-xs text-muted-foreground"
              activeProps={{ className: "text-foreground font-semibold" }}
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">Haven</p>
          <p className="mt-1 text-muted-foreground">Find spaces that fit you.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="text-muted-foreground hover:text-foreground">
              {item.label}
            </Link>
          ))}
          <Link to="/preferences" className="text-muted-foreground hover:text-foreground">
            Preferences
          </Link>
        </nav>
        <p className="text-muted-foreground">
          Haven shares community observations, not certified accessibility audits. Conditions change,
          and reports reflect one person&rsquo;s visit at one moment.
        </p>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className={wide ? "flex-1" : "mx-auto w-full max-w-6xl flex-1 px-4 py-10"}>
        {children}
      </main>
      <SiteFooter />
      <MobileNav />
    </div>
  );
}