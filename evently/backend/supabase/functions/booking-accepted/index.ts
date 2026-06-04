import { handleOptions, jsonResponse } from "../_shared/cors.ts";
import { serviceClient } from "../_shared/supabase.ts";

Deno.serve(async (request) => {
  const options = handleOptions(request);
  if (options) return options;

  try {
    const { bookingId } = await request.json();
    const supabase = serviceClient();
    const { data: booking, error } = await supabase.from("bookings").update({ status: "accepted" }).eq("id", bookingId).select("id,client_id").single();
    if (error) throw error;

    await supabase.from("notifications").insert({
      profile_id: booking.client_id,
      type: "booking",
      title: "Booking accepted",
      body: "Your provider accepted the booking request.",
      metadata: { bookingId },
    });

    return jsonResponse({ status: "accepted" });
  } catch (error) {
    return jsonResponse({ error: error instanceof Error ? error.message : "Unexpected error" }, 500);
  }
});
