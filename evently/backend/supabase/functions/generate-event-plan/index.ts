import { handleOptions, jsonResponse } from "../_shared/cors.ts";
import { authUserId, serviceClient } from "../_shared/supabase.ts";

type PlannerInput = {
  eventType: string;
  eventDate: string;
  guestCount: number;
  location: string;
  budget: number;
  preferences: string;
};

const systemPrompt = "You are Evently, a luxury tropical event planning strategist. Return only strict JSON matching the requested schema.";

Deno.serve(async (request) => {
  const options = handleOptions(request);
  if (options) return options;

  try {
    const input = (await request.json()) as PlannerInput;
    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");

    if (!anthropicKey) {
      return jsonResponse({ error: "ANTHROPIC_API_KEY is required" }, 500);
    }

    const prompt = {
      eventType: input.eventType,
      eventDate: input.eventDate,
      guestCount: input.guestCount,
      location: input.location,
      budget: input.budget,
      preferences: input.preferences,
      schema: {
        summary: "string",
        budgetAllocation: [{ item: "string", amount: "number", note: "string" }],
        checklist: ["string"],
        timeline: [{ time: "string", task: "string" }],
        recommendedProviders: ["string"],
      },
    };

    const anthropicResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": anthropicKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 1600,
        temperature: 0.4,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `Generate an Evently plan for this event. Return JSON only.\n${JSON.stringify(prompt)}`,
          },
        ],
      }),
    });

    if (!anthropicResponse.ok) {
      return jsonResponse({ error: await anthropicResponse.text() }, anthropicResponse.status);
    }

    const anthropicJson = await anthropicResponse.json();
    const text = anthropicJson.content?.[0]?.text;
    const plan = JSON.parse(text);
    const clientId = await authUserId(request);

    if (clientId) {
      const supabase = serviceClient();
      const { data: plannerRequest, error } = await supabase
        .from("planner_requests")
        .insert({
          client_id: clientId,
          event_type: input.eventType,
          event_date: input.eventDate || null,
          guest_count: input.guestCount,
          location: input.location,
          budget: input.budget,
          preferences: input.preferences,
          generated_plan: plan,
        })
        .select("id")
        .single();

      if (!error && plannerRequest) {
        await supabase.from("planner_checklists").insert(
          plan.checklist.map((item: string, index: number) => ({
            planner_request_id: plannerRequest.id,
            item,
            sort_order: index,
          })),
        );

        await supabase.from("planner_timelines").insert(
          plan.timeline.map((item: { time: string; task: string }, index: number) => ({
            planner_request_id: plannerRequest.id,
            time_label: item.time,
            task: item.task,
            sort_order: index,
          })),
        );
      }
    }

    return jsonResponse(plan);
  } catch (error) {
    return jsonResponse({ error: error instanceof Error ? error.message : "Unexpected error" }, 500);
  }
});
