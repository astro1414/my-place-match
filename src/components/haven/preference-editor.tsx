import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DIMENSION_ICONS,
  DIMENSION_LABELS,
  type Dimension,
  type Preferences,
  type Priority,
} from "@/lib/haven-types";

type Option = { value: string; label: string };

const OPTIONS: Record<Dimension, Option[]> = {
  noise: [
    { value: "very_quiet", label: "Very quiet" },
    { value: "quiet", label: "Quiet" },
    { value: "moderate", label: "Moderate" },
    { value: "any", label: "Doesn't matter" },
  ],
  lighting: [
    { value: "low", label: "Low lighting" },
    { value: "moderate", label: "Moderate lighting" },
    { value: "bright", label: "Bright" },
    { value: "any", label: "Doesn't matter" },
  ],
  crowd: [
    { value: "empty", label: "Very low" },
    { value: "low", label: "Low" },
    { value: "moderate", label: "Moderate" },
    { value: "crowded", label: "High" },
    { value: "any", label: "Doesn't matter" },
  ],
  entrance: [
    { value: "required", label: "Step-free required" },
    { value: "prefer", label: "Prefer step-free" },
    { value: "any", label: "Doesn't matter" },
  ],
  seating: [
    { value: "required", label: "Seating required" },
    { value: "prefer", label: "Prefer abundant seating" },
    { value: "any", label: "Doesn't matter" },
  ],
  restroom: [
    { value: "required", label: "Accessible restroom required" },
    { value: "prefer", label: "Prefer accessible restroom" },
    { value: "any", label: "Doesn't matter" },
  ],
  navigation: [
    { value: "easy", label: "Easy-to-navigate spaces preferred" },
    { value: "any", label: "Doesn't matter" },
  ],
};

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: "low", label: "Nice to have" },
  { value: "medium", label: "Important" },
  { value: "high", label: "High priority" },
];

const DIMS = Object.keys(OPTIONS) as Dimension[];

export function PreferenceEditor({
  prefs,
  onChange,
}: {
  prefs: Preferences;
  onChange: (next: Preferences) => void;
}) {
  const update = (dim: Dimension, patch: { value?: string; priority?: Priority }) => {
    const current = prefs[dim] as { value: string; priority: Priority };
    const value = patch.value ?? current.value;
    const priority =
      patch.priority ?? (value === "any" ? "off" : current.priority === "off" ? "medium" : current.priority);
    onChange({ ...prefs, [dim]: { value, priority: value === "any" ? "off" : priority } } as Preferences);
  };

  return (
    <div className="space-y-4">
      {DIMS.map((dim) => {
        const current = prefs[dim] as { value: string; priority: Priority };
        return (
          <fieldset key={dim} className="rounded-2xl border border-border bg-card p-5">
            <legend className="px-1 font-display text-lg font-semibold">
              <span aria-hidden="true">{DIMENSION_ICONS[dim]}</span> {DIMENSION_LABELS[dim]}
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {OPTIONS[dim].map((opt) => {
                const active = current.value === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update(dim, { value: opt.value })}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:bg-surface",
                    )}
                  >
                    {active ? "✓ " : ""}
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {current.value !== "any" && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">How much this matters:</span>
                {PRIORITIES.map((p) => {
                  const active = current.priority === p.value;
                  return (
                    <button
                      key={p.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update(dim, { priority: p.value })}
                      className={cn(
                        "min-h-9 rounded-full border px-3 text-sm",
                        active
                          ? "border-accent bg-secondary font-semibold text-foreground"
                          : "border-border text-muted-foreground hover:bg-surface",
                      )}
                    >
                      {active ? "● " : "○ "}
                      {p.label}
                    </button>
                  );
                })}
              </div>
            )}
          </fieldset>
        );
      })}
      <p className="text-sm text-muted-foreground">
        Haven uses these to personalise match scores. Two people can get very different scores for the
        same place — that is the point.
      </p>
      <Button
        type="button"
        variant="ghost"
        className="rounded-full"
        onClick={() =>
          onChange(
            DIMS.reduce(
              (acc, dim) => ({ ...acc, [dim]: { value: "any", priority: "off" } }),
              {} as Preferences,
            ),
          )
        }
      >
        Clear all preferences
      </Button>
    </div>
  );
}