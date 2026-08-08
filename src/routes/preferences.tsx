import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/haven/layout";
import { PreferenceEditor } from "@/components/haven/preference-editor";
import { usePreferences } from "@/lib/haven-store";
import { DEFAULT_PREFERENCES, type Preferences } from "@/lib/haven-types";

export const Route = createFileRoute("/preferences")({
  head: () => ({
    meta: [
      { title: "Your preferences — Haven" },
      {
        name: "description",
        content:
          "Tell Haven what matters to you — noise, lighting, crowding, step-free access — and every place is scored against your own needs.",
      },
      { property: "og:title", content: "Your preferences — Haven" },
      {
        property: "og:description",
        content: "Accessibility is personal. Set your profile once and Haven ranks places for you.",
      },
    ],
  }),
  component: PreferencesPage,
});

function PreferencesPage() {
  const { prefs, setPreferences } = usePreferences();
  const [draft, setDraft] = useState<Preferences>(prefs);
  const [saved, setSaved] = useState(false);

  useEffect(() => setDraft(prefs), [prefs]);

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Your preferences</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Choose what you need and how much it matters. Haven weights high priorities more heavily and
        never hides a place for failing something you marked as optional.
      </p>

      <div className="mt-8">
        <PreferenceEditor prefs={draft} onChange={(next) => { setDraft(next); setSaved(false); }} />
      </div>

      <div className="sticky bottom-20 mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] lg:bottom-6">
        <Button
          className="min-h-11 rounded-full"
          onClick={() => {
            setPreferences(draft);
            setSaved(true);
          }}
        >
          Save preferences
        </Button>
        <Button
          variant="outline"
          className="min-h-11 rounded-full bg-background"
          onClick={() => {
            setDraft(DEFAULT_PREFERENCES);
            setSaved(false);
          }}
        >
          Reset to defaults
        </Button>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {saved ? (
            <>
              Saved.{" "}
              <Link to="/explore" className="underline underline-offset-4">
                See your matches
              </Link>
            </>
          ) : (
            "Preferences are stored on this device."
          )}
        </p>
      </div>
    </PageShell>
  );
}