import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { PLACES } from "@/data/places";
import { useObservations, useProfile } from "@/lib/haven-store";
import type { Observation, TimeOfDay } from "@/lib/haven-types";

const schema = z.object({
  placeId: z.string().min(1, "Please choose a place."),
  date: z.string().min(1, "Please add the date of your visit."),
  comment: z.string().max(400, "Please keep the comment under 400 characters.").optional(),
});

const GROUPS = [
  {
    key: "time",
    label: "Approximate time",
    options: [
      ["morning", "Morning"],
      ["afternoon", "Afternoon"],
      ["evening", "Evening"],
      ["night", "Night"],
    ],
  },
  {
    key: "noise",
    label: "🔊 Noise",
    options: [
      ["very_quiet", "Very quiet"],
      ["quiet", "Quiet"],
      ["moderate", "Moderate"],
      ["loud", "Loud"],
      ["very_loud", "Very loud"],
    ],
  },
  {
    key: "lighting",
    label: "💡 Lighting",
    options: [
      ["very_low", "Very low"],
      ["low", "Low"],
      ["moderate", "Moderate"],
      ["bright", "Bright"],
      ["very_bright", "Very bright"],
    ],
  },
  {
    key: "crowd",
    label: "👥 Crowding",
    options: [
      ["empty", "Empty"],
      ["low", "Low"],
      ["moderate", "Moderate"],
      ["crowded", "Crowded"],
      ["very_crowded", "Very crowded"],
    ],
  },
  {
    key: "seating",
    label: "🪑 Seating",
    options: [
      ["none", "None"],
      ["limited", "Limited"],
      ["moderate", "Moderate"],
      ["plenty", "Plenty"],
    ],
  },
  {
    key: "entrance",
    label: "🚪 Entrance",
    options: [
      ["step_free", "Step-free"],
      ["some_steps", "Some steps"],
      ["stairs_only", "Stairs only"],
      ["unknown", "Unknown"],
    ],
  },
  {
    key: "restroom",
    label: "🚻 Restroom",
    options: [
      ["accessible", "Accessible"],
      ["not_accessible", "Not accessible"],
      ["unknown", "Unknown"],
    ],
  },
] as const;

type FormState = {
  placeId: string;
  date: string;
  time: string;
  noise: string;
  lighting: string;
  crowd: string;
  seating: string;
  entrance: string;
  restroom: string;
  comment: string;
};

export function ObservationForm({ placeId }: { placeId?: string }) {
  const { add } = useObservations();
  const { profile } = useProfile();
  const [form, setForm] = useState<FormState>({
    placeId: placeId ?? "",
    date: new Date().toISOString().slice(0, 10),
    time: "morning",
    noise: "moderate",
    lighting: "moderate",
    crowd: "moderate",
    seating: "moderate",
    entrance: "unknown",
    restroom: "unknown",
    comment: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (key: keyof FormState, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        next[String(i.path[0])] = i.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    add({
      placeId: form.placeId,
      author: profile.name || "Anonymous",
      date: form.date,
      time: form.time as TimeOfDay,
      noise: form.noise as Observation["noise"],
      lighting: form.lighting as Observation["lighting"],
      crowd: form.crowd as Observation["crowd"],
      seating: form.seating as Observation["seating"],
      entrance: form.entrance as Observation["entrance"],
      restroom: form.restroom as Observation["restroom"],
      ...(form.comment ? { comment: form.comment } : {}),
    });
    toast.success("Thank you — your observation was added.");
    setForm((f) => ({ ...f, comment: "" }));
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      {!placeId && (
        <div>
          <label htmlFor="obs-place" className="text-sm font-medium">
            Which place did you visit?
          </label>
          <select
            id="obs-place"
            value={form.placeId}
            onChange={(e) => set("placeId", e.target.value)}
            className="mt-2 min-h-11 w-full rounded-xl border border-input bg-background px-3 text-sm"
          >
            <option value="">Choose a place…</option>
            {PLACES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.area}
              </option>
            ))}
          </select>
          {errors["placeId"] && (
            <p role="alert" className="mt-1 text-sm text-alert-foreground">
              {errors["placeId"]}
            </p>
          )}
        </div>
      )}

      <div className="max-w-xs">
        <label htmlFor="obs-date" className="text-sm font-medium">
          Date of visit
        </label>
        <Input
          id="obs-date"
          type="date"
          value={form.date}
          max={new Date().toISOString().slice(0, 10)}
          onChange={(e) => set("date", e.target.value)}
          className="mt-2 min-h-11 bg-background"
        />
        {errors["date"] && (
          <p role="alert" className="mt-1 text-sm text-alert-foreground">
            {errors["date"]}
          </p>
        )}
      </div>

      {GROUPS.map((group) => (
        <fieldset key={group.key}>
          <legend className="text-sm font-medium">{group.label}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {group.options.map(([value, label]) => {
              const active = form[group.key] === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => set(group.key, value)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-sm",
                    active
                      ? "border-primary bg-primary font-medium text-primary-foreground"
                      : "border-border bg-background hover:bg-surface",
                  )}
                >
                  {active ? "✓ " : ""}
                  {label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div>
        <label htmlFor="obs-comment" className="text-sm font-medium">
          Anything else? (optional)
        </label>
        <Textarea
          id="obs-comment"
          value={form.comment}
          maxLength={400}
          rows={3}
          onChange={(e) => set("comment", e.target.value)}
          placeholder="Very quiet around 10 AM but became crowded after 5 PM."
          className="mt-2 bg-background"
        />
        {errors["comment"] && (
          <p role="alert" className="mt-1 text-sm text-alert-foreground">
            {errors["comment"]}
          </p>
        )}
      </div>

      <Button type="submit" className="rounded-full">
        Share your experience
      </Button>
      <p className="text-xs text-muted-foreground">
        Observations describe one visit at one time. Haven never publishes them as certified facts.
      </p>
    </form>
  );
}