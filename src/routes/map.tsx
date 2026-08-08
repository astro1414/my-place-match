import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/components/haven/layout";
import { MapCanvas } from "@/components/haven/map-canvas";
import { LevelChip, MatchBadge } from "@/components/haven/indicators";
import { Button } from "@/components/ui/button";
import { PLACES } from "@/data/places";
import { usePreferences } from "@/lib/haven-store";
import { matchPlace } from "@/lib/matching";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Map — Haven" },
      {
        name: "description",
        content:
          "See how nearby places match your sensory and accessibility preferences on an interactive map.",
      },
      { property: "og:title", content: "Map — Haven" },
      {
        property: "og:description",
        content: "Markers show strong, partial and low matches for your own preferences.",
      },
    ],
  }),
  component: MapPage,
});

const CATEGORIES = Array.from(new Set(PLACES.map((p) => p.category)));

function MapPage() {
  const { prefs } = usePreferences();
  const [query, setQuery] = useState("");
  const [cats, setCats] = useState<string[]>([]);
  const [stepFree, setStepFree] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const places = useMemo(
    () =>
      PLACES.filter((p) => {
        const needle = query.trim().toLowerCase();
        if (needle && !`${p.name} ${p.category} ${p.area}`.toLowerCase().includes(needle)) return false;
        if (cats.length && !cats.includes(p.category)) return false;
        if (stepFree && p.profile.entrance !== "step_free") return false;
        return true;
      }),
    [query, cats, stepFree],
  );

  const place = places.find((p) => p.id === selected) ?? null;
  const match = place ? matchPlace(place, prefs) : null;

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Map</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Markers are labelled with a word and a shape as well as colour, so the match level never
        depends on colour alone.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="min-w-56 flex-1">
          <label htmlFor="map-search" className="sr-only">
            Search the map
          </label>
          <Input
            id="map-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places on the map"
            className="min-h-12 rounded-full bg-card"
          />
        </div>
        {CATEGORIES.map((cat) => {
          const on = cats.includes(cat);
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={on}
              onClick={() => setCats(on ? cats.filter((c) => c !== cat) : [...cats, cat])}
              className={cn(
                "min-h-10 rounded-full border px-3 text-sm",
                on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
              )}
            >
              {on ? "✓ " : ""}
              {cat}
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={stepFree}
          onClick={() => setStepFree((s) => !s)}
          className={cn(
            "min-h-10 rounded-full border px-3 text-sm",
            stepFree ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
          )}
        >
          {stepFree ? "✓ " : ""}Step-free entrance
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <MapCanvas
          places={places}
          prefs={prefs}
          selectedId={selected}
          onSelect={setSelected}
          className="h-[28rem] lg:h-[36rem]"
        />
        <aside aria-live="polite" className="rounded-2xl border border-border bg-card p-5">
          {place ? (
            <>
              <h2 className="font-display text-2xl font-semibold">{place.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {place.category} · {place.area}, {place.city}
              </p>
              <div className="mt-3">
                <MatchBadge score={match?.score ?? null} />
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                <li>
                  <LevelChip dimension="noise" value={place.profile.noise} />
                </li>
                <li>
                  <LevelChip dimension="crowd" value={place.profile.crowd} />
                </li>
                <li>
                  <LevelChip dimension="entrance" value={place.profile.entrance} />
                </li>
                <li>
                  <LevelChip dimension="seating" value={place.profile.seating} />
                </li>
              </ul>
              <p className="mt-4 text-sm">{place.description}</p>
              <Button asChild className="mt-4 rounded-full">
                <Link to="/place/$id" params={{ id: place.id }}>
                  View accessibility profile
                </Link>
              </Button>
            </>
          ) : (
            <p className="text-muted-foreground">
              Select a marker to see its accessibility profile summary.
            </p>
          )}
        </aside>
      </div>
    </PageShell>
  );
}