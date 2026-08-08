import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/components/haven/layout";
import { PlaceCard } from "@/components/haven/place-card";
import { MapCanvas } from "@/components/haven/map-canvas";
import { PLACES } from "@/data/places";
import { usePreferences } from "@/lib/haven-store";
import { TIME_LABELS, TIME_ORDER, type Place, type TimeOfDay } from "@/lib/haven-types";
import { daysSince, matchPlace } from "@/lib/matching";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/explore")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search["q"] === "string" ? (search["q"] as string) : "",
  }),
  head: () => ({
    meta: [
      { title: "Explore places — Haven" },
      {
        name: "description",
        content:
          "Browse places with accessibility profiles built from community observations, ranked against your own sensory and access preferences.",
      },
      { property: "og:title", content: "Explore places — Haven" },
      {
        property: "og:description",
        content: "Filter by noise, lighting, crowding, step-free entrances and more.",
      },
    ],
  }),
  component: Explore,
});

const ENV_FILTERS = [
  { id: "quiet", label: "Quiet", test: (p: Place) => ["very_quiet", "quiet"].includes(p.profile.noise) },
  { id: "low-crowd", label: "Low crowding", test: (p: Place) => ["empty", "low"].includes(p.profile.crowd) },
  { id: "low-light", label: "Low lighting", test: (p: Place) => ["very_low", "low"].includes(p.profile.lighting) },
  { id: "seating", label: "High seating availability", test: (p: Place) => p.profile.seating === "plenty" },
  { id: "quiet-areas", label: "Has a quiet area", test: (p: Place) => p.profile.quietAreas },
];

const ACCESS_FILTERS = [
  { id: "step-free", label: "Step-free entrance", test: (p: Place) => p.profile.entrance === "step_free" },
  { id: "restroom", label: "Accessible restroom", test: (p: Place) => p.profile.restroom === "accessible" },
  { id: "elevator", label: "Elevator", test: (p: Place) => p.hasElevator },
  { id: "acc-seating", label: "Accessible seating", test: (p: Place) => p.accessibleSeating },
];

const RELIABILITY_FILTERS = [
  { id: "many", label: "Many observations", test: (p: Place) => p.observationCount >= 20 },
  { id: "recent", label: "Recently observed", test: (p: Place) => daysSince(p.lastObserved) <= 14 },
  { id: "verified", label: "Community verified", test: (p: Place) => p.communityVerified },
];

const CATEGORIES = Array.from(new Set(PLACES.map((p) => p.category)));

function Explore() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const { prefs, hasCustom } = usePreferences();
  const [query, setQuery] = useState(q);
  const [active, setActive] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [time, setTime] = useState<TimeOfDay | "any">("any");
  const [selected, setSelected] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const allFilters = [...ENV_FILTERS, ...ACCESS_FILTERS, ...RELIABILITY_FILTERS];

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PLACES.filter((p) => {
      if (
        needle &&
        ![p.name, p.category, p.area, p.city, p.description].join(" ").toLowerCase().includes(needle)
      ) {
        // allow loose word matching, e.g. "quiet cafés near Bangalore"
        const words = needle.split(/\s+/).filter((w: string) => w.length > 3);
        const hay = [p.name, p.category, p.area, p.city, p.description].join(" ").toLowerCase();
        if (!words.some((w: string) => hay.includes(w))) return false;
      }
      if (categories.length && !categories.includes(p.category)) return false;
      return active.every((id) => allFilters.find((f) => f.id === id)?.test(p) ?? true);
    })
      .map((p) => ({ place: p, score: matchPlace(p, prefs, time).score }))
      .sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
      .map((r) => r.place);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, active, categories, prefs, time]);

  const toggle = (list: string[], setList: (v: string[]) => void, id: string) =>
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const FilterGroup = ({
    title,
    items,
  }: {
    title: string;
    items: { id: string; label: string }[];
  }) => (
    <fieldset className="mt-4">
      <legend className="text-sm font-semibold">{title}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((f) => {
          const on = active.includes(f.id);
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(active, setActive, f.id)}
              className={cn(
                "min-h-10 rounded-full border px-3 text-sm",
                on
                  ? "border-primary bg-primary font-medium text-primary-foreground"
                  : "border-border bg-background hover:bg-surface",
              )}
            >
              {on ? "✓ " : ""}
              {f.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Explore places</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Results are ranked against your preferences.{" "}
        {hasCustom ? (
          <Link to="/preferences" className="underline underline-offset-4">
            Adjust your preferences
          </Link>
        ) : (
          <Link to="/preferences" className="underline underline-offset-4">
            Set your preferences to personalise these results
          </Link>
        )}
        .
      </p>

      <form
        className="mt-6 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void navigate({ to: "/explore", search: { q: query } });
        }}
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="explore-search" className="sr-only">
            Search places
          </label>
          <Input
            id="explore-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cafés, libraries, restaurants, parks..."
            className="min-h-12 rounded-full bg-card pl-12"
          />
        </div>
        <Button type="submit" className="min-h-12 rounded-full">
          Search
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-12 rounded-full bg-card lg:hidden"
          aria-expanded={showFilters}
          onClick={() => setShowFilters((s) => !s)}
        >
          <SlidersHorizontal aria-hidden="true" /> Filters
        </Button>
      </form>

      <div className={cn("mt-4 rounded-2xl border border-border bg-card p-5", !showFilters && "hidden lg:block")}>
        <h2 className="font-display text-lg font-semibold">Filters</h2>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Time of day</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["any", ...TIME_ORDER] as const).map((slot) => {
              const on = time === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTime(slot)}
                  className={cn(
                    "min-h-10 rounded-full border px-3 text-sm",
                    on
                      ? "border-primary bg-primary font-medium text-primary-foreground"
                      : "border-border bg-background hover:bg-surface",
                  )}
                >
                  {slot === "any" ? "Typical day" : TIME_LABELS[slot]}
                </button>
              );
            })}
          </div>
        </fieldset>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Place type</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const on = categories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(categories, setCategories, cat)}
                  className={cn(
                    "min-h-10 rounded-full border px-3 text-sm",
                    on
                      ? "border-primary bg-primary font-medium text-primary-foreground"
                      : "border-border bg-background hover:bg-surface",
                  )}
                >
                  {on ? "✓ " : ""}
                  {cat}
                </button>
              );
            })}
          </div>
        </fieldset>
        <FilterGroup title="Environment" items={ENV_FILTERS} />
        <FilterGroup title="Physical accessibility" items={ACCESS_FILTERS} />
        <FilterGroup title="Reliability" items={RELIABILITY_FILTERS} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {results.length} place{results.length === 1 ? "" : "s"}
            {q ? ` matching “${q}”` : ""}
            {time !== "any" ? ` · showing ${TIME_LABELS[time].toLowerCase()} conditions` : ""}
          </p>
          <ul className="mt-4 space-y-4">
            {results.map((place) => (
              <li key={place.id}>
                <PlaceCard place={place} prefs={prefs} time={time} />
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className="mt-6 rounded-2xl border border-dashed border-border p-6 text-muted-foreground">
              No places match these filters yet. Try removing a filter, or{" "}
              <Link to="/contribute" className="underline underline-offset-4">
                add an observation
              </Link>{" "}
              for a place you know.
            </p>
          )}
        </div>
        <aside className="lg:sticky lg:top-20 lg:h-[32rem]">
          <h2 className="sr-only">Map of results</h2>
          <MapCanvas
            places={results}
            prefs={prefs}
            selectedId={selected}
            onSelect={setSelected}
            className="h-80 lg:h-full"
          />
          {selected && (
            <p className="mt-3 text-sm">
              <Link to="/place/$id" params={{ id: selected }} className="underline underline-offset-4">
                Open {PLACES.find((p) => p.id === selected)?.name}
              </Link>
            </p>
          )}
        </aside>
      </div>
    </PageShell>
  );
}