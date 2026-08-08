import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/haven/layout";
import { DIMENSION_ICONS, DIMENSION_LABELS, type Dimension } from "@/lib/haven-types";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Haven — how the matching works" },
      {
        name: "description",
        content:
          "Haven scores places against your own accessibility and sensory needs using community observations, and always shows how confident that data is.",
      },
      { property: "og:title", content: "About Haven — how the matching works" },
      {
        property: "og:description",
        content: "No universal accessibility score. Personalised matching, transparent data.",
      },
    ],
  }),
  component: About,
});

const DIMS: Dimension[] = ["noise", "lighting", "crowd", "seating", "entrance", "restroom", "navigation"];

function About() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">About Haven</h1>
      <p className="mt-4 max-w-2xl text-lg">
        Accessibility is not a single number. A place that works beautifully for one person can be
        unusable for another. Haven describes environments honestly and lets you decide.
      </p>

      <section className="mt-12">
        <h2 className="font-display text-3xl font-semibold">What we measure</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {DIMS.map((dim) => (
            <li key={dim} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-semibold">
                <span aria-hidden="true">{DIMENSION_ICONS[dim]}</span> {DIMENSION_LABELS[dim]}
              </h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold">How matching works</h2>
        <ol className="mt-5 space-y-4">
          <li className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-semibold">1. You set priorities</h3>
            <p className="mt-1 text-muted-foreground">
              Each need is marked optional, nice to have, important, or high priority — or turned off
              entirely.
            </p>
          </li>
          <li className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-semibold">2. We compare against observations</h3>
            <p className="mt-1 text-muted-foreground">
              Each dimension is scored on how close the place is to what you asked for, then weighted
              by the priority you gave it.
            </p>
          </li>
          <li className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-semibold">3. We explain the result in words</h3>
            <p className="mt-1 text-muted-foreground">
              A percentage alone is not useful. Every match lists exactly which needs are met and
              which are not, never relying on colour alone.
            </p>
          </li>
        </ol>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold">Data honesty</h2>
        <p className="mt-3 text-muted-foreground">
          Every place shows how many observations it is based on and how recent they are. When we
          don&rsquo;t know something, we say &ldquo;unknown&rdquo; instead of guessing. You can always
          disagree with a profile by{" "}
          <Link to="/contribute" className="underline underline-offset-4">
            adding your own observation
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold">Accessibility of Haven itself</h2>
        <p className="mt-3 text-muted-foreground">
          Haven targets WCAG 2.1 AA: full keyboard navigation, visible focus, semantic landmarks,
          text alternatives to colour, tap targets of at least 44px, and respect for reduced-motion
          settings.
        </p>
      </section>
    </PageShell>
  );
}