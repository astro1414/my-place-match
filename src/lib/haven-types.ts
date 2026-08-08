export type NoiseLevel = "very_quiet" | "quiet" | "moderate" | "loud" | "very_loud";
export type LightingLevel = "very_low" | "low" | "moderate" | "bright" | "very_bright";
export type CrowdLevel = "empty" | "low" | "moderate" | "crowded" | "very_crowded";
export type SeatingLevel = "none" | "limited" | "moderate" | "plenty";
export type EntranceLevel = "step_free" | "some_steps" | "stairs_only" | "unknown";
export type RestroomLevel = "accessible" | "not_accessible" | "unknown";
export type NavigationLevel = "easy" | "moderate" | "complex";

export type TimeOfDay = "morning" | "noon" | "afternoon" | "evening" | "night";

export const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: "Morning",
  noon: "Noon",
  afternoon: "Afternoon",
  evening: "Evening",
  night: "Night",
};

export const TIME_ORDER: TimeOfDay[] = ["morning", "noon", "afternoon", "evening", "night"];

export type PlaceCategory =
  | "Café"
  | "Library"
  | "Restaurant"
  | "Park"
  | "Museum"
  | "Study space"
  | "Shopping center"
  | "Public building";

export type TimeSlice = {
  noise: NoiseLevel;
  crowd: CrowdLevel;
  lighting: LightingLevel;
  seating: SeatingLevel;
};

export type Observation = {
  id: string;
  placeId: string;
  author: string;
  date: string;
  time: TimeOfDay;
  noise: NoiseLevel;
  lighting: LightingLevel;
  crowd: CrowdLevel;
  seating: SeatingLevel;
  entrance: EntranceLevel;
  restroom: RestroomLevel;
  comment?: string;
};

export type Place = {
  id: string;
  name: string;
  category: PlaceCategory;
  area: string;
  city: string;
  description: string;
  rating: number;
  lat: number;
  lng: number;
  observationCount: number;
  lastObserved: string;
  hasElevator: boolean;
  accessibleSeating: boolean;
  communityVerified: boolean;
  profile: {
    noise: NoiseLevel;
    lighting: LightingLevel;
    crowd: CrowdLevel;
    seating: SeatingLevel;
    entrance: EntranceLevel;
    restroom: RestroomLevel;
    navigation: NavigationLevel;
    quietAreas: boolean;
  };
  notes: Partial<Record<Dimension, string>>;
  byTime: Record<TimeOfDay, TimeSlice>;
  bestTime: string;
};

export type Dimension =
  | "noise"
  | "lighting"
  | "crowd"
  | "entrance"
  | "seating"
  | "restroom"
  | "navigation";

export type Priority = "off" | "low" | "medium" | "high";

export type Preferences = {
  noise: { value: "very_quiet" | "quiet" | "moderate" | "any"; priority: Priority };
  lighting: { value: "low" | "moderate" | "bright" | "any"; priority: Priority };
  crowd: { value: "empty" | "low" | "moderate" | "crowded" | "any"; priority: Priority };
  entrance: { value: "required" | "prefer" | "any"; priority: Priority };
  seating: { value: "required" | "prefer" | "any"; priority: Priority };
  restroom: { value: "required" | "prefer" | "any"; priority: Priority };
  navigation: { value: "easy" | "any"; priority: Priority };
};

export const DEFAULT_PREFERENCES: Preferences = {
  noise: { value: "quiet", priority: "high" },
  lighting: { value: "any", priority: "off" },
  crowd: { value: "low", priority: "medium" },
  entrance: { value: "any", priority: "off" },
  seating: { value: "prefer", priority: "medium" },
  restroom: { value: "any", priority: "off" },
  navigation: { value: "any", priority: "off" },
};

export const DIMENSION_LABELS: Record<Dimension, string> = {
  noise: "Noise",
  lighting: "Lighting",
  crowd: "Crowding",
  entrance: "Entrance",
  seating: "Seating",
  restroom: "Restroom",
  navigation: "Navigation",
};

export const DIMENSION_ICONS: Record<Dimension, string> = {
  noise: "🔊",
  lighting: "💡",
  crowd: "👥",
  entrance: "🚪",
  seating: "🪑",
  restroom: "🚻",
  navigation: "🧭",
};

export const LEVEL_LABELS: Record<string, string> = {
  very_quiet: "Very quiet",
  quiet: "Quiet",
  moderate: "Moderate",
  loud: "Loud",
  very_loud: "Very loud",
  very_low: "Very low",
  low: "Low",
  bright: "Bright",
  very_bright: "Very bright",
  empty: "Empty",
  crowded: "Crowded",
  very_crowded: "Very crowded",
  none: "None",
  limited: "Limited",
  plenty: "Plenty",
  step_free: "Step-free",
  some_steps: "Some steps",
  stairs_only: "Stairs only",
  unknown: "Not reported",
  accessible: "Accessible",
  not_accessible: "Not accessible",
  easy: "Easy to navigate",
  complex: "Complex layout",
};

export function levelLabel(value: string) {
  return LEVEL_LABELS[value] ?? value;
}