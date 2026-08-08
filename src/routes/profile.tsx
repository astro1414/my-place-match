import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/components/haven/layout";
import { LevelChip } from "@/components/haven/indicators";
import { getPlace } from "@/data/places";
import { useObservations, useProfile, useSavedPlaces } from "@/lib/haven-store";
import { relativeDay } from "@/lib/matching";
import { TIME_LABELS } from "@/lib/haven-types";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Your profile — Haven" },
      {
        name: "description",
        content: "Your Haven activity: saved places, contributed observations and account details.",
      },
      { property: "og:title", content: "Your profile — Haven" },
      { property: "og:description", content: "Track what you've saved and contributed on Haven." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { profile, setProfile } = useProfile();
  const { saved } = useSavedPlaces();
  const { myObservations } = useObservations();
  const [draft, setDraft] = useState(profile);
  const [status, setStatus] = useState("");

  useEffect(() => setDraft(profile), [profile]);

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Your profile</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Haven stores your profile on this device. Your name appears on observations you contribute.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-display text-3xl font-semibold">{saved.length}</p>
          <p className="text-sm text-muted-foreground">Saved places</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-display text-3xl font-semibold">{myObservations.length}</p>
          <p className="text-sm text-muted-foreground">Your observations</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-display text-3xl font-semibold">
            <Link to="/preferences" className="underline underline-offset-4">
              Edit
            </Link>
          </p>
          <p className="text-sm text-muted-foreground">Accessibility preferences</p>
        </div>
      </div>

      <section className="mt-12 max-w-lg">
        <h2 className="font-display text-2xl font-semibold">Account details</h2>
        <form
          className="mt-4 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setProfile(draft);
            setStatus("Profile saved.");
          }}
        >
          <div>
            <label htmlFor="profile-name" className="text-sm font-semibold">
              Display name
            </label>
            <Input
              id="profile-name"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="How you appear on observations"
              className="mt-1 min-h-12 bg-card"
            />
          </div>
          <div>
            <label htmlFor="profile-email" className="text-sm font-semibold">
              Email (optional)
            </label>
            <Input
              id="profile-email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              className="mt-1 min-h-12 bg-card"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" className="min-h-11 rounded-full">
              Save profile
            </Button>
            <p aria-live="polite" className="text-sm text-muted-foreground">
              {status}
            </p>
          </div>
        </form>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">Your observations</h2>
        {myObservations.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-border p-6 text-muted-foreground">
            You haven&rsquo;t contributed yet.{" "}
            <Link to="/contribute" className="underline underline-offset-4">
              Add your first observation
            </Link>
            .
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {myObservations.map((o) => {
              const place = getPlace(o.placeId);
              return (
                <li key={o.id} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="font-semibold">
                    {place ? (
                      <Link to="/place/$id" params={{ id: place.id }} className="hover:underline">
                        {place.name}
                      </Link>
                    ) : (
                      "Unknown place"
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {TIME_LABELS[o.time]} · {relativeDay(o.date)}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    <li>
                      <LevelChip dimension="noise" value={o.noise} />
                    </li>
                    <li>
                      <LevelChip dimension="crowd" value={o.crowd} />
                    </li>
                  </ul>
                  {o.comment && <p className="mt-3 text-sm">{o.comment}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </PageShell>
  );
}