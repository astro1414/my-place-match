import { useMemo } from "react";
import { cn } from "@/lib/utils";
import type { Place, Preferences } from "@/lib/haven-types";
import { matchPlace } from "@/lib/matching";

/**
 * Placeholder map surface.
 *
 * It projects real latitude/longitude onto a schematic canvas so the marker
 * layout is geographically meaningful. Swap `project()` and the background for
 * a Mapbox / MapLibre / Google Maps layer later; the marker + selection API
 * above it does not need to change.
 */
export function MapCanvas({
  places,
  prefs,
  selectedId,
  onSelect,
  className,
}: {
  places: Place[];
  prefs: Preferences;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
}) {
  const markers = useMemo(() => {
    const lats = places.map((p) => p.lat);
    const lngs = places.map((p) => p.lng);
    const minLat = Math.min(...lats, 0);
    const maxLat = Math.max(...lats, 1);
    const minLng = Math.min(...lngs, 0);
    const maxLng = Math.max(...lngs, 1);
    return places.map((place) => {
      const score = matchPlace(place, prefs).score;
      return {
        place,
        score,
        x: 8 + ((place.lng - minLng) / (maxLng - minLng || 1)) * 84,
        y: 90 - ((place.lat - minLat) / (maxLat - minLat || 1)) * 80,
      };
    });
  }, [places, prefs]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-secondary/40",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--color-border) 70%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--color-border) 70%, transparent) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <p className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs text-muted-foreground">
        Schematic map preview · real map provider not yet connected
      </p>
      <ul className="absolute inset-0">
        {markers.map(({ place, score, x, y }) => {
          const tone =
            score === null ? "neutral" : score >= 80 ? "good" : score >= 60 ? "ok" : "warn";
          const shape = tone === "good" ? "●" : tone === "ok" ? "◐" : tone === "warn" ? "○" : "◇";
          const word =
            tone === "good"
              ? "Strong match"
              : tone === "ok"
                ? "Partial match"
                : tone === "warn"
                  ? "Low match"
                  : "No preferences set";
          return (
            <li key={place.id} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
              <button
                type="button"
                onClick={() => onSelect?.(place.id)}
                aria-pressed={selectedId === place.id}
                className={cn(
                  "-translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-[var(--shadow-soft)] transition-transform hover:scale-105",
                  tone === "good" && "border-good-foreground/30 bg-good text-good-foreground",
                  tone === "ok" && "border-caution-foreground/30 bg-caution text-caution-foreground",
                  tone === "warn" && "border-alert-foreground/30 bg-alert text-alert-foreground",
                  tone === "neutral" && "border-border bg-card text-foreground",
                  selectedId === place.id && "ring-2 ring-ring",
                )}
              >
                <span aria-hidden="true">{shape} </span>
                {place.name}
                <span className="sr-only">
                  . {word}
                  {score !== null ? `, ${score} percent match` : ""}
                </span>
                {score !== null && <span aria-hidden="true"> · {score}%</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <ul className="absolute bottom-3 left-3 flex flex-wrap gap-2 text-xs">
        <li className="rounded-full bg-good px-2 py-1 text-good-foreground">● Strong match</li>
        <li className="rounded-full bg-caution px-2 py-1 text-caution-foreground">◐ Partial match</li>
        <li className="rounded-full bg-alert px-2 py-1 text-alert-foreground">○ Low match</li>
      </ul>
    </div>
  );
}