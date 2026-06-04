import { handleOptions, jsonResponse } from "../_shared/cors.ts";
import { serviceClient } from "../_shared/supabase.ts";

Deno.serve(async (request) => {
  const options = handleOptions(request);
  if (options) return options;

  try {
    const { bookingId } = await request.json();
    const supabase = serviceClient();
    const { data: booking, error } = await supabase.from("bookings").select("id,provider_id,providers(profile_id,business_name)").eq("id", bookingId).single();
    if (error) throw error;

    await supabase.from("notifications").insert({
      profile_id: booking.providers.profile_id,
      type: "booking",
      title: "New booking request",
      body: `A client requested ${booking.providers.business_name}.`,
      metadata: { bookingId },
    });

    return jsonResponse({ delivered: true });
  } catch (error) {
    return jsonResponse({ error: error instanceof Error ? error.message : "Unexpected error" }, 500);
  }
});
