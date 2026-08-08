import { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_PREFERENCES, type Observation, type Preferences } from "./haven-types";
import { SEED_OBSERVATIONS } from "@/data/places";

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? ({ ...(fallback as object), ...JSON.parse(raw) } as T) : fallback;
  } catch {
    return fallback;
  }
}

function readList<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep the session working anyway */
  }
  notify();
}

function useStoreValue<T>(compute: () => T, deps: unknown[] = []): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const memo = useCallback(compute, deps);
  const [value, setValue] = useState<T>(memo);
  useEffect(() => {
    const update = () => setValue(memo());
    update();
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, [memo]);
  return value;
}

const PREF_KEY = "haven.preferences";
const SAVED_KEY = "haven.saved";
const OBS_KEY = "haven.observations";
const PROFILE_KEY = "haven.profile";

export function usePreferences() {
  const prefs = useStoreValue<Preferences>(() => read(PREF_KEY, DEFAULT_PREFERENCES));
  const setPreferences = useCallback((next: Preferences) => write(PREF_KEY, next), []);
  const hasCustom = useStoreValue(
    () => typeof window !== "undefined" && window.localStorage.getItem(PREF_KEY) !== null,
  );
  return { prefs, setPreferences, hasCustom };
}

export function useSavedPlaces() {
  const saved = useStoreValue<string[]>(() => readList<string>(SAVED_KEY, []));
  const toggle = useCallback((id: string) => {
    const current = readList<string>(SAVED_KEY, []);
    write(SAVED_KEY, current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }, []);
  return { saved, toggle, isSaved: (id: string) => saved.includes(id) };
}

export function useObservations(placeId?: string) {
  const mine = useStoreValue<Observation[]>(() => readList<Observation>(OBS_KEY, []));
  const all = useMemo(
    () =>
      [...mine, ...SEED_OBSERVATIONS]
        .filter((o) => (placeId ? o.placeId === placeId : true))
        .sort((a, b) => (a.date < b.date ? 1 : -1)),
    [mine, placeId],
  );
  const add = useCallback((obs: Omit<Observation, "id">) => {
    const current = readList<Observation>(OBS_KEY, []);
    write(OBS_KEY, [{ ...obs, id: `local-${Date.now()}` }, ...current]);
  }, []);
  return { observations: all, myObservations: mine, add };
}

export type LocalProfile = { name: string; email: string };

export function useProfile() {
  const profile = useStoreValue<LocalProfile>(() => read(PROFILE_KEY, { name: "", email: "" }));
  const setProfile = useCallback((next: LocalProfile) => write(PROFILE_KEY, next), []);
  return { profile, setProfile };
}