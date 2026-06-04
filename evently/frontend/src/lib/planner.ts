import axios from "axios";
import { z } from "zod";
import type { EventPlan, PlannerInput } from "../types/domain";
import { supabase } from "./supabase";

export const plannerSchema = z.object({
  eventType: z.string().min(2, "Choose an event type"),
  eventDate: z.string().min(1, "Choose a date"),
  guestCount: z.coerce.number().int().min(1).max(10000),
  location: z.string().min(2, "Add a location"),
  budget: z.coerce.number().min(100),
  preferences: z.string().min(10, "Tell us what kind of atmosphere you want"),
});

export async function generateEventPlan(input: PlannerInput): Promise<EventPlan> {
  if (supabase) {
    const { data, error } = await supabase.functions.invoke<EventPlan>("generate-event-plan", {
      body: input,
    });

    if (error) {
      throw error;
    }

    if (data) {
      return data;
    }
  }

  const response = await axios.post<EventPlan>("/api/generate-event-plan", input);
  return response.data;
}
