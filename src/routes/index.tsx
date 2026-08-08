import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/components/haven/layout";
import { AssistantPanel } from "@/components/haven/assistant-panel";
import { PLACES } from "@/data/places";
import { DIMENSION_ICONS } from "@/lib/haven-types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Haven — Find spaces that fit you" },
      {
        name: "description",
        content:
          "Discover cafés, libraries, parks and public spaces by noise, lighting, crowding and physical accessibility, using community observations.",
      },
      { property: "og:title", content: "Haven — Find spaces that fit you" },
      {
        property: "og:description",
        content:
          "Accessibility is personal. Haven shows how a place actually feels before you arrive.",
      },
    ],
  }),
  component: Index,
});

const CATEGORIES = ["Café", "Library", "Restaurant", "Park", "Museum", "Study space"];

function Index() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const search = (q: string) => {
    void navigate({ to: "/explore", search: { q } });
  };

  return (
    <PageShell>
      <section className="py-6 text-center sm:py-12">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-accent">
          Haven
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-balance font-display text-4xl font-semibold sm:text-6xl">
          Find spaces that fit you.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted-foreground">
          Discover cafés, libraries, restaurants, parks and public spaces based on the things that
          matter to you — from noise and lighting to crowd levels and physical accessibility.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="rounded-full">
            <Link to="/explore">Explore places</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full bg-card">
            <Link to="/about">How Haven works</Link>
          </Button>
        </div>
      </section>

      <section
        aria-labelledby="search-heading"
        className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
      >
        <h2 id="search-heading" className="font-display text-2xl font-semibold">
          Where do you want to go?
        </h2>
        <form
          className="mt-4 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            search(query);
          }}
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="home-search" className="sr-only">
              Search places
            </label>
            <Input
              id="home-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cafés, libraries, restaurants, parks..."
              className="min-h-13 rounded-full bg-background pl-12 text-base"
            />
          </div>
          <Button type="submit" size="lg" className="min-h-13 rounded-full">
            Search
          </Button>
        </form>
        <ul className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                type="button"
                onClick={() => search(cat)}
                className="min-h-10 rounded-full border border-border px-4 text-sm hover:bg-surface"
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-3xl font-semibold">What Haven tells you</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Instead of a single star rating, each place has an accessibility profile built from what
          visitors actually observed.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["noise", "Noise", "How loud it usually is, hour by hour."],
            ["lighting", "Lighting", "Dim, warm, harsh or daylight-bright."],
            ["crowd", "Crowding", "When it fills up and when it empties."],
            ["seating", "Seating", "How much, and whether it is fixed."],
            ["entrance", "Entrance", "Step-free, some steps, or stairs only."],
            ["restroom", "Restroom", "Whether an accessible restroom was found."],
            ["navigation", "Navigation", "How easy the layout is to move through."],
          ].map(([key, title, copy]) => (
            <li key={key} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-2xl" aria-hidden="true">
                {DIMENSION_ICONS[key as keyof typeof DIMENSION_ICONS]}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{copy}</p>
            </li>
          ))}
          <li className="rounded-2xl border border-dashed border-border bg-surface p-5">
            <h3 className="text-lg font-semibold">And when to go</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Conditions change through the day. Haven shows the pattern, not just a snapshot.
            </p>
          </li>
        </ul>
      </section>

      <section className="mt-14">
        <AssistantPanel />
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold">Recently observed places</h2>
          <Link to="/explore" className="text-sm font-medium underline underline-offset-4">
            See all {PLACES.length} places
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLACES.slice(0, 3).map((place) => (
            <li key={place.id} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-display text-xl font-semibold">
                <Link to="/place/$id" params={{ id: place.id }} className="hover:underline">
                  {place.name}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {place.category} · {place.area}
              </p>
              <p className="mt-3 text-sm">{place.description}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                {place.observationCount} community observations
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12">
        <h2 className="font-display text-3xl font-semibold">Accessibility should be personal.</h2>
        <p className="mt-3 max-w-2xl text-primary-foreground/85">
          A place doesn&rsquo;t have to be &ldquo;accessible&rdquo; to everyone to be the right place
          for you. Haven helps you understand the environment before you arrive.
        </p>
        <Button asChild size="lg" variant="secondary" className="mt-6 rounded-full">
          <Link to="/explore">Explore Haven</Link>
        </Button>
      </section>
    </PageShell>
  );
}
