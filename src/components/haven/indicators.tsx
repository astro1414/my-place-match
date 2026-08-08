import { cn } from "@/lib/utils";
import { DIMENSION_ICONS, type Dimension, levelLabel } from "@/lib/haven-types";

export type Tone = "good" | "ok" | "warn" | "neutral";

const TONE_CLASS: Record<Tone, string> = {
  good: "bg-good text-good-foreground border-good-foreground/20",
  ok: "bg-caution text-caution-foreground border-caution-foreground/20",
  warn: "bg-alert text-alert-foreground border-alert-foreground/20",
  neutral: "bg-muted text-muted-foreground border-border",
};

const TONE_WORD: Record<Tone, string> = {
  good: "Good fit",
  ok: "Mixed",
  warn: "Likely issue",
  neutral: "Not reported",
};

/** Level ranking used only to pick a supporting shape/word — never colour alone. */
export function toneForLevel(dimension: Dimension, value: string): Tone {
  const good: Record<string, string[]> = {
    noise: ["very_quiet", "quiet"],
    lighting: ["low", "moderate"],
    crowd: ["empty", "low"],
    seating: ["plenty"],
    entrance: ["step_free"],
    restroom: ["accessible"],
    navigation: ["easy"],
  };
  const warn: Record<string, string[]> = {
    noise: ["loud", "very_loud"],
    lighting: ["very_bright"],
    crowd: ["crowded", "very_crowded"],
    seating: ["none"],
    entrance: ["stairs_only"],
    restroom: ["not_accessible"],
    navigation: ["complex"],
  };
  if (value === "unknown") return "neutral";
  if (good[dimension]?.includes(value)) return "good";
  if (warn[dimension]?.includes(value)) return "warn";
  return "ok";
}

export function LevelChip({
  dimension,
  value,
  className,
}: {
  dimension: Dimension;
  value: string;
  className?: string;
}) {
  const tone = toneForLevel(dimension, value);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm font-medium",
        TONE_CLASS[tone],
        className,
      )}
    >
      <span aria-hidden="true">{DIMENSION_ICONS[dimension]}</span>
      <span className="sr-only">
        {dimension}: {levelLabel(value)}. {TONE_WORD[tone]}.
      </span>
      <span aria-hidden="true">{levelLabel(value)}</span>
    </span>
  );
}

export function MatchBadge({ score, size = "md" }: { score: number | null; size?: "sm" | "md" }) {
  if (score === null) {
    return (
      <span className="rounded-full border border-dashed border-border px-3 py-1 text-sm text-muted-foreground">
        Set preferences to see your match
      </span>
    );
  }
  const tone: Tone = score >= 80 ? "good" : score >= 60 ? "ok" : "warn";
  const word = score >= 80 ? "Strong match" : score >= 60 ? "Partial match" : "Low match";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border font-semibold",
        TONE_CLASS[tone],
        size === "md" ? "px-3 py-1.5 text-sm" : "px-2.5 py-1 text-xs",
      )}
    >
      {score}% match
      <span className="font-normal opacity-80">· {word}</span>
    </span>
  );
}

export function ConfidencePill({
  level,
  label,
  detail,
}: {
  level: "high" | "moderate" | "limited";
  label: string;
  detail: string;
}) {
  const tone: Tone = level === "high" ? "good" : level === "moderate" ? "ok" : "warn";
  return (
    <div className={cn("rounded-xl border p-3 text-sm", TONE_CLASS[tone])}>
      <p className="font-semibold">{label}</p>
      <p className="opacity-90">{detail}</p>
    </div>
  );
}