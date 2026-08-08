import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/haven/layout";
import { ObservationForm } from "@/components/haven/observation-form";
import { LevelChip } from "@/components/haven/indicators";
import { useObservations } from "@/lib/haven-store";
import { TIME_LABELS } from "@/lib/haven-types";
import { getPlace, PLACES } from "@/data/places";
import { relativeDay } from "@/lib/matching";

export const Route = createFileRoute("/contribute")({
  head: () => ({
    meta: [
      { title: "Contribute an observation — Haven" },
      {
        name: "description",
        content:
          "Share what a place was actually like — noise, lighting, crowding and access — so others can decide before they arrive.",
      },
      { property: "og:title", content: "Contribute an observation — Haven" },
      {
        property: "og:description",
        content: "Haven's data comes from people who visited. Add yours in under a minute.",
      },
    ],
  }),
  component: Contribute,
});

function Contribute() {
  const { observations } = useObservations();
  const recent = observations.slice(0, 6);

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Contribute</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Every profile on Haven is built from observations like yours. Report what you noticed — even
        a single visit helps someone else plan theirs.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h2 className="font-display text-2xl font-semibold">Add an observation</h2>
          <div className="mt-4">
            <ObservationForm />
          </div>
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="font-display text-xl font-semibold">How to observe well</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Describe the conditions you experienced, not what you assume is typical.</li>
              <li>Note the time — a café at 8am is a different place at 6pm.</li>
              <li>Be specific about barriers: a step, a heavy door, a missing grab rail.</li>
              <li>Avoid judging other people; describe the environment.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="font-display text-xl font-semibold">Missing a place?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Haven currently tracks {PLACES.length} places.{" "}
              <Link to="/explore" className="underline underline-offset-4">
                Check the list
              </Link>{" "}
              before suggesting a new one.
            </p>
          </div>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">Recent community observations</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {recent.map((o) => {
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
                  {o.author} · {TIME_LABELS[o.time]} · {relativeDay(o.date)}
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
      </section>
    </PageShell>
  );
}