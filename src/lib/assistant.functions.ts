import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { PLACES } from "@/data/places";

const Input = z.object({ message: z.string().trim().min(3).max(600) });

export type AssistantReply = {
  summary: string;
  preferences: { label: string; value: string }[];
  recommendations: {
    id: string;
    name: string;
    match: number;
    why: string[];
    caution?: string | undefined;
    bestTime?: string | undefined;
  }[];
  error?: string;
};

export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => Input.parse(data))
  .handler(async ({ data }): Promise<AssistantReply> => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) {
      return {
        summary: "",
        preferences: [],
        recommendations: [],
        error: "The assistant is not configured yet.",
      };
    }

    const catalogue = PLACES.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      area: p.area,
      bestTime: p.bestTime,
      profile: p.profile,
      byTime: p.byTime,
      observations: p.observationCount,
    }));

    const system = [
      "You are Haven's accessibility discovery assistant.",
      "You help people translate what they need in plain language into environment preferences, then suggest places from the provided list ONLY.",
      "You never diagnose people, never give medical advice, and never claim a place is certified accessible.",
      "Frame everything as community observations that may or may not suit the person.",
      "Always mention at least one potential issue or caveat when one exists.",
      "Respond with JSON only, matching this shape:",
      '{"summary": string, "preferences": [{"label": string, "value": string}], "recommendations": [{"id": string, "match": number, "why": [string], "caution": string}]}',
      "match is 0-100. Use at most 3 recommendations, best first. Use the place ids exactly as given.",
      `Places: ${JSON.stringify(catalogue)}`,
    ].join("\n");

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": key,
        "X-Lovable-AIG-SDK": "fetch",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: system },
          { role: "user", content: data.message },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("AI gateway error", res.status, detail);
      return {
        summary: "",
        preferences: [],
        recommendations: [],
        error:
          res.status === 429
            ? "The assistant is busy right now. Please try again in a moment."
            : res.status === 402
              ? "The assistant is temporarily unavailable (AI credits exhausted)."
              : "The assistant could not answer just now. You can still browse and filter places.",
      };
    }

    const payload = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const raw = payload.choices?.[0]?.message?.content ?? "{}";
    let parsed: {
      summary?: string;
      preferences?: { label?: string; value?: string }[];
      recommendations?: { id?: string; match?: number; why?: string[]; caution?: string }[];
    } = {};
    try {
      parsed = JSON.parse(raw.replace(/^```json\s*|```$/g, ""));
    } catch {
      return {
        summary: raw.slice(0, 600),
        preferences: [],
        recommendations: [],
      };
    }

    return {
      summary: parsed.summary ?? "",
      preferences: (parsed.preferences ?? [])
        .filter((p) => p.label && p.value)
        .map((p) => ({ label: String(p.label), value: String(p.value) })),
      recommendations: (parsed.recommendations ?? [])
        .map((r) => {
          const place = PLACES.find((p) => p.id === r.id);
          if (!place) return null;
          return {
            id: place.id,
            name: place.name,
            match: Math.max(0, Math.min(100, Math.round(r.match ?? 0))),
            why: (r.why ?? []).slice(0, 5).map(String),
            caution: r.caution ? String(r.caution) : undefined,
            bestTime: place.bestTime,
          };
        })
        .filter((r): r is NonNullable<typeof r> => r !== null)
        .slice(0, 3),
    };
  });