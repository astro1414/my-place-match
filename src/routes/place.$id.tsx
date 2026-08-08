import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/haven/layout";
import { ConfidencePill, LevelChip, MatchBadge } from "@/components/haven/indicators";
import { TimeConditions } from "@/components/haven/time-conditions";
import { ObservationForm } from "@/components/haven/observation-form";
import { getPlace, PLACES } from "@/data/places";
import { usePreferences, useSavedPlaces, useObservations } from "@/lib/haven-store";
import { DIMENSION_ICONS, DIMENSION_LABELS, levelLabel, TIME_LABELS } from "@/lib/haven-types";
import { confidenceFor, matchPlace, relativeDay } from "@/lib/matching";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/place/$id")({
  loader: ({ params }) => {
    const place = getPlace(params.id);
    if (!place) throw notFound();
    return { place };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Place not found — Haven" }, { name: "robots", content: "noindex" }],
      };
    }
    const { place } = loaderData;
    const title = `${place.name} — accessibility profile | Haven`;
    const description = `${place.category} in ${place.area}, ${place.city}. Noise, lighting, crowding and access details from ${place.observationCount} community observations.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: PlaceDetail,
  notFoundComponent: PlaceNotFound,
});

function PlaceNotFound() {
  return (
    <PageShell>
      <h1 className="font-display text-3xl font-semibold">We couldn&rsquo;t find that place</h1>
      <p className="mt-2 text-muted-foreground">
        It may have been removed.{" "}
        <Link to="/explore" className="underline underline-offset-4">
          Browse all places
        </Link>
        .
      </p>
    </PageShell>
  );
}

const DIMS = ["noise", "lighting", "crowd", "seating", "entrance", "restroom", "navigation"] as const;

function PlaceDetail() {
  const { place } = Route.useLoaderData();
  const { prefs } = usePreferences();
  const { isSaved, toggle } = useSavedPlaces();
  const { observations } = useObservations(place.id);
  const match = matchPlace(place, prefs);
  const confidence = confidenceFor(place);
  const saved = isSaved(place.id);
  const nearby = PLACES.filter((p) => p.id !== place.id && p.area === place.area).slice(0, 3);

  return (
    <PageShell>
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/explore" className="underline underline-offset-4">
          Explore
        </Link>{" "}
        <span aria-hidden="true">/</span> {place.name}
      </nav>

      <header className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold">{place.name}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
            <span>{place.category}</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-4" aria-hidden="true" />
              {place.area}, {place.city}
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="size-4" aria-hidden="true" />
              {place.rating.toFixed(1)} general rating
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <MatchBadge score={match.score} />
          <Button
            variant="outline"
            className="min-h-11 rounded-full bg-card"
            aria-pressed={saved}
            onClick={() => toggle(place.id)}
          >
            {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
            {saved ? "Saved" : "Save place"}
          </Button>
        </div>
      </header>

      <p className="mt-4 max-w-3xl text-lg">{place.description}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <ConfidencePill {...confidence} />
        <div className="rounded-xl border border-border bg-surface p-3 text-sm">
          <p className="font-semibold">Best time to visit</p>
          <p className="opacity-90">
            {place.bestTime} · last observed {relativeDay(place.lastObserved)}
          </p>
        </div>
      </div>

      <section className="mt-12" aria-labelledby="match-heading">
        <h2 id="match-heading" className="font-display text-3xl font-semibold">
          How this place fits you
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Each line explains the match in words —{" "}
          <Link to="/preferences" className="underline underline-offset-4">
            change your preferences
          </Link>{" "}
          to see a different view.
        </p>
        <ul className="mt-5 space-y-3">
          {match.results.map((r) => (
            <li
              key={r.dimension}
              className={cn(
                "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border p-4",
                r.tone === "good"
                  ? "border-good-foreground/20 bg-good text-good-foreground"
                  : r.tone === "ok"
                    ? "border-caution-foreground/20 bg-caution text-caution-foreground"
                    : "border-alert-foreground/20 bg-alert text-alert-foreground",
              )}
            >
              <span aria-hidden="true" className="text-xl">
                {r.icon}
              </span>
              <span className="font-semibold">{r.label}:</span>
              <span>{r.message}</span>
            </li>
          ))}
          {match.results.length === 0 && (
            <li className="rounded-2xl border border-dashed border-border p-4 text-muted-foreground">
              You haven&rsquo;t set any priorities yet, so there is nothing to compare against.
            </li>
          )}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="profile-heading">
        <h2 id="profile-heading" className="font-display text-3xl font-semibold">
          Accessibility profile
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {DIMS.map((dim) => (
            <li key={dim} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <span aria-hidden="true">{DIMENSION_ICONS[dim]}</span>
                {DIMENSION_LABELS[dim]}
              </h3>
              <div className="mt-3">
                <LevelChip dimension={dim} value={place.profile[dim]} />
              </div>
              {place.notes[dim] && <p className="mt-3 text-sm text-muted-foreground">{place.notes[dim]}</p>}
            </li>
          ))}
          <li className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-semibold">Other details</h3>
            <ul className="mt-3 space-y-1 text-sm">
              <li>{place.profile.quietAreas ? "✓ Has a quieter area" : "✕ No distinct quiet area"}</li>
              <li>{place.hasElevator ? "✓ Elevator available" : "✕ No elevator"}</li>
              <li>{place.accessibleSeating ? "✓ Accessible seating" : "✕ No accessible seating noted"}</li>
              <li>
                {place.communityVerified
                  ? "✓ Verified by multiple community members"
                  : "• Awaiting community verification"}
              </li>
            </ul>
          </li>
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="time-heading">
        <h2 id="time-heading" className="font-display text-3xl font-semibold">
          Conditions through the day
        </h2>
        <div className="mt-5">
          <TimeConditions place={place} />
        </div>
      </section>

      <section className="mt-12" aria-labelledby="obs-heading">
        <h2 id="obs-heading" className="font-display text-3xl font-semibold">
          Community observations
        </h2>
        <ul className="mt-5 space-y-4">
          {observations.map((o) => (
            <li key={o.id} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">
                {o.author} · {TIME_LABELS[o.time]} · {relativeDay(o.date)}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                <li>
                  <LevelChip dimension="noise" value={o.noise} />
                </li>
                <li>
                  <LevelChip dimension="crowd" value={o.crowd} />
                </li>
                <li>
                  <LevelChip dimension="lighting" value={o.lighting} />
                </li>
                <li>
                  <LevelChip dimension="seating" value={o.seating} />
                </li>
              </ul>
              {o.comment && <p className="mt-3">{o.comment}</p>}
              <p className="mt-2 text-xs text-muted-foreground">
                Entrance reported as {levelLabel(o.entrance).toLowerCase()}; restroom{" "}
                {levelLabel(o.restroom).toLowerCase()}.
              </p>
            </li>
          ))}
          {observations.length === 0 && (
            <li className="rounded-2xl border border-dashed border-border p-5 text-muted-foreground">
              No observations for this place yet — yours would be the first.
            </li>
          )}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="add-obs-heading">
        <h2 id="add-obs-heading" className="font-display text-3xl font-semibold">
          Add an observation
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Report what you experienced. Observations keep this profile honest and current.
        </p>
        <div className="mt-5">
          <ObservationForm placeId={place.id} />
        </div>
      </section>

      {nearby.length > 0 && (
        <section className="mt-12" aria-labelledby="nearby-heading">
          <h2 id="nearby-heading" className="font-display text-3xl font-semibold">
            Similar places in {place.area}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {nearby.map((p) => (
              <li key={p.id} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display text-lg font-semibold">
                  <Link to="/place/$id" params={{ id: p.id }} className="hover:underline">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.category}</p>
                <div className="mt-3">
                  <MatchBadge score={matchPlace(p, prefs).score} size="sm" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  );
}