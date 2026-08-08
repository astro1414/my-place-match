import { TIME_LABELS, TIME_ORDER, type Place, levelLabel } from "@/lib/haven-types";
import { toneForLevel } from "./indicators";
import { cn } from "@/lib/utils";

const BAR: Record<string, string> = {
  good: "bg-good-foreground/70",
  ok: "bg-caution-foreground/70",
  warn: "bg-alert-foreground/70",
  neutral: "bg-muted-foreground/40",
};

const SCALE: Record<string, string[]> = {
  noise: ["very_quiet", "quiet", "moderate", "loud", "very_loud"],
  crowd: ["empty", "low", "moderate", "crowded", "very_crowded"],
  lighting: ["very_low", "low", "moderate", "bright", "very_bright"],
  seating: ["none", "limited", "moderate", "plenty"],
};

export function TimeConditions({ place }: { place: Place }) {
  const rows = [
    { key: "noise", title: "🔊 Noise through the day" },
    { key: "crowd", title: "👥 Crowding through the day" },
    { key: "lighting", title: "💡 Lighting through the day" },
    { key: "seating", title: "🪑 Seating availability through the day" },
  ] as const;

  return (
    <div className="space-y-6">
      {rows.map((row) => (
        <div key={row.key}>
          <h3 className="text-base font-semibold">{row.title}</h3>
          <ul className="mt-2 space-y-1.5">
            {TIME_ORDER.map((slot) => {
              const value = place.byTime[slot][row.key];
              const scale = SCALE[row.key] ?? [];
              const pct = ((scale.indexOf(value) + 1) / scale.length) * 100;
              const tone = toneForLevel(row.key, value);
              return (
                <li key={slot} className="grid grid-cols-[5.5rem_1fr_7rem] items-center gap-3 text-sm">
                  <span className="text-muted-foreground">{TIME_LABELS[slot]}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                    <span
                      className={cn("block h-full rounded-full", BAR[tone])}
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                  <span className="font-medium">{levelLabel(value)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <p className="rounded-xl bg-surface p-4 text-sm text-muted-foreground">
        Community observations suggest this place is usually calmest around{" "}
        <strong className="text-foreground">{place.bestTime}</strong>. Conditions vary — this is a
        pattern, not a guarantee.
      </p>
    </div>
  );
}