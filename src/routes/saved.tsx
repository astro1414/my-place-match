import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/haven/layout";
import { PlaceCard } from "@/components/haven/place-card";
import { getPlace } from "@/data/places";
import { usePreferences, useSavedPlaces } from "@/lib/haven-store";

export const Route = createFileRoute("/saved")({
  head: () => ({
    meta: [
      { title: "Saved places — Haven" },
      {
        name: "description",
        content: "The places you've saved on Haven, scored against your accessibility preferences.",
      },
      { property: "og:title", content: "Saved places — Haven" },
      { property: "og:description", content: "Keep your trusted spaces close at hand." },
    ],
  }),
  component: SavedPage,
});

function SavedPage() {
  const { saved } = useSavedPlaces();
  const { prefs } = usePreferences();
  const places = saved.map(getPlace).filter((p) => p !== undefined);

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Saved places</h1>
      <p className="mt-2 text-muted-foreground">
        {places.length === 0
          ? "You haven't saved anything yet."
          : `${places.length} place${places.length === 1 ? "" : "s"} saved on this device.`}
      </p>
      {places.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-border p-6">
          <Link to="/explore" className="underline underline-offset-4">
            Explore places
          </Link>{" "}
          and use the save button to build your own list.
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {places.map((place) => (
            <li key={place.id}>
              <PlaceCard place={place} prefs={prefs} />
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}