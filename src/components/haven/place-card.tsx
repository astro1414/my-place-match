import { Link } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck, Clock, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LevelChip, MatchBadge } from "./indicators";
import type { Place, Preferences, TimeOfDay } from "@/lib/haven-types";
import { matchPlace, relativeDay, snapshotAt } from "@/lib/matching";
import { useSavedPlaces } from "@/lib/haven-store";

export function PlaceCard({
  place,
  prefs,
  time = "any",
}: {
  place: Place;
  prefs: Preferences;
  time?: TimeOfDay | "any";
}) {
  const { isSaved, toggle } = useSavedPlaces();
  const match = matchPlace(place, prefs, time);
  const snap = snapshotAt(place, time);
  const saved = isSaved(place.id);

  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-semibold">
            <Link to="/place/$id" params={{ id: place.id }} className="hover:underline">
              {place.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {place.category} · {place.area}, {place.city} · {place.rating.toFixed(1)}/5 overall rating
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="min-h-11 min-w-11"
          aria-pressed={saved}
          aria-label={saved ? `Remove ${place.name} from saved places` : `Save ${place.name}`}
          onClick={() => toggle(place.id)}
        >
          {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
        </Button>
      </div>

      <div className="mt-3">
        <MatchBadge score={match.score} />
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {(
          [
            ["noise", snap.noise],
            ["lighting", snap.lighting],
            ["crowd", snap.crowd],
            ["entrance", snap.entrance],
            ["seating", snap.seating],
            ["restroom", snap.restroom],
          ] as const
        ).map(([dim, value]) => (
          <li key={dim}>
            <LevelChip dimension={dim} value={value} />
          </li>
        ))}
      </ul>

      {match.results.length > 0 && (
        <ul className="mt-4 space-y-1 text-sm">
          {match.results
            .slice()
            .sort((a, b) => b.weight * (1 - b.score) - a.weight * (1 - a.score))
            .slice(0, 3)
            .map((r) => (
              <li key={r.dimension} className="flex gap-2">
                <span aria-hidden="true">{r.tone === "good" ? "✓" : r.tone === "ok" ? "•" : "⚠"}</span>
                <span className={r.tone === "warn" ? "text-alert-foreground" : "text-muted-foreground"}>
                  {r.message}
                </span>
              </li>
            ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <MessageSquare className="size-3.5" aria-hidden="true" />
          {place.observationCount} community observations
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3.5" aria-hidden="true" />
          Last observed {relativeDay(place.lastObserved)}
        </span>
        <span>Usually calmest {place.bestTime}</span>
      </div>

      <div className="mt-4">
        <Button asChild variant="secondary" className="rounded-full">
          <Link to="/place/$id" params={{ id: place.id }}>
            View accessibility profile
          </Link>
        </Button>
      </div>
    </article>
  );
}