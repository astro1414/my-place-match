import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { askAssistant, type AssistantReply } from "@/lib/assistant.functions";

const EXAMPLES = [
  "I want somewhere quiet to study for three hours. I don't like bright lights and I need step-free access.",
  "A calm café I can sit in with a friend without shouting, ideally in the morning.",
  "Somewhere with plenty of seating and an accessible restroom, crowds are fine.",
];

export function AssistantPanel() {
  const ask = useServerFn(askAssistant);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState<AssistantReply | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (text: string) => {
    const trimmed = text.trim();
    if (trimmed.length < 3) {
      setError("Please describe what you're looking for in a few words.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await ask({ data: { message: trimmed.slice(0, 600) } });
      setReply(result);
      if (result.error) setError(result.error);
    } catch {
      setError("Something went wrong reaching the assistant. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-labelledby="assistant-heading"
      className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
    >
      <h2 id="assistant-heading" className="font-display text-2xl font-semibold">
        <Sparkles className="mr-2 inline size-5 align-[-2px] text-accent" aria-hidden="true" />
        Describe what you need
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Write it in your own words. Haven turns it into preferences and suggests places from community
        observations. It does not give medical advice or certify accessibility.
      </p>

      <form
        className="mt-4"
        onSubmit={(e) => {
          e.preventDefault();
          void submit(message);
        }}
      >
        <label htmlFor="assistant-input" className="text-sm font-medium">
          What are you looking for?
        </label>
        <Textarea
          id="assistant-input"
          value={message}
          maxLength={600}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="mt-2 bg-background"
          placeholder="I want somewhere quiet to study for three hours…"
        />
        {error && (
          <p role="alert" className="mt-2 text-sm text-alert-foreground">
            {error}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button type="submit" className="rounded-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" /> Thinking…
              </>
            ) : (
              "Find places for me"
            )}
          </Button>
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              className="rounded-full border border-border px-3 py-2 text-xs text-muted-foreground hover:bg-surface"
              onClick={() => {
                setMessage(ex);
                void submit(ex);
              }}
            >
              {ex.length > 46 ? `${ex.slice(0, 46)}…` : ex}
            </button>
          ))}
        </div>
      </form>

      <div aria-live="polite" className="mt-6 space-y-5">
        {reply && !reply.error && (
          <>
            {reply.summary && <p className="text-sm">{reply.summary}</p>}
            {reply.preferences.length > 0 && (
              <div>
                <h3 className="text-base font-semibold">What Haven understood</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {reply.preferences.map((p) => (
                    <li
                      key={p.label + p.value}
                      className="rounded-full bg-surface px-3 py-1 text-sm"
                    >
                      <span className="text-muted-foreground">{p.label}:</span>{" "}
                      <span className="font-medium">{p.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {reply.recommendations.length > 0 && (
              <div>
                <h3 className="text-base font-semibold">Suggested for you</h3>
                <ul className="mt-2 space-y-3">
                  {reply.recommendations.map((rec) => (
                    <li key={rec.id} className="rounded-xl border border-border bg-surface p-4">
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <Link
                          to="/place/$id"
                          params={{ id: rec.id }}
                          className="font-display text-lg font-semibold hover:underline"
                        >
                          {rec.name}
                        </Link>
                        <span className="text-sm font-semibold">{rec.match}% match</span>
                        {rec.bestTime && (
                          <span className="text-sm text-muted-foreground">
                            Best time: {rec.bestTime}
                          </span>
                        )}
                      </div>
                      <ul className="mt-2 space-y-1 text-sm">
                        {rec.why.map((w) => (
                          <li key={w}>
                            <span aria-hidden="true">✓ </span>
                            {w}
                          </li>
                        ))}
                        {rec.caution && (
                          <li className="text-alert-foreground">
                            <span aria-hidden="true">⚠ </span>
                            {rec.caution}
                          </li>
                        )}
                      </ul>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  Suggestions are based on community observations, not professional accessibility
                  audits.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}