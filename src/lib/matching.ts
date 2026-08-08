import {
  type Dimension,
  DIMENSION_ICONS,
  DIMENSION_LABELS,
  type Place,
  type Preferences,
  type Priority,
  type TimeOfDay,
  levelLabel,
} from "./haven-types";

const WEIGHT: Record<Priority, number> = { off: 0, low: 1, medium: 2, high: 3 };

const NOISE_IDX = ["very_quiet", "quiet", "moderate", "loud", "very_loud"];
const LIGHT_IDX = ["very_low", "low", "moderate", "bright", "very_bright"];
const CROWD_IDX = ["empty", "low", "moderate", "crowded", "very_crowded"];

export type DimensionResult = {
  dimension: Dimension;
  icon: string;
  label: string;
  score: number;
  weight: number;
  actual: string;
  message: string;
  tone: "good" | "ok" | "warn";
};

export type MatchResult = {
  score: number | null;
  results: DimensionResult[];
};

export type PlaceSnapshot = Place["profile"];

export function snapshotAt(place: Place, time?: TimeOfDay | "any"): PlaceSnapshot {
  if (!time || time === "any") return place.profile;
  const slice = place.byTime[time];
  return { ...place.profile, ...slice };
}

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

export function matchPlace(
  place: Place,
  prefs: Preferences,
  time: TimeOfDay | "any" = "any",
): MatchResult {
  const snap = snapshotAt(place, time);
  const results: DimensionResult[] = [];

  const add = (
    dimension: Dimension,
    priority: Priority,
    score: number,
    actual: string,
    message: string,
  ) => {
    const weight = WEIGHT[priority];
    if (weight === 0) return;
    results.push({
      dimension,
      icon: DIMENSION_ICONS[dimension],
      label: DIMENSION_LABELS[dimension],
      score: clamp01(score),
      weight,
      actual,
      message,
      tone: score >= 0.85 ? "good" : score >= 0.5 ? "ok" : "warn",
    });
  };

  // Noise — quieter than asked is never a penalty.
  if (prefs.noise.value !== "any") {
    const target = NOISE_IDX.indexOf(prefs.noise.value);
    const actual = NOISE_IDX.indexOf(snap.noise);
    const score = 1 - Math.max(0, actual - target) / 3;
    add(
      "noise",
      prefs.noise.priority,
      score,
      levelLabel(snap.noise),
      score >= 0.85
        ? `Reported as ${levelLabel(snap.noise).toLowerCase()} — matches your noise preference`
        : `Reported as ${levelLabel(snap.noise).toLowerCase()}, louder than you asked for`,
    );
  }

  if (prefs.lighting.value !== "any") {
    const target = LIGHT_IDX.indexOf(prefs.lighting.value);
    const actual = LIGHT_IDX.indexOf(snap.lighting);
    const score = 1 - Math.abs(actual - target) / 3;
    add(
      "lighting",
      prefs.lighting.priority,
      score,
      levelLabel(snap.lighting),
      score >= 0.85
        ? `${levelLabel(snap.lighting)} lighting, close to your preference`
        : actual > target
          ? `Lighting may be brighter than you prefer (${levelLabel(snap.lighting).toLowerCase()})`
          : `Lighting may be dimmer than you prefer (${levelLabel(snap.lighting).toLowerCase()})`,
    );
  }

  if (prefs.crowd.value !== "any") {
    const target = CROWD_IDX.indexOf(prefs.crowd.value);
    const actual = CROWD_IDX.indexOf(snap.crowd);
    const score = 1 - Math.max(0, actual - target) / 3;
    add(
      "crowd",
      prefs.crowd.priority,
      score,
      levelLabel(snap.crowd),
      score >= 0.85
        ? `${levelLabel(snap.crowd)} crowding reported`
        : `Often busier than you prefer (${levelLabel(snap.crowd).toLowerCase()})`,
    );
  }

  if (prefs.entrance.value !== "any") {
    const required = prefs.entrance.value === "required";
    const table: Record<string, number> = required
      ? { step_free: 1, some_steps: 0, stairs_only: 0, unknown: 0.25 }
      : { step_free: 1, some_steps: 0.5, stairs_only: 0.15, unknown: 0.5 };
    const score = table[snap.entrance] ?? 0.3;
    add(
      "entrance",
      prefs.entrance.priority,
      score,
      levelLabel(snap.entrance),
      snap.entrance === "step_free"
        ? "Community reports a step-free entrance"
        : snap.entrance === "unknown"
          ? "Entrance accessibility has not been reported yet"
          : `Entrance reported as ${levelLabel(snap.entrance).toLowerCase()}`,
    );
  }

  if (prefs.seating.value !== "any") {
    const required = prefs.seating.value === "required";
    const table: Record<string, number> = required
      ? { plenty: 1, moderate: 0.7, limited: 0.3, none: 0 }
      : { plenty: 1, moderate: 0.75, limited: 0.4, none: 0.1 };
    const score = table[snap.seating] ?? 0.4;
    add(
      "seating",
      prefs.seating.priority,
      score,
      levelLabel(snap.seating),
      score >= 0.85
        ? "Plenty of seating reported"
        : `Seating reported as ${levelLabel(snap.seating).toLowerCase()}`,
    );
  }

  if (prefs.restroom.value !== "any") {
    const required = prefs.restroom.value === "required";
    const table: Record<string, number> = required
      ? { accessible: 1, not_accessible: 0, unknown: 0.25 }
      : { accessible: 1, not_accessible: 0.2, unknown: 0.5 };
    const score = table[snap.restroom] ?? 0.3;
    add(
      "restroom",
      prefs.restroom.priority,
      score,
      levelLabel(snap.restroom),
      snap.restroom === "accessible"
        ? "An accessible restroom has been reported"
        : snap.restroom === "unknown"
          ? "No restroom reports yet for this place"
          : "Community reports the restroom is not accessible",
    );
  }

  if (prefs.navigation.value !== "any") {
    const table: Record<string, number> = { easy: 1, moderate: 0.6, complex: 0.2 };
    const score = table[snap.navigation] ?? 0.5;
    add(
      "navigation",
      prefs.navigation.priority,
      score,
      levelLabel(snap.navigation),
      score >= 0.85
        ? "Described as easy to move around"
        : `Layout described as ${levelLabel(snap.navigation).toLowerCase()}`,
    );
  }

  const totalWeight = results.reduce((sum, r) => sum + r.weight, 0);
  if (totalWeight === 0) return { score: null, results };
  const weighted = results.reduce((sum, r) => sum + r.score * r.weight, 0) / totalWeight;
  return { score: Math.round(weighted * 100), results };
}

export type Confidence = {
  level: "high" | "moderate" | "limited";
  label: string;
  detail: string;
};

export function confidenceFor(place: Place): Confidence {
  const days = daysSince(place.lastObserved);
  if (place.observationCount >= 20 && days <= 30) {
    return {
      level: "high",
      label: "High confidence",
      detail: `Based on ${place.observationCount} observations, most of them recent`,
    };
  }
  if (place.observationCount >= 6) {
    return {
      level: "moderate",
      label: "Moderate confidence",
      detail: `Based on ${place.observationCount} observations${days > 60 ? " — some may be outdated" : ""}`,
    };
  }
  return {
    level: "limited",
    label: "Limited information",
    detail: `Only ${place.observationCount} observation${place.observationCount === 1 ? "" : "s"} available so far`,
  };
}

export function daysSince(iso: string) {
  const then = new Date(iso + "T00:00:00Z").getTime();
  return Math.max(0, Math.round((Date.now() - then) / 86400000));
}

export function relativeDay(iso: string) {
  const d = daysSince(iso);
  if (d === 0) return "today";
  if (d === 1) return "yesterday";
  if (d < 31) return `${d} days ago`;
  if (d < 365) return `${Math.round(d / 30)} months ago`;
  return "over a year ago";
}